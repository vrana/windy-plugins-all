const __pluginConfig =  {
  "name": "windy-plugin-aero-clear",
  "version": "0.0.2",
  "icon": "🦅",
  "title": "Aero Clear",
  "description": "Airgram and emagram to easily go to fly.",
  "author": "01ive",
  "repository": "https://github.com/01ive/windy-plugin-aero-clear.git",
  "desktopUI": "rhpane",
  "mobileUI": "small",
  "routerPath": "/aero-clear",
  "private": false,
  "built": 1787408470745,
  "builtReadable": "2026-08-22T14:21:10.745Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { getMeteogramForecastData, getPointForecastData } from '@windy/fetch';
const { getMeteogramForecastData, getPointForecastData } = W.fetch;

// transformCode: import favsModule from '@windy/userFavs';
const favsModule = W.userFavs;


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
	{
		select.selectedIndex = -1; // no option should be selected
	}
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
    title: 'Aero Clear'};

// Fonctions de calculs météorologiques
// --------------------------------------------------------------------------------------------------------------------------------------------
function getRelativeHumidity(t, td) {
    if (t === null || td === null || t === undefined || td === undefined) return 0;
    const eT = 6.112 * Math.exp((17.67 * t) / (t + 243.5));
    const eTd = 6.112 * Math.exp((17.67 * td) / (td + 243.5));
    return (eTd / eT) * 100;
}

function interpolateValue(z, z1, val1, z2, val2) {
    if (val1 === null || val2 === null || val1 === undefined || val2 === undefined) return null;
    if (z1 === z2) return val1;
    return val1 + (val2 - val1) * ((z - z1) / (z2 - z1));
}

function interpolateDirection(z, z1, dir1, z2, dir2) {
    if (dir1 === null || dir2 === null || dir1 === undefined || dir2 === undefined) return null;
    let diff = ((dir2 - dir1 + 540) % 360) - 180;
    return (dir1 + diff * ((z - z1) / (z2 - z1)) + 360) % 360;
}

function getCloudBaseAltitude(zBase, tBase, tBaseDew) {
    if (tBase === null || tBaseDew === null || tBase === undefined || tBaseDew === undefined) return null;
    return (zBase + Math.max(0, (tBase - tBaseDew) * 125));
}

function calculateParcelPath(zBase, tBase, tBaseDew, envData) {
    let cloudBaseAlt = getCloudBaseAltitude(zBase, tBase, tBaseDew);
    let cloudZone = [null, null];
    let parcelPath = [];
    let ceilingZ = zBase; 
    
    if (tBase !== null) {
        let pT = tBase;
        let maxZ = envData[envData.length - 1].z;
        
        parcelPath.push({ z: zBase, t: pT, hpa: getEnvAtZ(envData, zBase).hpa });
        
        for (let currZ = zBase + 20; currZ <= maxZ; currZ += 20) {
            let isCloud = currZ >= cloudBaseAlt;
            let envAtZ = getEnvAtZ(envData, currZ);
            let lapse;
            
            if (isCloud) {
                // Calcul dynamique du gradient pseudo-adiabatique humide
                const Tk = pT + 273.15; // Température en Kelvin
                const es = 6.112 * Math.exp((17.67 * pT) / (pT + 243.5)); // Pression de vapeur saturante
                const ws = 0.622 * es / (envAtZ.hpa - es); // Rapport de mélange
                const L = 2501000 - 2370 * pT; // Chaleur latente de vaporisation
                
                const num = 1 + (L * ws) / (287.05 * Tk);
                const den = 1 + (0.622 * L * L * ws) / (1004 * 287.05 * Tk * Tk);
                
                lapse = -0.0097675796812749 * (num / den); // Résultat exact en °C/m
            } else {
                lapse = -98e-4; // Gradient adiabatique sec -0.0098°/m (-0.98°C/100m)
            }
            
            pT += lapse * 20;
            
            // --- AJOUT DE L'ENTRAÎNEMENT (DILUTION DU THERMIQUE) ---
            // On intègre 1% d'air ambiant à la particule tous les 20m.
            // Cela détruit progressivement l'excédent de température (flottabilité).
            const entrainment = 0.01; 
            pT = pT * (1 - entrainment) + envAtZ.t * entrainment;
            // --------------------------------------------------------

            parcelPath.push({ z: currZ, t: pT, hpa: envAtZ.hpa });
            ceilingZ = currZ; 
            
            // Si la température de la particule devient inférieure à l'environnement, la partcule arrete de s'élèver.
            if (pT <= envAtZ.t) {
                break; 
            }
        }

        if (ceilingZ > cloudBaseAlt + 20) {
            cloudZone = [cloudBaseAlt, ceilingZ];
        } else {
            cloudZone = [ceilingZ, null];
        }
    }

    return { cloudZone, parcelPath };
}

const common = {
    activeLevels: []};

// Fonctions de rendu du tableau et du graphique
// --------------------------------------------------------------------------------------------------------------------------------------------
function getLevelData(level, hourIndex, hourlyData) {
    if (!level.isSurface) {
        return {
            temp: hourlyData[`temperature_${level.hpa}hPa`][hourIndex],
            dew: hourlyData[`dewpoint_${level.hpa}hPa`][hourIndex],
            windSpeed: hourlyData[`windspeed_${level.hpa}hPa`][hourIndex],
            windDir: hourlyData[`winddirection_${level.hpa}hPa`][hourIndex],
            hpa: parseInt(level.hpa)
        };
    }
    
    let levelAbove = [...LEVELS].reverse().find(l => parseInt(l.alt) > weather.elevation);
    let levelBelow = LEVELS.find(l => parseInt(l.alt) <= weather.elevation);
    
    if (!levelAbove || !levelBelow) {
        let closest = levelAbove || levelBelow || LEVELS[LEVELS.length - 1];
        return {
            temp: hourlyData[`temperature_${closest.hpa}hPa`][hourIndex],
            dew: hourlyData[`dewpoint_${closest.hpa}hPa`][hourIndex],
            windSpeed: hourlyData[`windspeed_${closest.hpa}hPa`][hourIndex],
            windDir: hourlyData[`winddirection_${closest.hpa}hPa`][hourIndex],
            hpa: parseInt(closest.hpa)
        };
    }
    
    let zA = parseInt(levelAbove.alt);
    let zB = parseInt(levelBelow.alt);
    
    let tA = hourlyData[`temperature_${levelAbove.hpa}hPa`][hourIndex];
    let tB = hourlyData[`temperature_${levelBelow.hpa}hPa`][hourIndex];
    let dspA = hourlyData[`windspeed_${levelAbove.hpa}hPa`][hourIndex];
    let dspB = hourlyData[`windspeed_${levelBelow.hpa}hPa`][hourIndex];
    let dirA = hourlyData[`winddirection_${levelAbove.hpa}hPa`][hourIndex];
    let dirB = hourlyData[`winddirection_${levelBelow.hpa}hPa`][hourIndex];
    let dewA = hourlyData[`dewpoint_${levelAbove.hpa}hPa`][hourIndex];
    let dewB = hourlyData[`dewpoint_${levelBelow.hpa}hPa`][hourIndex];
    
    let pA = parseInt(levelAbove.hpa);
    let pB = parseInt(levelBelow.hpa);

    return {
        temp: interpolateValue(weather.elevation, zA, tA, zB, tB),
        dew: interpolateValue(weather.elevation, zA, dewA, zB, dewB),
        windSpeed: interpolateValue(weather.elevation, zA, dspA, zB, dspB),
        windDir: interpolateDirection(weather.elevation, zA, dirA, zB, dirB),
        hpa: interpolateValue(weather.elevation, zA, pA, zB, pB)
    };
}

function updateActiveLevels() {
    common.activeLevels = [];

    LEVELS.forEach(l => {
        if (parseInt(l.alt) > weather.elevation) {
            common.activeLevels.push({ ...l, z: parseInt(l.alt) });
        }
    });
    common.activeLevels.push({ 
        alt: Math.round(weather.elevation) + "m", 
        isSurface: true, 
        z: weather.elevation 
    });
    common.activeLevels = common.activeLevels;
    common.activeLevels = common.activeLevels.filter((level) => {
        return level.z <= appConfig.altitudeMax
    });
}

function getEnvAtZ(envData, z) {
    let l1 = [...envData].reverse().find(d => d.z <= z);
    let l2 = envData.find(d => d.z >= z);
    if (!l1) return l2 || envData[0];
    if (!l2) return l1;
    if (l1.z === l2.z) return l1;
    let ratio = (z - l1.z) / (l2.z - l1.z);
    return {
        z: z,
        hpa: l1.hpa + ratio * (l2.hpa - l1.hpa),
        t: l1.t + ratio * (l2.t - l1.t),
        td: l1.td + ratio * (l2.td - l1.td)
    };
}

function formatEnvDataForHour(hourIndex) {
    const reversedLevels = [...common.activeLevels].reverse();
    const levelDataArray = reversedLevels.map(l => getLevelData(l, hourIndex, weather.weatherData));
    
    let envData = reversedLevels.map((level, i) => ({
        z: level.z,
        hpa: levelDataArray[i].hpa,
        t: levelDataArray[i].temp,
        td: levelDataArray[i].dew
    }));

    return envData;
}

function drawSounding(autoScroll = true) {
    const hourIndex = selectedHourIndex;
    `${(new Date(weather.weatherData.time[hourIndex])).getHours()}h`;
    const chartSection = document.getElementById('chart-section');
    chartSection.style.display = 'block';

    document.querySelectorAll('.hour-header').forEach(el => el.classList.remove('active'));
    const activeHeader = document.getElementById(`hour-header-${hourIndex}`);
    if (activeHeader) activeHeader.classList.add('active');

    document.querySelectorAll('#wind-grid td.active-col').forEach(el => el.classList.remove('active-col'));
    document.querySelectorAll(`#wind-grid td[data-hour="${hourIndex}"]`).forEach(el => el.classList.add('active-col'));

    // Calculate parcel path and cloud zone based on the selected hour
    const envData = formatEnvDataForHour(hourIndex);

    const zBase = weather.elevation;
    const tBase = weather.weatherData.temperature_2m[hourIndex];
    const tdBase = weather.weatherData.dewpoint_2m[hourIndex];
    const tParcelBase = (tBase !== undefined && tBase !== null) ? tBase + appConfig.parcelOffset : null;

    const parcel = calculateParcelPath(zBase, tParcelBase, tdBase, envData);
    const parcelPath = parcel.parcelPath;
    const cloudBaseAlt = parcel.cloudZone[0];
    const cloudEndAlt = parcel.cloudZone[1];

    const pBottom = getEnvAtZ(envData, zBase).hpa;

    const skew = appConfig.skewFactor;
    function applySkew(t, hpa) {
        if (t === null || hpa === null) return null;
        return skew === 0 ? t : t + (pBottom - hpa) * skew;
    }

    const envPoints = envData.map(d => ({ x: applySkew(d.t, d.hpa), y: d.z, t: d.t })).filter(d => d.x !== null);
    const dewPoints = envData.map(d => ({ x: applySkew(d.td, d.hpa), y: d.z })).filter(d => d.x !== null);
    const parcelChartPoints = parcelPath.map(p => ({ x: applySkew(p.t, p.hpa), y: p.z })).filter(d => d.x !== null);

    const canvas = document.getElementById('sondageChart');
    // Force la destruction de tout graphique Chart.js attaché à ce canvas
    const existingChart = Chart.getChart(canvas);
    if (existingChart) {
        existingChart.destroy();
    }
    const ctx = canvas.getContext('2d');

    const textColor = window.getComputedStyle(canvas)
        .getPropertyValue('--color-canvas-text')
        .trim();
    
    const datasets = [
        {
            label: 'Temperature (°C)',
            data: envPoints,
            // borderColor: '#333',
            // backgroundColor: '#333',
            borderWidth: 2,
            tension: 0,
            pointRadius: 0, 
            pointHitRadius: 10,
            segment: {
                borderColor: ctx => {
                    // On sécurise l'accès aux données interpolées par Chart.js
                    if (!ctx.p0 || !ctx.p1 || !ctx.p0.parsed || !ctx.p1.parsed) return '#333';
                    
                    const z0 = ctx.p0.parsed.y;
                    const z1 = ctx.p1.parsed.y;
                    
                    // On recalcule la température brute d'origine via notre fonction
                    const env0 = getEnvAtZ(envData, z0);
                    const env1 = getEnvAtZ(envData, z1);
                    
                    if (!env0 || !env1 || env0.t === undefined || env1.t === undefined) return '#333';

                    const dz = z1 - z0;
                    const dt = env0.t - env1.t;
                    if (dz <= 0) return '#333';

                    // Calcul du gradient thermique (°C / 100m)
                    const lapseRate = (dt / dz) * 100;
                    
                    if (lapseRate >= appConfig.lapse5) return lapseRateColor.lapse5; // Violet
                    if (lapseRate >= appConfig.lapse4) return lapseRateColor.lapse4; // Rouge
                    if (lapseRate >= appConfig.lapse3) return lapseRateColor.lapse3; // Orange
                    if (lapseRate >= appConfig.lapse2) return lapseRateColor.lapse2; // Jaune
                    if (lapseRate >= appConfig.lapse1) return lapseRateColor.lapse1; // Vert
                    return '#000000'; // Noir (< 0.6)
                }
            }
        }
    ];

    {
        // On ajoute la Parcelle uniquement en mode complet
        datasets.push({
            label: 'Particle elevation',
            data: parcelChartPoints,
            borderColor: '#f39c12',
            backgroundColor: '#f39c12',
            borderWidth: 1,
            tension: 0,
            pointRadius: 0,
            borderDash: [5, 2],
            pointHitRadius: 10
        });

        // On ajoute le Point de Rosée uniquement en mode complet
        datasets.push({
            label: 'Dew Point (°C)',
            data: dewPoints,
            borderColor: '#3498db',
            backgroundColor: '#3498db',
            borderWidth: 2,
            tension: 0,
            pointRadius: 0,
            pointHitRadius: 10
        });
    }

    const activeLevelTicks = common.activeLevels.map(level => level.z);
    new Chart(ctx, {
        type: 'line',
        data: { datasets },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    type: 'linear',
                    position: 'bottom',
                    grid: { display: false },
                    ticks: { color: textColor, font: { size: 10 } }
                },
                y: {
                    type: 'linear',
                    position: 'left',
                    min: Math.floor(weather.elevation / 500) * 500,
                    afterBuildTicks: (axis) => {
                        axis.ticks = activeLevelTicks.map(value => ({ value }));
                    },
                    ticks: {
                        color: textColor,
                        font: { size: 10 },
                        callback: function(value) { 
                            const index = activeLevelTicks.findIndex( (i) => {return i==value} );
                            if(index < activeLevelTicks.length) {
                                if( (activeLevelTicks[index] - activeLevelTicks[index+1]) < 500 ) {
                                    return null;
                                }
                            }
                            return common.activeLevels[index].alt; 
                        }
                    }
                }
            },
            plugins: {
                legend: { labels: { boxWidth: 10, color: textColor, font: { size: 11 } }, display: true, position: 'bottom' },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const yVal = context.parsed.y;
                            let envAtZ = getEnvAtZ(envData, yVal);
                            let rawTemp = context.parsed.x; 
                            const skew = appConfig.skewFactor;
                            const hpa = envAtZ.hpa;
                            // Utilisation de pBottom pour inverser la déformation proprement
                            const unskewed = skew === 0 ? rawTemp : rawTemp - (pBottom - hpa) * skew;
                            return `${context.dataset.label}: ${unskewed.toFixed(1)}°C à ${Math.round(yVal)}m`;
                        }
                    }
                }
            }
        },
        plugins: [
            {
                id: 'cloudZonePlugin',
                beforeDraw: (chart) => {
                    const { ctx, chartArea, scales: { x, y } } = chart; // Ajout du 'x' ici
                    if (!chartArea) return;

                    // --- NOUVEAU : Dessiner la grille de température inclinée (Isothermes) ---
                    const skew = appConfig.skewFactor;
                    ctx.save();
                    ctx.strokeStyle = '#7e7e7e'; // Couleur identique à la grille par défaut
                    ctx.lineWidth = 1;
                    
                    const zBottom = y.min;
                    const envBottom = getEnvAtZ(envData, zBottom);
                    const pBottom = envBottom.hpa;

                    // On parcourt chaque "tick" (étiquette de l'axe X) pour tracer sa ligne
                    x.ticks.forEach(tick => {
                        const xTickValue = tick.value;
                        ctx.beginPath();
                        
                        // On trace la ligne de bas en haut (tous les 200m pour suivre la courbe de pression)
                        for (let z = zBottom; z <= y.max; z += 200) {
                            const envZ = getEnvAtZ(envData, z);
                            // Décalage X proportionnel à la baisse de pression
                            const xVal = xTickValue + (pBottom - envZ.hpa) * skew;
                            const px = x.getPixelForValue(xVal);
                            const py = y.getPixelForValue(z);
                            
                            if (z === zBottom) ctx.moveTo(px, py);
                            else ctx.lineTo(px, py);
                        }
                        
                        // Point final pour joindre exactement le plafond du graphique
                        const envMax = getEnvAtZ(envData, y.max);
                        const xValMax = xTickValue + (pBottom - envMax.hpa) * skew;
                        ctx.lineTo(x.getPixelForValue(xValMax), y.getPixelForValue(y.max));
                        
                        ctx.stroke();
                    });
                    ctx.restore();
                    // --- FIN NOUVEAU ---

                    const yGround = y.getPixelForValue(weather.elevation);
                    ctx.save();
                    if (yGround >= chartArea.top && yGround <= chartArea.bottom) {
                        ctx.beginPath();
                        ctx.fillStyle = '#8a7674';
                        ctx.fillRect(chartArea.left, chartArea.bottom, chartArea.width, yGround-chartArea.bottom);
                        ctx.stroke();
                    }
                    ctx.restore();

                    // Vérifie si le thermique décolle vraiment (au moins 50m au-dessus du sol)
                    let hasThermal = cloudBaseAlt > zBase + 50;
                    // Le plafond exploitable est le plus bas entre le sommet du thermique et la base du nuage
                    let plafondAlt = cloudBaseAlt;

                    // 1. Tracer la ligne du Plafond Thermique (uniquement s'il y a un thermique)
                    if (hasThermal) {
                        const yPlafond = y.getPixelForValue(plafondAlt);
                        ctx.save();
                        if (yPlafond >= chartArea.top && yPlafond <= chartArea.bottom) {
                            ctx.beginPath();
                            ctx.setLineDash([5, 5]);
                            ctx.moveTo(chartArea.left, yPlafond);
                            ctx.lineTo(chartArea.right, yPlafond);
                            ctx.strokeStyle = '#e74c3c'; // Ligne rouge comme dans le tableau
                            ctx.lineWidth = 1.5;
                            ctx.stroke();
                            
                            ctx.fillStyle = '#e74c3c';
                            ctx.font = 'bold 11px sans-serif';
                            ctx.fillText('Plafond', chartArea.left, yPlafond + 8);
                        }
                        ctx.restore();
                    }

                    // 2. Dessiner le nuage (zone grise) SI la particule dépasse le LCL
                    if (cloudEndAlt) {
                        const yBottom = y.getPixelForValue(cloudBaseAlt); 
                        const yTop = y.getPixelForValue(cloudEndAlt);    
                        
                        ctx.save();
                        ctx.fillStyle = 'rgba(170, 180, 190, 0.4)';
                        ctx.fillRect(chartArea.left, yTop, chartArea.right - chartArea.left, yBottom - yTop);
                        
                        ctx.fillStyle = '#444';
                        ctx.font = 'bold 60px sans-serif';
                        ctx.fillText('☁️', (chartArea.left + 10), yTop + Math.max(15, (yBottom - yTop)/2));
                        ctx.restore();
                    }
                }, // <--- Attention à bien ajouter cette virgule
                
                // --- NOUVEAU : Affichage des valeurs de gradients sur la droite ---
                afterDraw: (chart) => {
                    const { ctx, chartArea, scales: { y } } = chart;
                    if (!chartArea) return;

                    ctx.save();
                    ctx.textAlign = 'right';
                    ctx.textBaseline = 'middle';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.lineJoin = 'round';

                    // On parcourt les segments de bas en haut
                    for (let i = 0; i < envData.length - 1; i++) {
                        const d0 = envData[i];
                        const d1 = envData[i+1];
                        const dz = d1.z - d0.z;
                        const dt = d0.t - d1.t; 
                        
                        if (dz > 0) {
                            const lapseRate = (dt / dz) * 100;
                            
                            // Détermination de la couleur selon vos seuils
                            let color = '#000000';
                            if (lapseRate >= appConfig.lapse5) color = lapseRateColor.lapse5;
                            else if (lapseRate >= appConfig.lapse4) color = lapseRateColor.lapse4;
                            else if (lapseRate >= appConfig.lapse3) color = lapseRateColor.lapse3;
                            else if (lapseRate >= appConfig.lapse2) color = lapseRateColor.lapse2;
                            else if (lapseRate >= appConfig.lapse1) color = lapseRateColor.lapse1;

                            // Calcul de la position verticale (au milieu du segment)
                            const py0 = y.getPixelForValue(d0.z);
                            const py1 = y.getPixelForValue(d1.z);
                            const pyMid = (py0 + py1) / 2;
                            
                            const text = lapseRate.toFixed(2);
                            
                            // Contour blanc de protection pour la lisibilité
                            // ctx.lineWidth = 3;
                            // ctx.strokeStyle = 'rgba(255,255,255,0.8)';
                            // ctx.strokeText(text, chartArea.right - 5, pyMid);
                            
                            // Texte coloré
                            ctx.fillStyle = color;
                            ctx.fillText(text, chartArea.right - 5, pyMid);
                        }
                    }
                    ctx.restore();
                }
            }
        ]
    });

    if (autoScroll) { 
        // On force le défilement uniquement à l'intérieur du panneau droit
        const rightPanel = document.getElementById('right-panel');
        rightPanel.scrollTo({ 
            top: rightPanel.scrollHeight, 
            behavior: 'smooth' 
        }); 
    }
}

// Définition des niveaux de pression et d'altitude pour le tableau et le graphique
const LEVELS = [
    { alt: "11800m", hpa: "200" },
    { alt: "10500m", hpa: "250" },
    { alt: "9000m",  hpa: "300" },
    { alt: "7000m",  hpa: "400" },
    { alt: "5500m",  hpa: "500" },
    { alt: "4000m",  hpa: "600" },
    { alt: "3000m",  hpa: "700" },
    { alt: "2000m",  hpa: "800" },
    { alt: "1500m",  hpa: "850" },
    { alt: "1000m",  hpa: "900" },
    { alt: "500m",   hpa: "950" },
    { alt: "0m",     hpa: "1000" }
];

let currentDate = new Date();
let selectedHourIndex = currentDate.getHours();
let callBackOnClick = null;

function setSelectedHourIndex(index) {
    selectedHourIndex = index;
}

function setCallBackOnClick(callBack) {
    callBackOnClick = callBack;
}

// Fonctions de rendu du tableau et du graphique
// --------------------------------------------------------------------------------------------------------------------------------------------
function centerTable() {
    const container = document.querySelector('.grid-container');
    const table = document.getElementById('wind-grid');

    if (!container || !table) return;

    const target = table.querySelector(`td[data-hour="${selectedHourIndex}"]`) ||
        table.querySelector(`#hour-header-${selectedHourIndex}`);

    if (!target) return;

    const targetLeft = target.offsetLeft;
    const targetWidth = target.offsetWidth;

    const desiredScroll = targetLeft - (container.clientWidth / 2) + (targetWidth / 2);

    container.scrollLeft = desiredScroll;
}     

function getWindColorClass(speed) {
    if (speed < appConfig.windLight) return 'wind-light';
    if (speed < appConfig.windMod) return 'wind-mod';
    if (speed < appConfig.windStrong) return 'wind-strong';
    if (speed < appConfig.windGale) return 'wind-gale';
    return 'wind-hurricane'; 
}

function renderGrid() {
    let windGrid = document.getElementById('wind-grid');
    windGrid.innerHTML = '';
    const table = document.createElement('tbody');
    const headerRow = document.createElement('tr');
    
    const emptyTh = document.createElement('th');
    emptyTh.innerText = "Hour";
    emptyTh.style.fontSize = "11px";
    emptyTh.style.zIndex = "3"; 
    emptyTh.className = 'hour-header';
    headerRow.appendChild(emptyTh);

    const visibleHourIndices = Array.from({ length: weather.weatherData.time.length }, (_, i) => i);
    
    visibleHourIndices.forEach(i => {
        const th = document.createElement('th');
        const date = new Date(weather.weatherData.time[i]);
        const hourStr = `${date.getHours()}h`;
        
        th.innerText = hourStr;
        th.className = 'hour-header';
        th.id = `hour-header-${i}`; 
        
        // --- Vérification Nuit / Jour ---
        if (weather.dailyData && weather.dailyData.sunrise && weather.dailyData.sunset) {
            const sunriseTime = new Date(weather.dailyData.sunrise[0]).getHours();
            const sunsetTime = new Date(weather.dailyData.sunset[0]).getHours();
            const hourTime = date.getHours();
            
            // Si l'heure est strictement avant le lever ou à partir du coucher du soleil
            if (hourTime < sunriseTime || hourTime >= sunsetTime) {
                th.classList.add('night-hour');
            }
        }
        
        th.onclick = () => { 
            selectedHourIndex = i;
            if(callBackOnClick) callBackOnClick();
            drawSounding(); 
        };

        headerRow.appendChild(th);
    });
    table.appendChild(headerRow);

    const thermalTops = [];      
    const exactThermalTops = []; 
    
    for (let i = 0; i < weather.weatherData.time.length; i++) {        
        // Calculate parcel path and cloud zone based on the selected hour
        const envData = formatEnvDataForHour(i);
        
        const parcel = calculateParcelPath(weather.elevation, weather.weatherData.temperature_2m[i] + appConfig.parcelOffset, weather.weatherData.dewpoint_2m[i], envData);
        const cloudBaseAlt = parcel.cloudZone[0];
        const ceilingZ = parcel.cloudZone[1];

        const isCloudCapped = ceilingZ !== null;

        let currentTopIdx = common.activeLevels.findIndex(l => l.z <= cloudBaseAlt);
        if(currentTopIdx === -1) currentTopIdx = common.activeLevels.length - 1;

        thermalTops.push(currentTopIdx);
        exactThermalTops.push({ alt: Math.round(cloudBaseAlt), cloud: isCloudCapped });
    }

    const topRow = document.createElement('tr');
    const thTop = document.createElement('th');
    thTop.className = 'y-axis';
    thTop.innerText = 'Thermal\nceiling (m)';
    thTop.style.color = '#e74c3c';
    topRow.appendChild(thTop);

    visibleHourIndices.forEach(i => {
        const td = document.createElement('td');
        td.dataset.hour = i;
        const ceilData = exactThermalTops[i];
        
        if (ceilData.alt > weather.elevation + 50) {
            const cloudIcon = ceilData.cloud ? ' <span style="font-size:10px;" title="Bloqué par les nuages">☁️</span>' : '<div style="color: #00dbff">⬆</div>';
            td.innerHTML = `<div style="color: #e74c3c; font-weight: bold; font-size: 13px;">${ceilData.alt}${cloudIcon}</div>`;
        } else {
            td.innerHTML = `<div style="color: #999; font-size: 11px;"></div>`;
        }
        topRow.appendChild(td);
    });
    table.appendChild(topRow);

    const visibleLevels = common.activeLevels;

    visibleLevels.forEach(level => {
        const row = document.createElement('tr');
        const thY = document.createElement('th');
        thY.className = 'y-axis';
        thY.innerText = level.alt;
        
        if (level.isSurface) {
            thY.style.color = '#2980b9';
            thY.style.fontWeight = 'bold';
            row.style.borderBottom = '2px solid #2980b9';
        }
        row.appendChild(thY);

        const levelIndex = common.activeLevels.indexOf(level);

        visibleHourIndices.forEach(i => {
            const td = document.createElement('td');
            td.dataset.hour = i;
            const data = getLevelData(level, i, weather.weatherData);
            
            if (data.windSpeed === null || data.windSpeed === undefined) {
                td.innerText = "-";
                row.appendChild(td);
                return;
            }

            const speed = Math.round(data.windSpeed);
            const direction = data.windDir;
            const temp = data.temp;
            const dew = data.dew;
            let isCloudy = false;

            // --- À remplacer dans renderGrid ---
            if (temp !== null && dew !== null) {
                const rh = getRelativeHumidity(temp, dew);
                
                // Modèle empirique de couverture nuageuse basé sur l'HR
                // Si HR < 80% -> 0% de nuage
                // Si HR approche 100% -> couverture maximale
                let cloudCoverPercent = 0;
                if (rh >= 80) {
                    cloudCoverPercent = (rh - 80) * 5; // Mise à l'échelle pour l'opacité visuelle
                    if (cloudCoverPercent > 100) cloudCoverPercent = 100;
                }

                if (cloudCoverPercent > 0) {
                    // On utilise le pourcentage calculé pour gérer l'opacité du gris
                    td.style.backgroundColor = `rgba(170, 180, 190, ${cloudCoverPercent / 100})`;
                    isCloudy = true;
                    if (cloudCoverPercent > 50) {
                        td.style.color = 'white'; // Texte en blanc si le nuage est très dense
                    }
                } else {
                    td.style.backgroundColor = 'transparent';
                }
            }

            if (levelIndex === thermalTops[i]) {
                td.style.boxShadow = 'inset 0 -4px 0 #e74c3c';
                if (isCloudy) td.style.color = 'white'; 
            }

            if (isNaN(speed)) {
                td.innerHTML = "-";
            } else {
                const colorClass = getWindColorClass(speed);
                td.innerHTML = `
                    <div class="cell-content ${colorClass}">
                        <span class="arrow" style="transform: rotate(${direction}deg);">↓</span>
                        <span>${speed}</span>
                    </div>
                `;
            }
            row.appendChild(td);
        });
        table.appendChild(row);
    });

    // --- NOUVELLES LIGNES : COUVERTURE NUAGEUSE ---
    // const cloudRows = [
    //     { key: 'cloud_cover_low', label: '☁️ Bas (%)', data: weather.weatherData.cloud_cover_low },
    //     { key: 'cloud_cover_mid', label: '☁️ Moy (%)', data: weather.weatherData.cloud_cover_mid },
    //     { key: 'cloud_cover_high', label: '☁️ Hauts (%)', data: weather.weatherData.cloud_cover_high }
    // ];

    // cloudRows.forEach(cloudLayer => {
    //     const tr = document.createElement('tr');
    //     const th = document.createElement('th');
    //     th.className = 'y-axis';
    //     th.innerText = cloudLayer.label;
    //     tr.appendChild(th);

    //     visibleHourIndices.forEach(i => {
    //         const td = document.createElement('td');
    //         const val = cloudLayer.data ? cloudLayer.data[i] : 0;
            
    //         if (val > 0) {
    //             td.innerText = val;
    //             td.style.fontSize = '11px';
    //             td.style.fontWeight = 'bold';
    //             td.style.backgroundColor = `rgba(170, 180, 190, ${val / 100})`;
    //             if (val > 50) td.style.color = 'white';
    //         } else {
    //             td.innerText = '';
    //         }
    //         tr.appendChild(td);
    //     });
    //     table.appendChild(tr);
    // });
    // --- FIN DES LIGNES NUAGEUSES ---

    const rainRow = document.createElement('tr');
    const thRain = document.createElement('th');
    thRain.className = 'y-axis';
    thRain.innerText = '💧 mm';
    rainRow.appendChild(thRain);

    visibleHourIndices.forEach(i => {
        const td = document.createElement('td');
        td.dataset.hour = i;
        const precip = weather.weatherData.precipitation ? weather.weatherData.precipitation[i] : 0;
        if (precip > 0) td.innerHTML = `<div style="color: #3498db; font-weight: bold; font-size: 12px;">${precip}</div>`;
        else td.innerHTML = "";
        rainRow.appendChild(td);
    });
    table.appendChild(rainRow);

    windGrid.appendChild(table);

    setTimeout(centerTable, 0);
}

// Variables globales pour stocker les données meteo
const weather = {
    elevation: 0,
    weatherData: null,
    dailyData: null, // Variable pour lever/coucher du soleil
    model: null
};

// Default configuration values
const lapseRateColor = {
    lapse1: '#2ecc71', // Vert
    lapse2: '#f1c40f', // Jaune
    lapse3: '#e67e22', // Orange
    lapse4: '#e74c3c', // Rouge
    lapse5: '#9b59b6'  // Violet
};

let appConfig = {
    altitudeMax: 7000,
    windLight: 15,
    windMod: 30,
    windStrong: 50,
    windGale: 100,
    lapse1: 0.6,
    lapse2: 0.8,
    lapse3: 1.0,
    lapse4: 1.2,
    lapse5: 1.4,
    skewFactor: 0.08,
    parcelOffset: 0.0
};

// Fonctions du menu de configuration
// --------------------------------------------------------------------------------------------------------------------------------------------
function openConfig() {
    document.getElementById('cfg-altitude-max').value = appConfig.altitudeMax;
    document.getElementById('cfg-wind-light').value = appConfig.windLight;
    document.getElementById('cfg-wind-mod').value = appConfig.windMod;
    document.getElementById('cfg-wind-strong').value = appConfig.windStrong;
    document.getElementById('cfg-wind-gale').value = appConfig.windGale;
    document.getElementById('cfg-lapse1').value = appConfig.lapse1;
    document.getElementById('cfg-lapse2').value = appConfig.lapse2;
    document.getElementById('cfg-lapse3').value = appConfig.lapse3;
    document.getElementById('cfg-lapse4').value = appConfig.lapse4;
    document.getElementById('cfg-lapse5').value = appConfig.lapse5;
    document.getElementById('cfg-skew').value = appConfig.skewFactor;
    document.getElementById('cfg-offset').value = appConfig.parcelOffset;
    document.getElementById('config-modal').style.display = 'block';
}

function closeConfig() { document.getElementById('config-modal').style.display = 'none'; }

function saveConfig() {
    appConfig.altitudeMax = parseFloat(document.getElementById('cfg-altitude-max').value);
    appConfig.windLight = parseFloat(document.getElementById('cfg-wind-light').value);
    appConfig.windMod = parseFloat(document.getElementById('cfg-wind-mod').value);
    appConfig.windStrong = parseFloat(document.getElementById('cfg-wind-strong').value);
    appConfig.windGale = parseFloat(document.getElementById('cfg-wind-gale').value);
    appConfig.lapse1 = parseFloat(document.getElementById('cfg-lapse1').value);
    appConfig.lapse2 = parseFloat(document.getElementById('cfg-lapse2').value);
    appConfig.lapse3 = parseFloat(document.getElementById('cfg-lapse3').value);
    appConfig.lapse4 = parseFloat(document.getElementById('cfg-lapse4').value);
    appConfig.lapse5 = parseFloat(document.getElementById('cfg-lapse5').value);
    appConfig.skewFactor = parseFloat(document.getElementById('cfg-skew').value);
    appConfig.parcelOffset = parseFloat(document.getElementById('cfg-offset').value);
    
    closeConfig();
    
    if (weather.weatherData) {
        updateActiveLevels();
        renderGrid();
        drawSounding(false);
    }
}

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (!css || typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z$2 = "#config-btn{align-items:center;background:none;border:none;cursor:pointer;display:flex;font-size:22px;padding:0;transition:transform .3s ease;z-index:10}#config-btn:hover{transform:rotate(1turn)}#config-modal{background:var(--color-background-secondary);border:1px solid var(--border-color);border-radius:8px;box-shadow:0 4px 20px rgba(0,0,0,.15);display:none;font-size:13px;left:15px;padding:20px;position:absolute;top:50px;width:300px;z-index:1000}.config-section{margin-bottom:15px}.config-row{align-items:center;display:flex;justify-content:space-between;margin-bottom:8px}.config-row label{color:var(--text-color-primary)}.config-row input{border:1px solid var(--color-background-primary);border-radius:4px;padding:4px;text-align:center;width:60px}.config-actions{display:flex;gap:10px;justify-content:flex-end;margin-top:20px}.config-actions button{border:none;border-radius:4px;cursor:pointer;font-size:13px;font-weight:700;padding:6px 12px}.btn-save{background-color:var(--color-orange)}.btn-cancel,.btn-save{color:var(--text-color-primary)}.btn-cancel{background-color:var(--color-background-primary)}.wind-light{color:#2ecc71}.wind-mod{color:#f1c40f}.wind-strong{color:#e67e22}.wind-gale{color:#e74c3c}.wind-hurricane{color:#8e44ad}@media (max-width:768px){#config-modal{left:5%;position:fixed;top:50vh;transform:translateY(-50%);width:90%}}";
styleInject(css_248z$2);

var css_248z$1 = ".grid-container{background:var(--color-background-primary);box-shadow:0 2px 4px rgba(0,0,0,.1);min-width:100px;overflow-x:auto}.grid-container::-webkit-scrollbar{height:8px}.grid-container::-webkit-scrollbar-track{background:var(--color-background-primary);border-radius:4px}.grid-container::-webkit-scrollbar-thumb{background:var(--color-background-secondary);border-radius:4px}.grid-container::-webkit-scrollbar-thumb:hover{background:var(--color-orange)}table{border-collapse:separate;border-spacing:0;font-variant-numeric:tabular-nums;margin:0 auto;table-layout:fixed;text-align:center;width:auto}td,th{border:1px solid var(--border-color);height:40px;min-width:40px;padding:2px;transition:background-color .3s;width:40px}th{background-color:var(--color-background-primary);font-size:12px;font-weight:600;left:0;position:sticky;z-index:2}tr{border:1px solid var(--color-background-secondary)}.hour-header{color:var(--color-text-primary);cursor:pointer;position:static;text-decoration:underline;transition:all .2s;z-index:1}.hour-header.active,.hour-header:hover{background-color:var(--color-orange)}.hour-header.active{border-left:1px solid var(--color-orange)!important;border-right:1px solid var(--color-orange)!important;border-top:1px solid var(--color-orange)!important;color:var(--color-text-primary);text-decoration:none}.hour-header.night-hour{background-color:#111;color:var(--color-text-primary)}.hour-header.night-hour:hover{background-color:var(--color-orange);color:#fff}.hour-header.night-hour.active{background-color:var(--color-orange);border-top:1px solid var(--color-orange)!important;color:var(--color-text-primary)}.hour-header.night-hour.active,td.active-col{border-left:1px solid var(--color-orange)!important;border-right:1px solid var(--color-orange)!important}tr:last-child td.active-col{border-bottom:1px solid var(--color-orange)!important}.y-axis{background-color:var(--color-background-primary);padding-right:10px;text-align:center;white-space:nowrap}.cell-content{align-items:center;display:flex;flex-direction:column;font-size:11px;font-weight:700;justify-content:center}.arrow{display:inline-block;font-size:16px;transition:transform .3s ease}";
styleInject(css_248z$1);

var css_248z = ".chart-container{background:#fff;border-radius:8px;box-shadow:0 2px 4px rgba(0,0,0,.1);display:none;min-width:260px;padding:15px}.canvas-wrapper{color:red;height:450px;position:relative;width:100%}:root{--color-canvas-text:#000}";
styleInject(css_248z);

/**
 * Convertit un objet de données Windy en structure OpenMeteo,
 * incluant la température et le point de rosée en surface (2m).
 * @param {Object} windyObj - L'objet de réponse brut de Windy
 * @returns {Object} - L'objet structuré au format OpenMeteo
 */
function convertWindyToOpenMeteo(windyObj, windyPointForecast) {
  const wData = windyObj.data.data;
  const wPtForecast = windyPointForecast.data.data;
  const hours = wData.hours;

  // Initialisation de la structure de base OpenMeteo
  const openMeteo = {
    latitude: 45.1,
    longitude: 2.68,
    timezone: "Europe/Paris",
    hourly: {
      time: [],
      temperature_2m: [],
      dewpoint_2m: [], // Ajout du champ pour le point de rosée en surface
      precipitation: []
    }
  };

  // Liste des niveaux de pression (hPa) à traiter pour l'émagramme
  const pressureLevels = [200, 250, 300, 400, 500, 600, 700, 800, 850, 900, 950, 1000];

  // Initialisation des tableaux pour chaque niveau de pression
  pressureLevels.forEach(level => {
    openMeteo.hourly[`temperature_${level}hPa`] = [];
    openMeteo.hourly[`dewpoint_${level}hPa`] = [];
    openMeteo.hourly[`windspeed_${level}hPa`] = [];
    openMeteo.hourly[`winddirection_${level}hPa`] = [];
  });

  // Parcours des données horaires
  for (let i = 0; i < hours.length; i++) {
    // Formatage du timestamp en ISO 8601 (YYYY-MM-DDTHH:mm)
    const date = new Date(hours[i]);
    // const isoTime = date.toISOString().substring(0, 16); 
    openMeteo.hourly.time.push(date);

    // Extraction et conversion de la température en surface (Kelvin vers Celsius)
    const tempSurfaceK = wData["temp-surface"][i];
    if (tempSurfaceK != null) {
      openMeteo.hourly.temperature_2m.push(Number((tempSurfaceK - 273.15).toFixed(1)));
    } else {
      openMeteo.hourly.temperature_2m.push(null);
    }

    // Extraction et conversion du point de rosée en surface (Kelvin vers Celsius)
    const dewpointSurfaceK = wData["dewpoint-surface"][i];
    if (dewpointSurfaceK != null) {
      openMeteo.hourly.dewpoint_2m.push(Number((dewpointSurfaceK - 273.15).toFixed(1)));
    } else {
      openMeteo.hourly.dewpoint_2m.push(null);
    }

    // Extraction et conversion pour chaque niveau de pression
    pressureLevels.forEach(level => {
      const tempK = wData[`temp-${level}h`][i];
      const dewK = wData[`dewpoint-${level}h`][i];
      const u = wData[`wind_u-${level}h`][i];
      const v = wData[`wind_v-${level}h`][i];

      // Conversion de la Température (Kelvin vers Celsius)
      if (tempK != null) {
        openMeteo.hourly[`temperature_${level}hPa`].push(Number((tempK - 273.15).toFixed(1)));
      } else {
        openMeteo.hourly[`temperature_${level}hPa`].push(null);
      }

      // Conversion du Point de rosée (Kelvin vers Celsius)
      if (dewK != null) {
        openMeteo.hourly[`dewpoint_${level}hPa`].push(Number((dewK - 273.15).toFixed(1)));
      } else {
        openMeteo.hourly[`dewpoint_${level}hPa`].push(null);
      }

      // Conversion du Vent (Vecteurs U/V vers Vitesse en km/h et Direction en degrés)
      if (u != null && v != null) {
        // Vitesse
        const speedKmh = Math.sqrt(u * u + v * v) * 3.6;
        openMeteo.hourly[`windspeed_${level}hPa`].push(Number(speedKmh.toFixed(1)));

        // Direction
        let dirDegrees = (270 - (Math.atan2(v, u) * 180 / Math.PI)) % 360;
        if (dirDegrees < 0) {
            dirDegrees += 360;
        }
        openMeteo.hourly[`winddirection_${level}hPa`].push(Math.round(dirDegrees));
      } else {
        openMeteo.hourly[`windspeed_${level}hPa`].push(null);
        openMeteo.hourly[`winddirection_${level}hPa`].push(null);
      }
    });

    // Extraction des précipitations
    const precip = wPtForecast.precipAmount[i];
    if( (precip != null) && ((new Date(date)).getHours() == wPtForecast.hour[i]) ) {
      openMeteo.hourly.precipitation.push(precip);
    } else {
      openMeteo.hourly.precipitation.push(null);
    }
  }

  return openMeteo;
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-d8mytk", "#plugin-windy-plugin-aero-clear{min-height:50dvh !important}.top-bar.svelte-d8mytk{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.location-selector.svelte-d8mytk{max-width:140px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.model-selector.svelte-d8mytk{font-size:13px;cursor:pointer;border-radius:20px;background-color:var(--color-gray-dark);color:var(--color-text-primary);text-align:center;transition:all 0.2s}.model-selector.svelte-d8mytk:hover{background-color:var(--color-orange)}optgroup.svelte-d8mytk,option.svelte-d8mytk{background-color:var(--color-gray-dark)}#config-btn.svelte-d8mytk{background:none;border:none;font-size:20px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}#config-btn.svelte-d8mytk:hover{transform:rotate(180deg)}.gear-icon.svelte-d8mytk:hover{transform:rotate(180deg)}.gear-icon.svelte-d8mytk{display:inline-block;transition:transform 0.3s ease;transform-origin:center center;will-change:transform}#toggle-step-btn.svelte-d8mytk{font-size:13px;cursor:pointer;border-radius:20px;background-color:var(--color-gray-dark);color:var(--color-text-primary);transition:all 0.2s}#toggle-step-btn.svelte-d8mytk:hover{background-color:var(--color-orange)}#config-modal.svelte-d8mytk{right:15px;left:auto}.grid-chart-layout.svelte-d8mytk{display:flex;flex-direction:column;gap:20px;width:100%}#info.svelte-d8mytk{display:flex;flex-direction:row;align-items:center;justify-content:space-around;font-size:20px}#alti-temp.svelte-d8mytk{display:flex;justify-content:space-between}.chart-container{background-color:unset;color:unset;text-shadow:unset}:root{--color-canvas-text:white}@media(max-width: 768px){.hour-header{display:None}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[26] = list[i];
	child_ctx[28] = i;
	return child_ctx;
}

// (12:4) {:else}
function create_else_block_1(ctx) {
	let t0;
	let t1;

	return {
		c() {
			t0 = text("🦅 ");
			t1 = text(/*title*/ ctx[8]);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (5:4) {#if !mobileUI}
function create_if_block_3(ctx) {
	let div;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			div.textContent = `🦅 ${/*title*/ ctx[8]}`;
			attr(div, "class", "plugin__title plugin__title--chevron-back");
		},
		m(target, anchor) {
			insert(target, div, anchor);

			if (!mounted) {
				dispose = listen(div, "click", /*click_handler*/ ctx[12]);
				mounted = true;
			}
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			dispose();
		}
	};
}

// (19:12) {#if userFavs.length > 0}
function create_if_block_2(ctx) {
	let optgroup;
	let each_value = ensure_array_like(/*userFavs*/ ctx[5]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			optgroup = element("optgroup");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(optgroup, "label", "My Favorites");
			attr(optgroup, "class", "svelte-d8mytk");
		},
		m(target, anchor) {
			insert(target, optgroup, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(optgroup, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty & /*userFavs*/ 32) {
				each_value = ensure_array_like(/*userFavs*/ ctx[5]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(optgroup, null);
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
				detach(optgroup);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (21:20) {#each userFavs as fav, index}
function create_each_block(ctx) {
	let option;
	let t_value = (/*fav*/ ctx[26].title || /*fav*/ ctx[26].name || 'Favorite ' + (/*index*/ ctx[28] + 1)) + "";
	let t;

	return {
		c() {
			option = element("option");
			t = text(t_value);
			option.__value = /*index*/ ctx[28];
			set_input_value(option, option.__value);
			attr(option, "class", "svelte-d8mytk");
		},
		m(target, anchor) {
			insert(target, option, anchor);
			append(option, t);
		},
		p(ctx, dirty) {
			if (dirty & /*userFavs*/ 32 && t_value !== (t_value = (/*fav*/ ctx[26].title || /*fav*/ ctx[26].name || 'Favorite ' + (/*index*/ ctx[28] + 1)) + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(option);
			}
		}
	};
}

// (67:4) {#if (groundElevation != null) && !mobileUI }
function create_if_block_1(ctx) {
	let div;
	let span0;
	let h30;
	let t0;
	let t1;
	let t2;
	let t3;
	let span1;
	let h31;
	let t4;
	let t5;
	let t6;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			h30 = element("h3");
			t0 = text("⛰️ ");
			t1 = text(/*groundElevation*/ ctx[6]);
			t2 = text("m");
			t3 = space();
			span1 = element("span");
			h31 = element("h3");
			t4 = text("🌡️ ");
			t5 = text(/*groundTemperature*/ ctx[7]);
			t6 = text("°C");
			attr(span0, "id", "altitude");
			attr(span1, "id", "temperature");
			attr(div, "id", "alti-temp");
			attr(div, "class", "svelte-d8mytk");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(span0, h30);
			append(h30, t0);
			append(h30, t1);
			append(h30, t2);
			append(div, t3);
			append(div, span1);
			append(span1, h31);
			append(h31, t4);
			append(h31, t5);
			append(h31, t6);
		},
		p(ctx, dirty) {
			if (dirty & /*groundElevation*/ 64) set_data(t1, /*groundElevation*/ ctx[6]);
			if (dirty & /*groundTemperature*/ 128) set_data(t5, /*groundTemperature*/ ctx[7]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (90:4) {:else}
function create_else_block(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			attr(div, "id", "status");
			set_style(div, "text-align", "center");
			set_style(div, "font-size", "12px");
			set_style(div, "color", "#7f8c8d");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			div.innerHTML = /*textStatus*/ ctx[4];
		},
		p(ctx, dirty) {
			if (dirty & /*textStatus*/ 16) div.innerHTML = /*textStatus*/ ctx[4];		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (84:4) {#if (groundElevation != null) && mobileUI }
function create_if_block(ctx) {
	let div1;
	let span0;
	let h30;
	let t0;
	let t1;
	let t2;
	let t3;
	let div0;
	let t4;
	let span1;
	let h31;
	let t5;
	let t6;
	let t7;

	return {
		c() {
			div1 = element("div");
			span0 = element("span");
			h30 = element("h3");
			t0 = text("⛰️ ");
			t1 = text(/*groundElevation*/ ctx[6]);
			t2 = text("m");
			t3 = space();
			div0 = element("div");
			t4 = space();
			span1 = element("span");
			h31 = element("h3");
			t5 = text("🌡️ ");
			t6 = text(/*groundTemperature*/ ctx[7]);
			t7 = text("°C");
			attr(span0, "id", "altitude");
			attr(div0, "id", "status");
			set_style(div0, "text-align", "center");
			set_style(div0, "font-size", "12px");
			set_style(div0, "color", "#7f8c8d");
			attr(span1, "id", "temperature");
			attr(div1, "id", "alti-temp");
			attr(div1, "class", "svelte-d8mytk");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, span0);
			append(span0, h30);
			append(h30, t0);
			append(h30, t1);
			append(h30, t2);
			append(div1, t3);
			append(div1, div0);
			div0.innerHTML = /*textStatus*/ ctx[4];
			append(div1, t4);
			append(div1, span1);
			append(span1, h31);
			append(h31, t5);
			append(h31, t6);
			append(h31, t7);
		},
		p(ctx, dirty) {
			if (dirty & /*groundElevation*/ 64) set_data(t1, /*groundElevation*/ ctx[6]);
			if (dirty & /*textStatus*/ 16) div0.innerHTML = /*textStatus*/ ctx[4];			if (dirty & /*groundTemperature*/ 128) set_data(t6, /*groundTemperature*/ ctx[7]);
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let section;
	let t2;
	let div1;
	let select0;
	let option0;
	let t3;
	let t4;
	let select1;
	let option1;
	let option2;
	let option3;
	let option4;
	let option5;
	let option6;
	let option7;
	let t12;
	let button0;
	let t13;
	let t14;
	let t15;
	let button1;
	let t17;
	let div17;
	let h2;
	let t19;
	let div7;
	let t39;
	let div15;
	let t55;
	let div16;
	let button2;
	let t57;
	let button3;
	let t59;
	let t60;
	let div21;
	let t62;
	let t63;
	let p;
	let t64;
	let div22;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (!/*mobileUI*/ ctx[0]) return create_if_block_3;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = /*userFavs*/ ctx[5].length > 0 && create_if_block_2(ctx);
	let if_block2 = /*groundElevation*/ ctx[6] != null && !/*mobileUI*/ ctx[0] && create_if_block_1(ctx);

	function select_block_type_1(ctx, dirty) {
		if (/*groundElevation*/ ctx[6] != null && /*mobileUI*/ ctx[0]) return create_if_block;
		return create_else_block;
	}

	let current_block_type_1 = select_block_type_1(ctx);
	let if_block3 = current_block_type_1(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[8]}`;
			t1 = space();
			section = element("section");
			if_block0.c();
			t2 = space();
			div1 = element("div");
			select0 = element("select");
			option0 = element("option");
			t3 = text(/*currentPosition*/ ctx[2]);
			if (if_block1) if_block1.c();
			t4 = space();
			select1 = element("select");
			option1 = element("option");
			option1.textContent = "ECMWF";
			option2 = element("option");
			option2.textContent = "GFS";
			option3 = element("option");
			option3.textContent = "ICON";
			option4 = element("option");
			option4.textContent = "ICON-EU";
			option5 = element("option");
			option5.textContent = "ICON-D2";
			option6 = element("option");
			option6.textContent = "AROME";
			option7 = element("option");
			option7.textContent = "ALADIN";
			t12 = space();
			button0 = element("button");
			t13 = text(/*currentStep*/ ctx[1]);
			t14 = text("h");
			t15 = space();
			button1 = element("button");
			button1.innerHTML = `<span class="gear-icon svelte-d8mytk">⚙️</span>`;
			t17 = space();
			div17 = element("div");
			h2 = element("h2");
			h2.textContent = "Configuration";
			t19 = space();
			div7 = element("div");
			div7.innerHTML = `<h3>Wind table (km/h)</h3> <div class="config-row"><label>Altitude max</label><input type="number" id="cfg-altitude-max" step="500"/></div> <div class="config-row"><label>Low (<span class="wind-light">Vert</span>)</label><input type="number" id="cfg-wind-light" step="1"/></div> <div class="config-row"><label>Medium (<span class="wind-mod">Jaune</span>)</label><input type="number" id="cfg-wind-mod" step="1"/></div> <div class="config-row"><label>Strong (<span class="wind-strong">Orange</span>)</label><input type="number" id="cfg-wind-strong" step="1"/></div> <div class="config-row"><label>Very strong (<span class="wind-gale">Rouge</span>)</label><input type="number" id="cfg-wind-gale" step="1"/></div>`;
			t39 = space();
			div15 = element("div");
			div15.innerHTML = `<h3>Emagram (°C / 100m)</h3> <div class="config-row"><label>Threshold green (≥)</label><input type="number" id="cfg-lapse1" step="0.1"/></div> <div class="config-row"><label>Threshold yellow (≥)</label><input type="number" id="cfg-lapse2" step="0.1"/></div> <div class="config-row"><label>Threshold orange (≥)</label><input type="number" id="cfg-lapse3" step="0.1"/></div> <div class="config-row"><label>Threshold red (≥)</label><input type="number" id="cfg-lapse4" step="0.1"/></div> <div class="config-row"><label>Threshold purple (≥)</label><input type="number" id="cfg-lapse5" step="0.1"/></div> <div class="config-row"><label>SKEW_FACTOR</label><input type="number" id="cfg-skew" step="0.01"/></div> <div class="config-row"><label>Particle heating (°C)</label><input type="number" id="cfg-offset" step="0.1"/></div>`;
			t55 = space();
			div16 = element("div");
			button2 = element("button");
			button2.textContent = "Cancel";
			t57 = space();
			button3 = element("button");
			button3.textContent = "Apply";
			t59 = space();
			if (if_block2) if_block2.c();
			t60 = space();
			div21 = element("div");
			div21.innerHTML = `<div class="grid-container"><table id="wind-grid"></table></div> <div class="chart-container" id="chart-section"><div class="canvas-wrapper"><canvas id="sondageChart"></canvas></div></div>`;
			t62 = space();
			if_block3.c();
			t63 = space();
			p = element("p");
			t64 = space();
			div22 = element("div");
			div22.innerHTML = `<a href="https://github.com/01ive/windy-plugin-aero-clear">ℹ️</a>`;
			attr(div0, "class", "plugin__mobile-header");
			option0.__value = "current";
			set_input_value(option0, option0.__value);
			attr(option0, "class", "svelte-d8mytk");
			attr(select0, "class", "model-selector location-selector svelte-d8mytk");
			option1.__value = "ecmwf";
			set_input_value(option1, option1.__value);
			attr(option1, "class", "svelte-d8mytk");
			option2.__value = "gfs";
			set_input_value(option2, option2.__value);
			attr(option2, "class", "svelte-d8mytk");
			option3.__value = "icon";
			set_input_value(option3, option3.__value);
			attr(option3, "class", "svelte-d8mytk");
			option4.__value = "iconEu";
			set_input_value(option4, option4.__value);
			attr(option4, "class", "svelte-d8mytk");
			option5.__value = "iconD2";
			set_input_value(option5, option5.__value);
			attr(option5, "class", "svelte-d8mytk");
			option6.__value = "aromeFrance";
			set_input_value(option6, option6.__value);
			attr(option6, "class", "svelte-d8mytk");
			option7.__value = "czeAladin";
			set_input_value(option7, option7.__value);
			attr(option7, "class", "svelte-d8mytk");
			attr(select1, "class", "model-selector svelte-d8mytk");
			attr(button0, "id", "toggle-step-btn");
			attr(button0, "title", "Changer l'intervalle");
			attr(button0, "class", "svelte-d8mytk");
			attr(button1, "id", "config-btn");
			attr(button1, "title", "Configuration");
			attr(button1, "class", "svelte-d8mytk");
			attr(div1, "class", "top-bar svelte-d8mytk");
			attr(div7, "class", "config-section");
			attr(div15, "class", "config-section");
			attr(button2, "class", "btn-cancel");
			attr(button2, "id", "cfg-cancel");
			attr(button3, "class", "btn-save");
			attr(button3, "id", "cfg-save");
			attr(div16, "class", "config-actions");
			attr(div17, "id", "config-modal");
			attr(div17, "class", "svelte-d8mytk");
			attr(div21, "class", "grid-chart-layout svelte-d8mytk");
			attr(div22, "id", "info");
			attr(div22, "class", "svelte-d8mytk");
			attr(section, "class", "plugin__content");
			attr(section, "id", "plugin-content");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			if_block0.m(section, null);
			append(section, t2);
			append(section, div1);
			append(div1, select0);
			append(select0, option0);
			append(option0, t3);
			if (if_block1) if_block1.m(select0, null);
			append(div1, t4);
			append(div1, select1);
			append(select1, option1);
			append(select1, option2);
			append(select1, option3);
			append(select1, option4);
			append(select1, option5);
			append(select1, option6);
			append(select1, option7);
			select_option(select1, /*currentModel*/ ctx[3]);
			append(div1, t12);
			append(div1, button0);
			append(button0, t13);
			append(button0, t14);
			append(div1, t15);
			append(div1, button1);
			append(section, t17);
			append(section, div17);
			append(div17, h2);
			append(div17, t19);
			append(div17, div7);
			append(div17, t39);
			append(div17, div15);
			append(div17, t55);
			append(div17, div16);
			append(div16, button2);
			append(div16, t57);
			append(div16, button3);
			append(section, t59);
			if (if_block2) if_block2.m(section, null);
			append(section, t60);
			append(section, div21);
			append(section, t62);
			if_block3.m(section, null);
			append(section, t63);
			append(section, p);
			append(section, t64);
			append(section, div22);

			if (!mounted) {
				dispose = [
					listen(select0, "change", /*onFavChange*/ ctx[11]),
					listen(select1, "change", /*changeModel*/ ctx[10]),
					listen(button0, "click", /*toggleStep*/ ctx[9]),
					listen(button1, "click", openConfig),
					listen(button2, "click", closeConfig),
					listen(button3, "click", saveConfig)
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(section, t2);
				}
			}

			if (dirty & /*currentPosition*/ 4) set_data(t3, /*currentPosition*/ ctx[2]);

			if (/*userFavs*/ ctx[5].length > 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_2(ctx);
					if_block1.c();
					if_block1.m(select0, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty & /*currentModel*/ 8) {
				select_option(select1, /*currentModel*/ ctx[3]);
			}

			if (dirty & /*currentStep*/ 2) set_data(t13, /*currentStep*/ ctx[1]);

			if (/*groundElevation*/ ctx[6] != null && !/*mobileUI*/ ctx[0]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_1(ctx);
					if_block2.c();
					if_block2.m(section, t60);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_1(ctx)) && if_block3) {
				if_block3.p(ctx, dirty);
			} else {
				if_block3.d(1);
				if_block3 = current_block_type_1(ctx);

				if (if_block3) {
					if_block3.c();
					if_block3.m(section, t63);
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

			if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if_block3.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	const { title } = config;
	let lat = null;
	let lon = null;
	let lastSetTimestamp = 0;
	let lastSetPickerLocation = null;
	let mobileUI = false;
	let currentStep = 3;
	let currentPosition = "";
	let currentModel = "";
	let textStatus = "<h2>Click on map or select favorite.</h2>";
	let userFavs = [];
	let groundElevation = null;
	let groundTemperature = null;
	let debounceTimer = null;

	const toggleStep = () => {
		$$invalidate(1, currentStep = currentStep === 3 ? 1 : 3);
		if (lat !== null && lon !== null) fetchWindGrid(lat, lon);
	};

	const changeModel = event => {
		store.set('product', event.target.value);
		if (lat !== null && lon !== null) fetchWindGrid(lat, lon);
	};

	const loadFavs = async () => {
		try {
			if (favsModule) {
				if (typeof favsModule.getAll === 'function') {
					$$invalidate(5, userFavs = await favsModule.getAll());
				}
			}
		} catch(e) {
			console.error("Erreur lecture favs", e);
		}
	};

	const onFavChange = event => {
		const val = event.target.value;

		if (val !== 'current') {
			const selectedFav = userFavs[parseInt(val)];

			if (selectedFav && selectedFav.lat !== undefined && selectedFav.lon !== undefined) {
				store.set('mapCoords', {
					lat: selectedFav.lat,
					lon: selectedFav.lon,
					zoom: 12,
					source: 'globe'
				});

				store.set('pickerLocation', {
					lat: selectedFav.lat,
					lon: selectedFav.lon
				});

				lat = selectedFav.lat;
				lon = selectedFav.lon;
				const W = window.W;

				requestAnimationFrame(() => {
					W.map.map.setView([lat, lon], 12, { animate: false });
				});
			}

			$$invalidate(2, currentPosition = userFavs[val].name || userFavs[val].title || 'Favori ' + (parseInt(val) + 1));
			event.target.value = 'current';
			fetchWindGrid(selectedFav.lat, selectedFav.lon);
		}
	};

	const fetchWindGrid = async (latitude, longitude) => {
		try {
			const model = store.get('product');
			const currentTime = store.get('timestamp');
			let modElevation = 0;

			const [forecast, pointForecast] = await Promise.all([
				getMeteogramForecastData(model, {
					lat: latitude,
					lon: longitude,
					step: currentStep
				}),
				getPointForecastData(model, {
					lat: latitude,
					lon: longitude,
					step: currentStep
				})
			]);

			if (!forecast || !forecast.data || !pointForecast || !pointForecast.data) {
				throw "Can't get forecast data.";
			}

			modElevation = Math.round(forecast.data.header?.modelElevation || forecast.data.data?.header?.modelElevation || 0);
			let data = convertWindyToOpenMeteo(forecast, pointForecast);
			weather.elevation = Math.round(forecast.data.header?.elevation);

			weather.dailyData = {
				sunrise: [pointForecast.data.celestial.sunriseTs],
				sunset: [pointForecast.data.celestial.sunsetTs]
			};

			weather.weatherData = data.hourly;
			selectPlugginHourFromTime(currentTime);
			updateActiveLevels();
			renderGrid();
			drawSounding(false);
			setLocalInfo();

			$$invalidate(4, textStatus = `
                        <h3>Model info</h3>
                        ref time: ${forecast.data.header.refTime}<br>
                        update time: ${forecast.data.header.update}<br>
                        elevation: ${forecast.data.header.modelElevation}m
                        `);
		} catch(error) {
			console.error("Erreur d'extraction :", error);

			if (currentStep === 1) {
				console.warn("Repli sur 3h.");
				$$invalidate(1, currentStep = 3);
				fetchWindGrid(latitude, longitude);
			} else {
				$$invalidate(4, textStatus = `<h2><span style="color: #ff0000">${error}</span></h2>`);
			}
		}
	};

	function setLocalInfo() {
		$$invalidate(6, groundElevation = weather.elevation);
		$$invalidate(7, groundTemperature = weather.weatherData.temperature_2m[selectedHourIndex]);
	}

	const selectHour = () => {
		const index = selectedHourIndex;
		const targetTs = new Date(weather.weatherData.time[index]).getTime();
		lastSetTimestamp = targetTs;
		store.set('timestamp', targetTs);
		setLocalInfo();
	};

	function selectPlugginHourFromTime(time) {
		if (weather.weatherData) {
			for (let i = 0; i < weather.weatherData.time.length; i++) {
				if (time < new Date(weather.weatherData.time[i]).getTime()) {
					setSelectedHourIndex(i - 1);
					break;
				}
			}
		} else {
			setSelectedHourIndex(2);
		}
	}

	const onSettingsChange = () => {
		const currentTs = store.get('timestamp');
		if (lastSetTimestamp === currentTs) return;
		lastSetTimestamp = currentTs;

		if (lat !== null && lon !== null) {
			if (debounceTimer) {
				clearTimeout(debounceTimer);
			}

			debounceTimer = setTimeout(
				() => {
					fetchWindGrid(lat, lon);
				},
				250
			);
		}
	};

	const updateLocation = () => {
		let newLat = null;
		let newLon = null;

		if (mobileUI) {
			const coords = store.get('mapCoords');

			if (coords && (!lastSetPickerLocation || lastSetPickerLocation.lat !== coords.lat || lastSetPickerLocation.lon !== coords.lon)) {
				newLat = coords.lat;
				newLon = coords.lon;
				lastSetPickerLocation = coords;
			}
		} else {
			const loc = store.get('pickerLocation');

			if (loc && (!lastSetPickerLocation || lastSetPickerLocation.lat !== loc.lat || lastSetPickerLocation.lon !== loc.lon)) {
				newLat = loc.lat;
				newLon = loc.lon;
				lastSetPickerLocation = loc;
			}
		}

		if (newLat !== null && newLon !== null && (lat !== newLat || lon !== newLon)) {
			lat = newLat;
			lon = newLon;

			if (debounceTimer) {
				clearTimeout(debounceTimer);
			}

			debounceTimer = setTimeout(
				() => {
					fetchWindGrid(lat, lon);
				},
				400
			);

			$$invalidate(2, currentPosition = `📍 ${lat.toFixed(4)}, ${lon.toFixed(4)}`);
		}
	};

	onMount(() => {
		if (!document.getElementById('chartjs-script')) {
			const script = document.createElement('script');
			script.id = 'chartjs-script';
			script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
			document.head.appendChild(script);
		}

		loadFavs();
		const model = store.get('product');
		$$invalidate(3, currentModel = model);
		$$invalidate(2, currentPosition = "Favorites");
		setCallBackOnClick(selectHour);
		const W = window.W;
		$$invalidate(0, mobileUI = W.rootScope.isMobileOrTablet);

		if (mobileUI) {
			try {
				store.on('mapCoords', updateLocation);
			} catch(e) {
				
			}
		} else {
			try {
				store.on('pickerLocation', updateLocation);
			} catch(e) {
				
			}
		}

		try {
			store.on('timestamp', onSettingsChange);
		} catch(e) {
			
		}

		try {
			store.on('product', onSettingsChange);
		} catch(e) {
			
		}

		const coords = store.get('mapCoords');
		lat = coords.lat;
		lon = coords.lon;
		$$invalidate(2, currentPosition = `📍 ${coords.lat.toFixed(4)}, ${coords.lon.toFixed(4)}`);
		fetchWindGrid(coords.lat, coords.lon);
	});

	onDestroy(() => {
		if (mobileUI) {
			try {
				store.off('mapCoords', updateLocation);
			} catch(e) {
				
			}
		} else {
			try {
				store.off('pickerLocation', updateLocation);
			} catch(e) {
				
			}
		}

		try {
			store.off('timestamp', onSettingsChange);
		} catch(e) {
			
		}

		try {
			store.off('product', onSettingsChange);
		} catch(e) {
			
		}
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	return [
		mobileUI,
		currentStep,
		currentPosition,
		currentModel,
		textStatus,
		userFavs,
		groundElevation,
		groundTemperature,
		title,
		toggleStep,
		changeModel,
		onFavChange,
		click_handler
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
