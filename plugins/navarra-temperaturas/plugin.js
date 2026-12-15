const __pluginConfig =  {
  "name": "windy-plugin-navarra-temperaturas",
  "version": "1.0.0",
  "icon": "🔥",
  "title": "Prevención de incendios forestales · Navarra",
  "description": "Plugin no oficial con mapas de riesgo de incendio y avisos por temperaturas máximas del Gobierno de Navarra. Ofrece orientación para trabajos en suelo no urbanizable según el Anexo 4 del Plan 2026.",
  "author": "LurGeroa Basogintza",
  "repository": "https://github.com/MendioxGG/windy-plugin-navarra-temperaturas",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/navarra-temperaturas",
  "private": false,
  "built": 1786736561624,
  "builtReadable": "2026-08-14T19:42:41.624Z",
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

function null_to_empty(value) {
	return value == null ? '' : value;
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

const workGroups = [
    {
        id: '1',
        label: '1 · Actividad agraria'
    },
    {
        id: '2',
        label: '2 · Aprovechamientos forestales'
    },
    {
        id: '3',
        label: '3 · Trabajos forestales'
    },
    {
        id: '4',
        label: '4 · Obras y trabajos no agrarios/forestales'
    },
    {
        id: '5',
        label: '5 · Actividades no profesionales'
    },
    {
        id: '6',
        label: '6 · Campamentos'
    }
];
const groupActivities = {
    '1': [
        {
            value: 'agricultural',
            label: 'Labor agraria con maquinaria'
        }
    ],
    '2': [
        {
            value: 'humid-hardwood',
            label: 'Haya, robles atlánticos, alisos, fresnos, abedules o abetal'
        },
        {
            value: 'productive-conifer',
            label: 'Radiata, taeda, marítimo, laricio de Córcega, ciprés, alerce, pícea, Douglas…'
        },
        {
            value: 'pyrenean-pine',
            label: 'Pino silvestre o laricio del Pirineo'
        },
        {
            value: 'mediterranean',
            label: 'Carrascas, quejigos, robledal mediterráneo, pino alepo/laricio/silvestre…'
        },
        {
            value: 'poplar',
            label: 'Chopera'
        }
    ],
    '3': [
        {
            value: 'closure',
            label: 'Cierres forestales → construcción o mantenimiento mecanizado'
        },
        {
            value: 'manual-clearing',
            label: 'Desbroce manual → motodesbrozadora de cuchilla o disco'
        },
        {
            value: 'residues',
            label: 'Repoblaciones forestales → tratamiento mecánico de residuos'
        },
        {
            value: 'reforestation',
            label: 'Repoblaciones forestales → preparación o ahoyado mecanizado'
        },
        {
            value: 'mechanical-clearing',
            label: 'Desbroce mecanizado → areal, márgenes o previo a cierres'
        },
        {
            value: 'infrastructure',
            label: 'Infraestructuras forestales → construcción o mantenimiento'
        },
        {
            value: 'other-forest',
            label: 'Otra labor forestal no incluida en las tablas'
        }
    ],
    '4': [
        {
            value: 'spark-machinery',
            label: 'Maquinaria que genera chispas, deflagración o descargas'
        },
        {
            value: 'other-machinery',
            label: 'Resto de maquinaria y equipos'
        },
        {
            value: 'exempt-machinery',
            label: 'Maquinaria declarada no generadora en el Anexo 2026'
        }
    ],
    '5': [
        {
            value: 'non-professional',
            label: 'Corta, poda, desbroce o mantenimiento con maquinaria'
        }
    ],
    '6': [
        {
            value: 'camp-spark',
            label: 'Maquinaria que genera chispas o deflagración'
        },
        {
            value: 'camp-manual-clearing',
            label: 'Desbroce manual con motodesbrozadora'
        },
        {
            value: 'camp-mechanical-clearing',
            label: 'Desbroce mecanizado'
        },
        {
            value: 'camp-indoor-cooking',
            label: 'Cocina dentro de instalación móvil o fija'
        },
        {
            value: 'camp-outdoor-cooking',
            label: 'Cocina o fuego en el exterior'
        },
        {
            value: 'camp-other',
            label: 'Resto de maquinaria y equipos'
        }
    ]
};
function activitiesForGroup(group, zone = '') {
    const activities = groupActivities[group] ?? groupActivities['3'];
    if (group !== '2' || !zone) {
        return activities;
    }
    const band = zoneBand(zone);
    if (band === 'south') {
        return activities.filter((activity)=>[
                'mediterranean',
                'poplar'
            ].includes(activity.value));
    }
    if (band === 'north') {
        return activities.filter((activity)=>[
                'humid-hardwood',
                'productive-conifer',
                'poplar'
            ].includes(activity.value) || activity.value === 'pyrenean-pine' && key(zone).includes('pirineo'));
    }
    return activities;
}
const agriculturalLandOptions = [
    {
        value: 'irrigated',
        label: 'Regadío'
    },
    {
        value: 'dry',
        label: 'Secano'
    }
];
const waterAvailabilityOptions = [
    {
        value: 'yes',
        label: 'Sí, hay agua disponible y sin restricciones de uso'
    },
    {
        value: 'no',
        label: 'No → se aplican las condiciones de secano'
    }
];
const group4SettingOptions = [
    {
        value: 'civil',
        label: 'Obra civil o infraestructuras en suelo no urbanizable'
    },
    {
        value: 'building',
        label: 'Rehabilitación, construcción o demolición de edificios'
    },
    {
        value: 'mining',
        label: 'Minería o canteras'
    },
    {
        value: 'other',
        label: 'Otros trabajos en suelo no urbanizable'
    }
];
const group5TerrainOptions = [
    {
        value: 'forest',
        label: 'Terreno forestal: arbolado, matorral, pastos u otro asimilable'
    },
    {
        value: 'garden',
        label: 'Huerta, campo de cultivo u otro terreno asimilable'
    },
    {
        value: 'near-forest',
        label: 'Otro suelo no urbanizable a menos de 400 m de terreno forestal'
    }
];
const eventualFrequencies = [
    {
        value: 'eventual',
        label: 'Eventual'
    },
    {
        value: 'permanent',
        label: 'Permanente'
    }
];
const eventualSystem = [
    {
        value: 'indifferent',
        label: 'Indiferente'
    }
];
const permanentSystems = [
    {
        value: 'pressure',
        label: 'A presión'
    },
    {
        value: 'indifferent',
        label: 'Indiferente'
    },
    {
        value: 'flood',
        label: 'A manta'
    }
];
const dryCategories = [
    {
        value: 'dry-main',
        label: 'Cosecha con bajo contenido de humedad → cereales, leguminosas y cultivos herbáceos'
    },
    {
        value: 'dry-oilseed',
        label: 'Cosecha con bajo contenido de humedad → colza o girasol'
    },
    {
        value: 'dry-woody',
        label: 'Leñosos'
    },
    {
        value: 'dry-forage',
        label: 'Cosecha con alto contenido de humedad → forrajes'
    }
];
function agriculturalFrequencyOptions(selection) {
    return effectiveAgriculturalLand(selection) === 'irrigated' ? eventualFrequencies : [];
}
function agriculturalSystemOptions(selection) {
    if (effectiveAgriculturalLand(selection) === 'dry') {
        return [];
    }
    return selection.irrigationFrequency === 'permanent' ? permanentSystems : eventualSystem;
}
function agriculturalCategoryOptions(selection) {
    if (effectiveAgriculturalLand(selection) === 'dry') {
        return dryCategories;
    }
    if (selection.irrigationFrequency === 'eventual') {
        return [
            {
                value: 'irrigated-eventual-main',
                label: 'Cosecha con bajo contenido de humedad'
            },
            {
                value: 'irrigated-eventual-woody',
                label: 'Leñosos'
            }
        ];
    }
    if (selection.irrigationSystem === 'pressure') {
        return [
            {
                value: 'irrigated-permanent-main',
                label: 'Cosecha con bajo contenido de humedad'
            },
            {
                value: 'irrigated-permanent-forage',
                label: 'Cosecha en forrajes'
            }
        ];
    }
    if (selection.irrigationSystem === 'flood') {
        return [
            {
                value: 'irrigated-permanent-flood',
                label: 'Cultivos con riego a manta'
            }
        ];
    }
    return [
        {
            value: 'irrigated-permanent-woody',
            label: 'Leñosos'
        },
        {
            value: 'irrigated-permanent-horticulture',
            label: 'Hortícolas'
        }
    ];
}
function agriculturalCropOptions(selection) {
    const crops = {
        'dry-main': [
            {
                value: 'dry-cereals',
                label: 'Cereales, leguminosas proteaginosas y cultivos herbáceos u oleaginosos'
            }
        ],
        'dry-oilseed': [
            {
                value: 'dry-colza-sunflower',
                label: 'Colza o girasol'
            }
        ],
        'dry-woody': [
            {
                value: 'dry-woody-crops',
                label: 'Viñedo, olivar, frutales o aromáticas'
            }
        ],
        'dry-forage': [
            {
                value: 'dry-hay',
                label: 'Forraje en verde destinado a henificación o deshidratación'
            },
            {
                value: 'dry-silage',
                label: 'Forraje en verde destinado a ensilado, sin prehenificación'
            }
        ],
        'irrigated-eventual-main': [
            {
                value: 'irrigated-eventual-cereals',
                label: 'Cereales, incluido maíz, y leguminosas proteaginosas'
            }
        ],
        'irrigated-eventual-woody': [
            {
                value: 'irrigated-eventual-woody-crops',
                label: 'Viñedo, olivar, frutales o aromáticas'
            }
        ],
        'irrigated-permanent-main': [
            {
                value: 'irrigated-permanent-cereals',
                label: 'Cereales y leguminosas proteaginosas'
            }
        ],
        'irrigated-permanent-forage': [
            {
                value: 'irrigated-forage-crops',
                label: 'Alfalfa o maíz'
            }
        ],
        'irrigated-permanent-flood': [
            {
                value: 'irrigated-flood-crops',
                label: 'Arroz, cereales o maíz'
            }
        ],
        'irrigated-permanent-woody': [
            {
                value: 'irrigated-permanent-woody-crops',
                label: 'Viñedo, olivar o frutales'
            }
        ],
        'irrigated-permanent-horticulture': [
            {
                value: 'irrigated-horticulture-crops',
                label: 'Tomate, pimiento, alcachofa, coles, judías, espinacas y otros hortícolas'
            }
        ]
    };
    return crops[selection.agriculturalCategory] ?? [];
}
function agriculturalOperationOptions(selection) {
    if ([
        'dry-main',
        'irrigated-eventual-main'
    ].includes(selection.agriculturalCategory)) {
        return [
            {
                value: 'harvest',
                label: 'Cosecha, incluido empacado y picado'
            },
            {
                value: 'other',
                label: 'Otras labores'
            }
        ];
    }
    if (selection.agriculturalCrop === 'dry-hay') {
        return [
            {
                value: 'harvest-other',
                label: 'Cosecha u otras labores'
            },
            {
                value: 'turning-baling',
                label: 'Volteado, hilerado o empacado'
            }
        ];
    }
    return [];
}
function normalizeAgriculturalSelection(selection) {
    const normalized = {
        ...selection
    };
    const firstValid = (current, options)=>options.some((option)=>option.value === current) ? current : options[0]?.value ?? '';
    if (normalized.agriculturalLand === 'irrigated') {
        normalized.waterAvailable = firstValid(normalized.waterAvailable, waterAvailabilityOptions);
    } else {
        normalized.waterAvailable = '';
    }
    const frequencies = agriculturalFrequencyOptions(normalized);
    normalized.irrigationFrequency = firstValid(normalized.irrigationFrequency, frequencies);
    const systems = agriculturalSystemOptions(normalized);
    normalized.irrigationSystem = firstValid(normalized.irrigationSystem, systems);
    const categories = agriculturalCategoryOptions(normalized);
    normalized.agriculturalCategory = firstValid(normalized.agriculturalCategory, categories);
    const crops = agriculturalCropOptions(normalized);
    normalized.agriculturalCrop = firstValid(normalized.agriculturalCrop, crops);
    const operations = agriculturalOperationOptions(normalized);
    normalized.agriculturalOperation = firstValid(normalized.agriculturalOperation, operations);
    return normalized;
}
function effectiveAgriculturalLand(selection) {
    return selection.agriculturalLand === 'irrigated' && selection.waterAvailable === 'yes' ? 'irrigated' : 'dry';
}
function activityContext(group, activity) {
    if (group === '2') {
        const contexts = {
            'humid-hardwood': 'Grupo de la tabla: frondosas; incluye también los abetales y hayedo-abetales indicados en el Anexo.',
            'productive-conifer': 'Grupo de la tabla: coníferas de Vertiente Cantábrica, Pirineo y Centro Noroeste.',
            'pyrenean-pine': 'Grupo de la tabla: coníferas; únicamente Pirineo Navarro.',
            mediterranean: 'Grupo de la tabla: frondosas o coníferas mediterráneas de Centro Medio, Centro Sur y Ribera.',
            poplar: 'Grupo de la tabla: frondosas; choperas de cualquier comarca.'
        };
        return contexts[activity] ?? '';
    }
    if (group === '3') {
        const contexts = {
            closure: 'Grupo de la tabla: Arbolado o No arbolado. La vegetación concreta modifica las condiciones.',
            'manual-clearing': 'Grupo de la tabla: No arbolado.',
            residues: 'Ámbito: repoblaciones forestales. Grupo de la tabla: No arbolado. Incluye apilado, acordonado y astillado.',
            reforestation: 'Ámbito: repoblaciones forestales. Grupo: Arbolado o No arbolado en naranja; No arbolado en amarillo y sin aviso.',
            'mechanical-clearing': 'Grupo de la tabla: No arbolado. Incluye desbroce areal y lineal en márgenes o previo a cierres.',
            infrastructure: 'Grupo de la tabla: Arbolado o No arbolado. La vegetación concreta modifica las condiciones.',
            'other-forest': 'Actuación distinta de las enumeradas expresamente en las tablas del Grupo 3.'
        };
        return contexts[activity] ?? '';
    }
    if (group === '4') {
        return 'La tipología y la maquinaria se limitan a las combinaciones recogidas en el Grupo 4.';
    }
    if (group === '5') {
        return 'Actividad no profesional: se aplica la fila correspondiente al tipo de terreno seleccionado.';
    }
    if (group === '6') {
        return 'Actividad realizada en el ámbito de un campamento.';
    }
    return '';
}
const phone = 'Teléfono móvil.';
const extinguisher = 'Extintor hídrico de 9 L o mochila de 15 L.';
const observer = 'Observador.';
const tractorWater = 'Tractor con apero cortafuegos y/o tractor con al menos 1.000 L, o dos tractores con al menos 400 L cada uno, con aplicación de agua a presión.';
const waterVehicle = 'Vehículo con motobomba de alta presión y depósito mínimo de 400 L.';
const promoterMeans = 'El promotor debe disponer de medios suficientes de comunicación y extinción ante cualquier conato.';
const RULES_YEAR = 2026;
function key(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function result(kind, title, pages, conditions = [], note) {
    return {
        kind,
        title,
        pages,
        conditions,
        note
    };
}
function alertLevel(value) {
    const valueKey = key(value);
    if (valueKey.includes('rojo')) {
        return 'red';
    }
    if (valueKey.includes('naranja')) {
        return 'orange';
    }
    if (valueKey.includes('amarillo')) {
        return 'yellow';
    }
    if (valueKey.includes('sin aviso') || valueKey.includes('verde')) {
        return 'none';
    }
    return 'unknown';
}
function riskIsActive(value) {
    const valueKey = key(value);
    return valueKey.includes('muy alto') || valueKey.includes('extremo');
}
function riskIsKnown(value) {
    const valueKey = key(value);
    return [
        'muy bajo',
        'bajo',
        'moderado',
        'alto',
        'muy alto',
        'extremo'
    ].some((level)=>valueKey.includes(level));
}
function zoneBand(value) {
    const valueKey = key(value);
    if ([
        'cantabrica',
        'pirineo',
        'noroeste'
    ].some((zone)=>valueKey.includes(zone))) {
        return 'north';
    }
    if ([
        'centro medio',
        'centro sur',
        'ribera'
    ].some((zone)=>valueKey.includes(zone))) {
        return 'south';
    }
    return 'unknown';
}
function evaluateGroup1(level, selection) {
    if (level === 'red' && !selection.riceUnderWater) {
        return result('prohibited', 'Actividad prohibida', 'Grupo 1, pág. 2');
    }
    if (level === 'red') {
        return result('review', 'Excepción prevista para arroz bajo el agua', 'Grupo 1, pág. 2', [], 'Confirma que el cultivo se encuentra efectivamente bajo el agua y revisa las condiciones aplicables.');
    }
    const land = effectiveAgriculturalLand(selection);
    const page = land === 'irrigated' ? level === 'orange' ? '3' : level === 'yellow' ? '4' : '5' : level === 'orange' ? '6' : level === 'yellow' ? '7' : '8';
    const specialHarvest = [
        'dry-main',
        'irrigated-eventual-main'
    ].includes(selection.agriculturalCategory) && selection.agriculturalOperation === 'harvest';
    const specialForage = selection.agriculturalCrop === 'dry-hay' && selection.agriculturalOperation === 'turning-baling';
    if ((specialHarvest || specialForage) && (level === 'orange' || level === 'yellow')) {
        const conditions = [
            phone,
            observer,
            tractorWater
        ];
        if (level === 'orange') {
            conditions.push('Hasta las 14:00 horas.');
        }
        return result(level === 'orange' ? 'limited' : 'allowed', level === 'orange' ? 'Autorizada hasta las 14:00' : 'Autorizada con medidas preventivas', `Grupo 1, pág. ${page}`, conditions);
    }
    const note = selection.agriculturalLand === 'irrigated' && selection.waterAvailable === 'no' ? 'Aunque la parcela sea de regadío, el Anexo indica aplicar las condiciones de secano cuando no hay agua disponible o existen restricciones de uso.' : undefined;
    return result('allowed', 'Autorizada con medidas preventivas', `Grupo 1, pág. ${page}`, [
        phone,
        extinguisher
    ], note);
}
function evaluateGroup2(level, selection, zone) {
    if (level === 'red') {
        return result('prohibited', 'Actividad prohibida', 'Grupo 2, pág. 9');
    }
    if (level === 'none') {
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 2, pág. 12', [
            phone,
            extinguisher
        ]);
    }
    const band = zoneBand(zone);
    const activity = selection.activity;
    if (activity === 'poplar') {
        return result('allowed', 'Autorizada con medidas preventivas', `Grupo 2, pág. ${level === 'orange' ? '10' : '11'}`, [
            phone,
            extinguisher
        ]);
    }
    if (activity === 'mediterranean') {
        if (band !== 'south') {
            return result('review', 'Revisar la comarca y la vegetación', 'Grupo 2, págs. 10–12', [], 'La vegetación seleccionada se encuadra en las comarcas Centro Medio, Centro Sur y Ribera del Ebro.');
        }
        return result('prohibited', 'Actividad prohibida', `Grupo 2, pág. ${level === 'orange' ? '10' : '11'}`);
    }
    if (activity === 'pyrenean-pine') {
        if (!key(zone).includes('pirineo')) {
            return result('review', 'Revisar la comarca', 'Grupo 2, págs. 10–12', [], 'Esta categoría se refiere al Pirineo Navarro.');
        }
        if (level === 'orange') {
            return result('prohibited', 'Actividad prohibida', 'Grupo 2, pág. 10');
        }
        return result('limited', 'Autorizada hasta las 14:00', 'Grupo 2, pág. 11', [
            phone,
            extinguisher
        ]);
    }
    if (band !== 'north') {
        return result('review', 'Revisar la comarca y la vegetación', 'Grupo 2, págs. 10–12', [], 'La categoría seleccionada se encuadra en Vertiente Cantábrica, Pirineo o Centro Noroeste.');
    }
    if (activity === 'productive-conifer') {
        return level === 'orange' ? result('limited', 'Autorizada hasta las 14:00', 'Grupo 2, pág. 10', [
            phone,
            waterVehicle
        ]) : result('limited', 'Autorizada hasta las 14:00', 'Grupo 2, pág. 11', [
            phone,
            extinguisher
        ]);
    }
    return result('allowed', 'Autorizada con medidas preventivas', `Grupo 2, pág. ${level === 'orange' ? '10' : '11'}`, [
        phone,
        extinguisher
    ]);
}
function evaluateGroup3(level, selection, zone) {
    if (level === 'red') {
        return result('prohibited', 'Actividad prohibida', 'Grupo 3, pág. 13');
    }
    if (selection.activity === 'other-forest') {
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, nota de pág. 13', [
            phone,
            extinguisher
        ]);
    }
    if (level === 'none') {
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, pág. 19', [
            phone,
            extinguisher
        ]);
    }
    const band = zoneBand(zone);
    if (band === 'unknown') {
        return result('review', 'No se ha podido clasificar la comarca', 'Grupo 3, págs. 14–19');
    }
    const activity = selection.activity;
    if (level === 'orange') {
        if ([
            'manual-clearing',
            'residues',
            'mechanical-clearing'
        ].includes(activity) || band === 'south') {
            return result('prohibited', 'Actividad prohibida', 'Grupo 3, págs. 14–16');
        }
        if (activity === 'reforestation') {
            return result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 15', [
                phone,
                waterVehicle
            ]);
        }
        if (selection.vegetation !== 'humid') {
            return result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, págs. 14–15', [
                phone,
                waterVehicle
            ]);
        }
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, págs. 14–15', [
            phone,
            extinguisher
        ]);
    }
    if (activity === 'closure') {
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, pág. 17', [
            phone,
            extinguisher
        ]);
    }
    if (activity === 'manual-clearing') {
        return band === 'north' ? result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 17', [
            phone,
            extinguisher
        ]) : result('prohibited', 'Actividad prohibida', 'Grupo 3, pág. 17');
    }
    if (activity === 'residues') {
        return result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 17', [
            phone,
            waterVehicle
        ]);
    }
    if (activity === 'reforestation') {
        return band === 'north' ? result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, pág. 17', [
            phone,
            extinguisher
        ]) : result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 17', [
            phone,
            waterVehicle
        ]);
    }
    if (activity === 'mechanical-clearing') {
        return band === 'north' ? result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 17', [
            phone,
            waterVehicle
        ]) : result('prohibited', 'Actividad prohibida', 'Grupo 3, pág. 17');
    }
    if (band === 'south' || selection.vegetation !== 'humid') {
        return result('limited', 'Autorizada hasta las 14:00', 'Grupo 3, pág. 18', [
            phone,
            waterVehicle
        ]);
    }
    return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 3, pág. 18', [
        phone,
        extinguisher
    ]);
}
function evaluateGroup4(level, activity) {
    if (activity === 'exempt-machinery') {
        return result('not-active', 'Maquinaria no afectada por estas restricciones específicas', 'Consideración general 4, pág. 28', [], 'Incluye únicamente la relación expresa del Anexo 2026; deben cumplirse las demás normas y extremarse las precauciones.');
    }
    if (activity === 'other-machinery') {
        return result('allowed', 'Autorizada con medidas preventivas', `Grupo 4, págs. ${level === 'red' ? '21' : level === 'orange' ? '22' : '23'}`, [
            promoterMeans
        ]);
    }
    if (level === 'red') {
        return result('prohibited', 'Actividad prohibida', 'Grupo 4, pág. 21');
    }
    if (level === 'orange') {
        return result('limited', 'Autorizada hasta las 14:00', 'Grupo 4, pág. 22', [
            promoterMeans
        ]);
    }
    return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 4, pág. 23', [
        promoterMeans
    ]);
}
function evaluateGroup6(level, activity) {
    const page = 'Grupo 6, pág. 27';
    if (activity === 'camp-indoor-cooking') {
        return result('allowed', 'Autorizada con medidas preventivas', page, [
            phone,
            'Dos batefuegos.',
            'Extintor de 6 kg antibrasa.',
            'Manta ignífuga homologada de 180 × 180 cm.'
        ]);
    }
    if (activity === 'camp-outdoor-cooking') {
        return result('prohibited', 'Actividad prohibida', page);
    }
    if (level === 'red' || level === 'orange') {
        return result('prohibited', 'Actividad prohibida', page);
    }
    if (activity === 'camp-mechanical-clearing') {
        return result('limited', 'Autorizada hasta las 14:00', page, [
            phone,
            waterVehicle
        ]);
    }
    if (activity === 'camp-other') {
        return result('limited', 'Autorizada hasta las 14:00', page, [
            phone
        ]);
    }
    return result('limited', 'Autorizada hasta las 14:00', page, [
        phone,
        extinguisher
    ]);
}
function evaluateAuthorization(site, selection) {
    const yearMatch = site.date.match(/20\d{2}/);
    if (!yearMatch) {
        return result('review', 'No se ha podido verificar la vigencia del Anexo', 'Plan anual vigente', [], 'No se muestra una conclusión sin una fecha oficial reconocible. Consulta la fuente oficial.');
    }
    if (Number(yearMatch[0]) !== RULES_YEAR) {
        return result('review', `Reglas no disponibles para ${yearMatch[0]}`, 'Plan anual vigente', [], 'El asistente solo incorpora el Anexo 4 de 2026. Consulta el plan correspondiente al año seleccionado.');
    }
    if (!riskIsKnown(site.risk)) {
        return result('review', 'No se ha reconocido el nivel de riesgo', 'Guía de uso, pág. 1');
    }
    if (!riskIsActive(site.risk)) {
        return result('not-active', 'El régimen excepcional del Anexo 4 no está activado', 'Guía de uso, pág. 1', [], `Restricción no aplicada porque el Riesgo de Incendio ${site.risk} no alcanza el umbral Muy alto/Extremo. Deben seguir cumpliéndose el resto de normas y autorizaciones aplicables.`);
    }
    const level = alertLevel(site.temperature);
    if (level === 'unknown') {
        return result('review', 'No se ha reconocido la meteoalerta', 'Guía de uso, pág. 1');
    }
    if (selection.group === '1') {
        return evaluateGroup1(level, selection);
    }
    if (selection.group === '2') {
        return evaluateGroup2(level, selection, site.zone);
    }
    if (selection.group === '3') {
        return evaluateGroup3(level, selection, site.zone);
    }
    if (selection.group === '4') {
        return evaluateGroup4(level, selection.activity);
    }
    if (selection.group === '5') {
        if (level === 'red' || level === 'orange') {
            return result('prohibited', 'Actividad prohibida', 'Grupo 5, págs. 25–26');
        }
        if (level === 'yellow') {
            return result('limited', 'Autorizada hasta las 14:00', 'Grupo 5, pág. 26', [
                phone
            ]);
        }
        return result('allowed', 'Autorizada con medidas preventivas', 'Grupo 5, pág. 26', [
            phone
        ]);
    }
    return evaluateGroup6(level, selection.activity);
}

const config = {
    version: '1.0.0',
    title: 'Prevención de incendios forestales · Navarra'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1gvbvt1", ".navarra-fire-plugin.svelte-1gvbvt1.svelte-1gvbvt1{color:inherit}.intro.svelte-1gvbvt1.svelte-1gvbvt1,.source.svelte-1gvbvt1.svelte-1gvbvt1,.message.svelte-1gvbvt1.svelte-1gvbvt1,.click-hint.svelte-1gvbvt1.svelte-1gvbvt1{line-height:1.45}.intro.svelte-1gvbvt1.svelte-1gvbvt1{margin:0 0 16px}fieldset.svelte-1gvbvt1.svelte-1gvbvt1{border:0;margin:0 0 16px;padding:0}legend.svelte-1gvbvt1.svelte-1gvbvt1{font-size:12px;font-weight:700;margin-bottom:7px;text-transform:uppercase}.product-selector.svelte-1gvbvt1.svelte-1gvbvt1,.day-selector.svelte-1gvbvt1.svelte-1gvbvt1{display:grid;gap:6px}.product-selector.svelte-1gvbvt1.svelte-1gvbvt1{grid-template-columns:1fr 1fr}.day-selector.svelte-1gvbvt1.svelte-1gvbvt1{grid-template-columns:repeat(3, minmax(0, 1fr))}.product-selector.svelte-1gvbvt1 button.svelte-1gvbvt1,.day-selector.svelte-1gvbvt1 button.svelte-1gvbvt1,.zoom-button.svelte-1gvbvt1.svelte-1gvbvt1{border:1px solid rgba(128, 128, 128, 0.45);border-radius:7px;cursor:pointer}.product-selector.svelte-1gvbvt1 button.svelte-1gvbvt1,.day-selector.svelte-1gvbvt1 button.svelte-1gvbvt1{background:rgba(128, 128, 128, 0.12);color:inherit;padding:7px 4px}.product-selector.svelte-1gvbvt1 button.svelte-1gvbvt1{align-items:center;display:flex;font-size:12px;font-weight:700;gap:7px;justify-content:center;min-height:48px}.product-icon.svelte-1gvbvt1.svelte-1gvbvt1{font-size:17px}.day-selector.svelte-1gvbvt1 button.svelte-1gvbvt1{min-height:54px}.product-selector.svelte-1gvbvt1 button.active.svelte-1gvbvt1,.day-selector.svelte-1gvbvt1 button.active.svelte-1gvbvt1{background:#d64545;border-color:#d64545;color:white}.day-selector.svelte-1gvbvt1 span.svelte-1gvbvt1,.day-selector.svelte-1gvbvt1 small.svelte-1gvbvt1{display:block}.day-selector.svelte-1gvbvt1 span.svelte-1gvbvt1{font-size:12px;font-weight:700}.day-selector.svelte-1gvbvt1 small.svelte-1gvbvt1{font-size:10px;margin-top:3px;opacity:0.85}.opacity-control.svelte-1gvbvt1.svelte-1gvbvt1{display:flex;font-size:12px;justify-content:space-between;margin-bottom:5px}input[type='range'].svelte-1gvbvt1.svelte-1gvbvt1{accent-color:#d64545;margin:0 0 16px;width:100%}.navarra-alert-legend.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(255, 255, 255, 0.07);border:1px solid rgba(255, 255, 255, 0.16);border-radius:7px;color:inherit;display:grid;font-size:10px;gap:5px 6px;grid-template-columns:repeat(4, minmax(0, 1fr));margin-bottom:12px;padding:7px 8px;position:static;width:auto}.navarra-alert-legend__item.svelte-1gvbvt1.svelte-1gvbvt1{align-items:center;display:flex;gap:4px;min-width:0}.navarra-alert-legend__item--wide.svelte-1gvbvt1.svelte-1gvbvt1{grid-column:span 2}.navarra-alert-legend__swatch.svelte-1gvbvt1.svelte-1gvbvt1{border:1px solid #222;box-sizing:border-box;display:inline-block;flex:0 0 11px;height:11px;width:11px}.layer-status.svelte-1gvbvt1.svelte-1gvbvt1{align-items:center;background:rgba(128, 128, 128, 0.14);border-radius:4px;display:flex;font-size:11px;gap:7px;margin:0 0 8px;padding:6px 8px}.layer-status--error.svelte-1gvbvt1.svelte-1gvbvt1{border-left:3px solid #d64545;justify-content:space-between}.layer-status.svelte-1gvbvt1 button.svelte-1gvbvt1{background:transparent;border:1px solid currentColor;border-radius:4px;color:inherit;cursor:pointer;font-size:10px;padding:3px 6px}.click-hint.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(214, 69, 69, 0.14);border-left:3px solid #d64545;border-radius:4px;font-size:12px;margin:0 0 14px;padding:8px 10px}.click-hint.svelte-1gvbvt1 span.svelte-1gvbvt1{margin-right:4px}.work-advisor.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(255, 255, 255, 0.07);border:1px solid rgba(255, 255, 255, 0.18);border-radius:8px;margin:0 0 16px;padding:12px}.work-advisor.svelte-1gvbvt1 h3.svelte-1gvbvt1{font-size:16px;margin:0 0 4px}.location-summary.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(0, 0, 0, 0.12);border:1px solid rgba(255, 255, 255, 0.1);border-radius:6px;font-size:13px;line-height:1.3;margin:9px 0 10px;padding:8px}.situation-summary.svelte-1gvbvt1.svelte-1gvbvt1{display:grid;gap:7px;grid-template-columns:1fr 1fr;margin-bottom:12px}.situation-summary.svelte-1gvbvt1 div.svelte-1gvbvt1{background:rgba(0, 0, 0, 0.12);border-radius:6px;padding:7px}.situation-summary.svelte-1gvbvt1 span.svelte-1gvbvt1,.situation-summary.svelte-1gvbvt1 strong.svelte-1gvbvt1{display:block}.situation-summary.svelte-1gvbvt1 span.svelte-1gvbvt1{font-size:10px;margin-bottom:4px}.situation-summary.svelte-1gvbvt1 strong.svelte-1gvbvt1{border-left:4px solid #777;font-size:12px;padding-left:6px}.vehicle-warning.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(220, 48, 56, 0.16);border:1px solid rgba(220, 48, 56, 0.6);border-left:5px solid #dc3038;border-radius:6px;font-size:11px;line-height:1.4;margin:0 0 12px;padding:10px}.vehicle-warning.svelte-1gvbvt1 h4.svelte-1gvbvt1{font-size:13px;margin:0 0 7px}.vehicle-warning.svelte-1gvbvt1 p.svelte-1gvbvt1{margin:6px 0}.vehicle-warning.svelte-1gvbvt1 summary.svelte-1gvbvt1{cursor:pointer;font-weight:700;margin:8px 0}.vehicle-warning.svelte-1gvbvt1 ol.svelte-1gvbvt1,.vehicle-warning.svelte-1gvbvt1 ul.svelte-1gvbvt1{margin:6px 0 8px;padding-left:20px}.vehicle-warning.svelte-1gvbvt1 li.svelte-1gvbvt1{margin-bottom:4px}.vehicle-warning.svelte-1gvbvt1 a.svelte-1gvbvt1{color:inherit;font-weight:700;text-decoration:underline}.vehicle-warning__caveat.svelte-1gvbvt1.svelte-1gvbvt1{border-top:1px solid rgba(220, 48, 56, 0.35);padding-top:7px}.form-label.svelte-1gvbvt1.svelte-1gvbvt1{display:block;font-size:11px;font-weight:700;margin:10px 0 4px;text-transform:uppercase}.work-advisor.svelte-1gvbvt1 select.svelte-1gvbvt1{background:#fff;border:1px solid #aaa;border-radius:5px;box-sizing:border-box;color:#222;font-size:12px;padding:8px;width:100%}.check-label.svelte-1gvbvt1.svelte-1gvbvt1{align-items:flex-start;display:flex;font-size:12px;gap:7px;line-height:1.35;margin-top:10px}.check-label.svelte-1gvbvt1 input.svelte-1gvbvt1{margin-top:2px}.activity-context.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(41, 152, 200, 0.14);border-left:3px solid #2998c8;border-radius:4px;font-size:11px;font-weight:600;line-height:1.4;margin:7px 0 0;padding:7px 8px}.authorization-result.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(80, 80, 80, 0.18);border-left:5px solid #777;border-radius:5px;margin-top:12px;padding:10px}.authorization-result--allowed.svelte-1gvbvt1.svelte-1gvbvt1{border-left-color:#25ad55}.authorization-result--limited.svelte-1gvbvt1.svelte-1gvbvt1{border-left-color:#f08b18}.authorization-result--prohibited.svelte-1gvbvt1.svelte-1gvbvt1{border-left-color:#dc3038}.authorization-result--not-active.svelte-1gvbvt1.svelte-1gvbvt1{border-left-color:#2998c8}.authorization-result--review.svelte-1gvbvt1.svelte-1gvbvt1{border-left-color:#e1b21b}.authorization-result.svelte-1gvbvt1 h4.svelte-1gvbvt1{font-size:15px;margin:0 0 7px}.authorization-result.svelte-1gvbvt1 .result-context.svelte-1gvbvt1{font-size:10px;font-weight:700;letter-spacing:0.03em;margin:0 0 5px;opacity:0.78;text-transform:uppercase}.authorization-result.svelte-1gvbvt1 ul.svelte-1gvbvt1{font-size:13px;line-height:1.45;margin:0 0 7px;padding-left:18px}.authorization-result.svelte-1gvbvt1 p.svelte-1gvbvt1{font-size:13px;line-height:1.45;margin:6px 0}.authorization-result.svelte-1gvbvt1 small.svelte-1gvbvt1{display:block;font-size:10px;margin-top:7px;opacity:0.8}.copy-summary-button.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(41, 152, 200, 0.16);border:1px solid rgba(41, 152, 200, 0.65);border-radius:6px;color:inherit;cursor:pointer;font-size:12px;font-weight:700;margin-top:8px;padding:9px 10px;width:100%}.copy-summary-button--success.svelte-1gvbvt1.svelte-1gvbvt1{background:rgba(37, 173, 85, 0.18);border-color:#25ad55}.legal-note.svelte-1gvbvt1.svelte-1gvbvt1{font-size:10px;line-height:1.4;margin:10px 0 0;opacity:0.82}.legal-note.svelte-1gvbvt1 a.svelte-1gvbvt1{color:inherit;text-decoration:underline}.zoom-button.svelte-1gvbvt1.svelte-1gvbvt1{background:#d64545;color:white;font-weight:700;padding:10px 12px;width:100%}.message.svelte-1gvbvt1.svelte-1gvbvt1{font-size:12px;margin:12px 0 0}.error-message.svelte-1gvbvt1.svelte-1gvbvt1{color:#e15151}.source.svelte-1gvbvt1.svelte-1gvbvt1{font-size:11px;margin:18px 0 0;opacity:0.8}.credits.svelte-1gvbvt1.svelte-1gvbvt1{font-size:11px;margin:7px 0 0;opacity:0.8}.source.svelte-1gvbvt1 a.svelte-1gvbvt1,.credits.svelte-1gvbvt1 a.svelte-1gvbvt1{color:inherit;text-decoration:underline}.navarra-feature-status{color:#222;font-size:13px;padding:8px 3px}.navarra-feature-status--error{color:#b52323}.navarra-feature-popup{color:#222;font:13px/1.35 Arial, sans-serif;min-width:240px}.navarra-feature-popup h3{border-bottom:2px solid #d64545;font-size:15px;margin:0 0 8px;padding:0 20px 6px 0}.navarra-feature-card{background:#f2f2f2;border:1px solid #ddd;border-radius:5px;margin:0 0 8px;overflow:hidden}.navarra-feature-card:last-child{margin-bottom:0}.navarra-feature-card h4{background:#e3e3e3;font-size:14px;margin:0;padding:6px 8px}.navarra-feature-card dl{margin:0}.navarra-feature-card dl div{display:grid;gap:6px;grid-template-columns:100px minmax(0, 1fr);padding:5px 8px}.navarra-feature-card dl div:nth-child(even){background:#fff}.navarra-feature-card dt{font-weight:700}.navarra-feature-card dd{margin:0;overflow-wrap:anywhere}.navarra-popup-hint{font-size:11px;margin:7px 2px 2px}.navarra-alert-badge{border-radius:3px;color:#111;display:inline-block;font-weight:700;padding:1px 6px}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[93] = list[i];
	return child_ctx;
}

function get_each_context_8(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[111] = list[i];
	return child_ctx;
}

function get_each_context_9(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_10(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_5(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_6(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_7(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[96] = list[i];
	return child_ctx;
}

function get_each_context_11(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[118] = list[i];
	return child_ctx;
}

function get_each_context_12(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[121] = list[i];
	return child_ctx;
}

function get_each_context_13(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[124] = list[i];
	return child_ctx;
}

function get_each_context_14(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[127] = list[i];
	return child_ctx;
}

function get_each_context_15(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[130] = list[i];
	return child_ctx;
}

// (20:12) {#each products as product}
function create_each_block_15(ctx) {
	let button;
	let span0;
	let t1;
	let span1;
	let t3;
	let button_aria_pressed_value;
	let mounted;
	let dispose;

	function click_handler_2() {
		return /*click_handler_2*/ ctx[54](/*product*/ ctx[130]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			span0.textContent = `${/*product*/ ctx[130].icon}`;
			t1 = space();
			span1 = element("span");
			span1.textContent = `${/*product*/ ctx[130].shortLabel}`;
			t3 = space();
			attr(span0, "class", "product-icon svelte-1gvbvt1");
			attr(span0, "aria-hidden", "true");
			attr(button, "type", "button");
			attr(button, "aria-pressed", button_aria_pressed_value = /*selectedProduct*/ ctx[0] === /*product*/ ctx[130].id);
			attr(button, "class", "svelte-1gvbvt1");
			toggle_class(button, "active", /*selectedProduct*/ ctx[0] === /*product*/ ctx[130].id);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(button, t1);
			append(button, span1);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_2);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*selectedProduct*/ 1 && button_aria_pressed_value !== (button_aria_pressed_value = /*selectedProduct*/ ctx[0] === /*product*/ ctx[130].id)) {
				attr(button, "aria-pressed", button_aria_pressed_value);
			}

			if (dirty[0] & /*selectedProduct*/ 1 | dirty[1] & /*products*/ 4) {
				toggle_class(button, "active", /*selectedProduct*/ ctx[0] === /*product*/ ctx[130].id);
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

// (37:12) {#each days as day}
function create_each_block_14(ctx) {
	let button;
	let span;
	let t1;
	let small;
	let t3;
	let button_aria_pressed_value;
	let mounted;
	let dispose;

	function click_handler_3() {
		return /*click_handler_3*/ ctx[55](/*day*/ ctx[127]);
	}

	return {
		c() {
			button = element("button");
			span = element("span");
			span.textContent = `${/*day*/ ctx[127].label}`;
			t1 = space();
			small = element("small");
			small.textContent = `${formatDate(/*day*/ ctx[127].offset)}`;
			t3 = space();
			attr(span, "class", "svelte-1gvbvt1");
			attr(small, "class", "svelte-1gvbvt1");
			attr(button, "type", "button");
			attr(button, "aria-pressed", button_aria_pressed_value = /*selectedDay*/ ctx[1] === /*day*/ ctx[127].offset);
			attr(button, "class", "svelte-1gvbvt1");
			toggle_class(button, "active", /*selectedDay*/ ctx[1] === /*day*/ ctx[127].offset);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span);
			append(button, t1);
			append(button, small);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_3);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*selectedDay*/ 2 && button_aria_pressed_value !== (button_aria_pressed_value = /*selectedDay*/ ctx[1] === /*day*/ ctx[127].offset)) {
				attr(button, "aria-pressed", button_aria_pressed_value);
			}

			if (dirty[0] & /*selectedDay*/ 2 | dirty[1] & /*days*/ 8) {
				toggle_class(button, "active", /*selectedDay*/ ctx[1] === /*day*/ ctx[127].offset);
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

// (52:8) {#each currentLegend as item}
function create_each_block_13(ctx) {
	let div;
	let span0;
	let span0_style_value;
	let t0;
	let span1;
	let t1_value = /*item*/ ctx[124].label + "";
	let t1;
	let t2;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			t0 = space();
			span1 = element("span");
			t1 = text(t1_value);
			t2 = space();
			attr(span0, "class", "navarra-alert-legend__swatch svelte-1gvbvt1");
			attr(span0, "style", span0_style_value = `background: ${/*item*/ ctx[124].color}`);
			attr(div, "class", "navarra-alert-legend__item svelte-1gvbvt1");
			toggle_class(div, "navarra-alert-legend__item--wide", /*item*/ ctx[124].wide);
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(div, t0);
			append(div, span1);
			append(span1, t1);
			append(div, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentLegend*/ 1073741824 && span0_style_value !== (span0_style_value = `background: ${/*item*/ ctx[124].color}`)) {
				attr(span0, "style", span0_style_value);
			}

			if (dirty[0] & /*currentLegend*/ 1073741824 && t1_value !== (t1_value = /*item*/ ctx[124].label + "")) set_data(t1, t1_value);

			if (dirty[0] & /*currentLegend*/ 1073741824) {
				toggle_class(div, "navarra-alert-legend__item--wide", /*item*/ ctx[124].wide);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (80:4) {#if error}
function create_if_block_17(ctx) {
	let div;
	let span;
	let t0;
	let t1;
	let button;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			span = element("span");
			t0 = text(/*error*/ ctx[19]);
			t1 = space();
			button = element("button");
			button.textContent = "Reintentar";
			attr(button, "type", "button");
			attr(button, "class", "svelte-1gvbvt1");
			attr(div, "class", "layer-status layer-status--error svelte-1gvbvt1");
			attr(div, "role", "alert");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span);
			append(span, t0);
			append(div, t1);
			append(div, button);

			if (!mounted) {
				dispose = listen(button, "click", /*retryLayer*/ ctx[38]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 524288) set_data(t0, /*error*/ ctx[19]);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			mounted = false;
			dispose();
		}
	};
}

// (92:4) {#if inspection}
function create_if_block(ctx) {
	let section;
	let h3;
	let t1;
	let div0;
	let strong0;
	let t2_value = /*inspection*/ ctx[2].municipality + "";
	let t2;
	let t3;
	let span0;
	let t4;
	let t5_value = /*inspection*/ ctx[2].zone + "";
	let t5;
	let t6;
	let div3;
	let div1;
	let span1;
	let t8;
	let strong1;
	let t9_value = /*inspection*/ ctx[2].risk + "";
	let t9;
	let strong1_style_value;
	let t10;
	let div2;
	let span2;
	let t12;
	let strong2;
	let t13_value = /*inspection*/ ctx[2].temperature + "";
	let t13;
	let strong2_style_value;
	let t14;
	let show_if_3 = isExtremeRisk(/*inspection*/ ctx[2].risk);
	let t15;
	let label;
	let t17;
	let select;
	let t18;
	let show_if_2;
	let t19;
	let t20;
	let show_if_1 = /*selectedGroup*/ ctx[3] === '1' && isRedAlert(/*inspection*/ ctx[2].temperature);
	let t21;
	let show_if = /*selectedGroup*/ ctx[3] === '3' && ['closure', 'infrastructure'].includes(/*selectedActivity*/ ctx[4]);
	let t22;
	let t23;
	let p;
	let t24;
	let a;
	let t25;
	let t26;
	let mounted;
	let dispose;
	let if_block0 = show_if_3 && create_if_block_16(ctx);
	let each_value_11 = ensure_array_like(workGroups);
	let each_blocks = [];

	for (let i = 0; i < each_value_11.length; i += 1) {
		each_blocks[i] = create_each_block_11(get_each_context_11(ctx, each_value_11, i));
	}

	function select_block_type(ctx, dirty) {
		if (dirty[0] & /*selectedGroup, inspection*/ 12) show_if_2 = null;
		if (show_if_2 == null) show_if_2 = !!(/*selectedGroup*/ ctx[3] === '1' && !isRedAlert(/*inspection*/ ctx[2].temperature));
		if (show_if_2) return create_if_block_7;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx, [-1, -1, -1, -1, -1]);
	let if_block1 = current_block_type(ctx);
	let if_block2 = /*selectedActivityContext*/ ctx[27] && create_if_block_6(ctx);
	let if_block3 = show_if_1 && create_if_block_5(ctx);
	let if_block4 = show_if && create_if_block_4(ctx);
	let if_block5 = /*workResult*/ ctx[21] && create_if_block_1(ctx);

	return {
		c() {
			section = element("section");
			h3 = element("h3");
			h3.textContent = "Consulta orientativa de restricciones en trabajos";
			t1 = space();
			div0 = element("div");
			strong0 = element("strong");
			t2 = text(t2_value);
			t3 = space();
			span0 = element("span");
			t4 = text("· ");
			t5 = text(t5_value);
			t6 = space();
			div3 = element("div");
			div1 = element("div");
			span1 = element("span");
			span1.textContent = "Riesgo de incendio";
			t8 = space();
			strong1 = element("strong");
			t9 = text(t9_value);
			t10 = space();
			div2 = element("div");
			span2 = element("span");
			span2.textContent = "Meteoalerta";
			t12 = space();
			strong2 = element("strong");
			t13 = text(t13_value);
			t14 = space();
			if (if_block0) if_block0.c();
			t15 = space();
			label = element("label");
			label.textContent = "Ámbito de la actividad";
			t17 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t18 = space();
			if_block1.c();
			t19 = space();
			if (if_block2) if_block2.c();
			t20 = space();
			if (if_block3) if_block3.c();
			t21 = space();
			if (if_block4) if_block4.c();
			t22 = space();
			if (if_block5) if_block5.c();
			t23 = space();
			p = element("p");
			t24 = text("Este resultado no constituye una autorización ni cuenta con participación, patrocinio\n                o respaldo del Gobierno de Navarra. Comprueba siempre la normativa y posibles\n                modificaciones o suspensiones vigentes.\n                ");
			a = element("a");
			t25 = text("Consultar el Anexo oficial");
			t26 = text(".");
			attr(h3, "id", "work-advisor-title");
			attr(h3, "class", "svelte-1gvbvt1");
			attr(div0, "class", "location-summary svelte-1gvbvt1");
			attr(span1, "class", "svelte-1gvbvt1");
			attr(strong1, "style", strong1_style_value = `border-color:${alertColor(/*inspection*/ ctx[2].risk)}`);
			attr(strong1, "class", "svelte-1gvbvt1");
			attr(div1, "class", "svelte-1gvbvt1");
			attr(span2, "class", "svelte-1gvbvt1");
			attr(strong2, "style", strong2_style_value = `border-color:${alertColor(/*inspection*/ ctx[2].temperature)}`);
			attr(strong2, "class", "svelte-1gvbvt1");
			attr(div2, "class", "svelte-1gvbvt1");
			attr(div3, "class", "situation-summary svelte-1gvbvt1");
			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "work-group");
			attr(select, "id", "work-group");
			attr(select, "class", "svelte-1gvbvt1");
			attr(a, "href", ANNEX_2026_URL);
			attr(a, "target", "_blank");
			attr(a, "rel", "noreferrer");
			attr(a, "class", "svelte-1gvbvt1");
			attr(p, "class", "legal-note svelte-1gvbvt1");
			attr(section, "class", "work-advisor svelte-1gvbvt1");
			attr(section, "aria-labelledby", "work-advisor-title");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, h3);
			append(section, t1);
			append(section, div0);
			append(div0, strong0);
			append(strong0, t2);
			append(div0, t3);
			append(div0, span0);
			append(span0, t4);
			append(span0, t5);
			append(section, t6);
			append(section, div3);
			append(div3, div1);
			append(div1, span1);
			append(div1, t8);
			append(div1, strong1);
			append(strong1, t9);
			append(div3, t10);
			append(div3, div2);
			append(div2, span2);
			append(div2, t12);
			append(div2, strong2);
			append(strong2, t13);
			append(section, t14);
			if (if_block0) if_block0.m(section, null);
			append(section, t15);
			append(section, label);
			append(section, t17);
			append(section, select);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*selectedGroup*/ ctx[3]);
			append(section, t18);
			if_block1.m(section, null);
			append(section, t19);
			if (if_block2) if_block2.m(section, null);
			append(section, t20);
			if (if_block3) if_block3.m(section, null);
			append(section, t21);
			if (if_block4) if_block4.m(section, null);
			append(section, t22);
			if (if_block5) if_block5.m(section, null);
			append(section, t23);
			append(section, p);
			append(p, t24);
			append(p, a);
			append(a, t25);
			append(p, t26);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*changeWorkGroup*/ ctx[39]),
					listen(section, "click", stop_propagation(/*click_handler*/ ctx[48])),
					listen(section, "dblclick", stop_propagation(/*dblclick_handler*/ ctx[49])),
					listen(section, "pointerdown", stop_propagation(/*pointerdown_handler*/ ctx[50])),
					listen(section, "wheel", stop_propagation(/*wheel_handler*/ ctx[51])),
					listen(section, "keydown", stop_propagation(/*keydown_handler*/ ctx[52]))
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*inspection*/ 4 && t2_value !== (t2_value = /*inspection*/ ctx[2].municipality + "")) set_data(t2, t2_value);
			if (dirty[0] & /*inspection*/ 4 && t5_value !== (t5_value = /*inspection*/ ctx[2].zone + "")) set_data(t5, t5_value);
			if (dirty[0] & /*inspection*/ 4 && t9_value !== (t9_value = /*inspection*/ ctx[2].risk + "")) set_data(t9, t9_value);

			if (dirty[0] & /*inspection*/ 4 && strong1_style_value !== (strong1_style_value = `border-color:${alertColor(/*inspection*/ ctx[2].risk)}`)) {
				attr(strong1, "style", strong1_style_value);
			}

			if (dirty[0] & /*inspection*/ 4 && t13_value !== (t13_value = /*inspection*/ ctx[2].temperature + "")) set_data(t13, t13_value);

			if (dirty[0] & /*inspection*/ 4 && strong2_style_value !== (strong2_style_value = `border-color:${alertColor(/*inspection*/ ctx[2].temperature)}`)) {
				attr(strong2, "style", strong2_style_value);
			}

			if (dirty[0] & /*inspection*/ 4) show_if_3 = isExtremeRisk(/*inspection*/ ctx[2].risk);

			if (show_if_3) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_16(ctx);
					if_block0.c();
					if_block0.m(section, t15);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*selectedGroup*/ 8) {
				select_option(select, /*selectedGroup*/ ctx[3]);
			}

			if (current_block_type === (current_block_type = select_block_type(ctx, dirty)) && if_block1) {
				if_block1.p(ctx, dirty);
			} else {
				if_block1.d(1);
				if_block1 = current_block_type(ctx);

				if (if_block1) {
					if_block1.c();
					if_block1.m(section, t19);
				}
			}

			if (/*selectedActivityContext*/ ctx[27]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_6(ctx);
					if_block2.c();
					if_block2.m(section, t20);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*selectedGroup, inspection*/ 12) show_if_1 = /*selectedGroup*/ ctx[3] === '1' && isRedAlert(/*inspection*/ ctx[2].temperature);

			if (show_if_1) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_5(ctx);
					if_block3.c();
					if_block3.m(section, t21);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[0] & /*selectedGroup, selectedActivity*/ 24) show_if = /*selectedGroup*/ ctx[3] === '3' && ['closure', 'infrastructure'].includes(/*selectedActivity*/ ctx[4]);

			if (show_if) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_4(ctx);
					if_block4.c();
					if_block4.m(section, t22);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (/*workResult*/ ctx[21]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);
				} else {
					if_block5 = create_if_block_1(ctx);
					if_block5.c();
					if_block5.m(section, t23);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			if (if_block0) if_block0.d();
			destroy_each(each_blocks, detaching);
			if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			if (if_block4) if_block4.d();
			if (if_block5) if_block5.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (118:12) {#if isExtremeRisk(inspection.risk)}
function create_if_block_16(ctx) {
	let article;
	let h4;
	let t1;
	let p0;
	let t3;
	let details;
	let summary;
	let t5;
	let ol;
	let t6;
	let p1;
	let t8;
	let ul;
	let t16;
	let p2;
	let t18;
	let a;
	let t19;
	let each_value_12 = ensure_array_like(/*VEHICLE_EXCEPTIONS*/ ctx[35]);
	let each_blocks = [];

	for (let i = 0; i < each_value_12.length; i += 1) {
		each_blocks[i] = create_each_block_12(get_each_context_12(ctx, each_value_12, i));
	}

	return {
		c() {
			article = element("article");
			h4 = element("h4");
			h4.textContent = "⛔ Circulación de vehículos con riesgo Extremo";
			t1 = space();
			p0 = element("p");
			p0.textContent = "Los vehículos a motor no pueden circular por pistas forestales y otros\n                        caminos rurales, salvo las excepciones previstas en el Plan 2026.";
			t3 = space();
			details = element("details");
			summary = element("summary");
			summary.textContent = "Ver las 12 excepciones";
			t5 = space();
			ol = element("ol");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t6 = space();
			p1 = element("p");
			p1.innerHTML = `<strong>En todos los casos:</strong>`;
			t8 = space();
			ul = element("ul");
			ul.innerHTML = `<li class="svelte-1gvbvt1">Estacionar únicamente en lugares libres de vegetación y sin obstaculizar el tráfico.</li> <li class="svelte-1gvbvt1">Disponer de teléfono móvil.</li> <li class="svelte-1gvbvt1">Disponer de extintor hídrico de al menos 9 L o mochila extintora de al menos 15 L.</li> <li class="svelte-1gvbvt1">Avisar inmediatamente al 112-SOS Navarra ante cualquier fuego o indicio de fuego.</li>`;
			t16 = space();
			p2 = element("p");
			p2.textContent = "Una excepción para circular no autoriza por sí misma el trabajo o actividad.\n                        También pueden existir limitaciones extraordinarias que no figuren en el WMS.";
			t18 = space();
			a = element("a");
			t19 = text("Consultar el Plan oficial de 2026");
			attr(h4, "class", "svelte-1gvbvt1");
			attr(p0, "class", "svelte-1gvbvt1");
			attr(summary, "class", "svelte-1gvbvt1");
			attr(ol, "class", "svelte-1gvbvt1");
			attr(p1, "class", "svelte-1gvbvt1");
			attr(ul, "class", "svelte-1gvbvt1");
			attr(p2, "class", "vehicle-warning__caveat svelte-1gvbvt1");
			attr(a, "href", PLAN_2026_URL);
			attr(a, "target", "_blank");
			attr(a, "rel", "noreferrer");
			attr(a, "class", "svelte-1gvbvt1");
			attr(article, "class", "vehicle-warning svelte-1gvbvt1");
			attr(article, "role", "alert");
		},
		m(target, anchor) {
			insert(target, article, anchor);
			append(article, h4);
			append(article, t1);
			append(article, p0);
			append(article, t3);
			append(article, details);
			append(details, summary);
			append(details, t5);
			append(details, ol);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ol, null);
				}
			}

			append(article, t6);
			append(article, p1);
			append(article, t8);
			append(article, ul);
			append(article, t16);
			append(article, p2);
			append(article, t18);
			append(article, a);
			append(a, t19);
		},
		p(ctx, dirty) {
			if (dirty[1] & /*VEHICLE_EXCEPTIONS*/ 16) {
				each_value_12 = ensure_array_like(/*VEHICLE_EXCEPTIONS*/ ctx[35]);
				let i;

				for (i = 0; i < each_value_12.length; i += 1) {
					const child_ctx = get_each_context_12(ctx, each_value_12, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_12(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ol, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_12.length;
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

// (128:28) {#each VEHICLE_EXCEPTIONS as exception}
function create_each_block_12(ctx) {
	let li;

	return {
		c() {
			li = element("li");
			li.textContent = `${/*exception*/ ctx[121]}`;
			attr(li, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, li, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (150:16) {#each workGroups as group}
function create_each_block_11(ctx) {
	let option_1;

	return {
		c() {
			option_1 = element("option");
			option_1.textContent = `${/*group*/ ctx[118].label}`;
			option_1.__value = /*group*/ ctx[118].id;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (216:12) {:else}
function create_else_block(ctx) {
	let t0;
	let t1;
	let if_block2_anchor;
	let if_block0 = /*selectedGroup*/ ctx[3] === '4' && create_if_block_15(ctx);
	let if_block1 = /*selectedGroup*/ ctx[3] === '5' && create_if_block_14(ctx);
	let if_block2 = /*selectedActivities*/ ctx[16].length > 1 && create_if_block_13(ctx);

	return {
		c() {
			if (if_block0) if_block0.c();
			t0 = space();
			if (if_block1) if_block1.c();
			t1 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t0, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t1, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);
		},
		p(ctx, dirty) {
			if (/*selectedGroup*/ ctx[3] === '4') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_15(ctx);
					if_block0.c();
					if_block0.m(t0.parentNode, t0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*selectedGroup*/ ctx[3] === '5') {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_14(ctx);
					if_block1.c();
					if_block1.m(t1.parentNode, t1);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*selectedActivities*/ ctx[16].length > 1) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_13(ctx);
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
				detach(t0);
				detach(t1);
				detach(if_block2_anchor);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			if (if_block2) if_block2.d(detaching);
		}
	};
}

// (155:12) {#if selectedGroup === '1' && !isRedAlert(inspection.temperature)}
function create_if_block_7(ctx) {
	let label0;
	let t1;
	let select0;
	let t2;
	let t3;
	let t4;
	let t5;
	let label1;
	let t7;
	let select1;
	let t8;
	let label2;
	let t10;
	let select2;
	let t11;
	let t12;
	let if_block4_anchor;
	let mounted;
	let dispose;
	let each_value_7 = ensure_array_like(agriculturalLandOptions);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_7.length; i += 1) {
		each_blocks_2[i] = create_each_block_7(get_each_context_7(ctx, each_value_7, i));
	}

	let if_block0 = /*agriculturalLand*/ ctx[7] === 'irrigated' && create_if_block_12(ctx);
	let if_block1 = /*agriculturalFrequencyChoices*/ ctx[26].length > 0 && create_if_block_11(ctx);
	let if_block2 = /*agriculturalSystemChoices*/ ctx[25].length > 1 && create_if_block_10(ctx);
	let each_value_3 = ensure_array_like(/*agriculturalCategoryChoices*/ ctx[24]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks_1[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	let each_value_2 = ensure_array_like(/*agriculturalCropChoices*/ ctx[23]);
	let each_blocks = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let if_block3 = /*agriculturalOperationChoices*/ ctx[22].length > 0 && create_if_block_9(ctx);
	let if_block4 = /*agriculturalLand*/ ctx[7] === 'irrigated' && /*waterAvailable*/ ctx[8] === 'no' && create_if_block_8();

	return {
		c() {
			label0 = element("label");
			label0.textContent = "Tipo de parcela";
			t1 = space();
			select0 = element("select");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t2 = space();
			if (if_block0) if_block0.c();
			t3 = space();
			if (if_block1) if_block1.c();
			t4 = space();
			if (if_block2) if_block2.c();
			t5 = space();
			label1 = element("label");
			label1.textContent = "Grupo de la tabla";
			t7 = space();
			select1 = element("select");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t8 = space();
			label2 = element("label");
			label2.textContent = "Tipo de cultivo";
			t10 = space();
			select2 = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t11 = space();
			if (if_block3) if_block3.c();
			t12 = space();
			if (if_block4) if_block4.c();
			if_block4_anchor = empty();
			attr(label0, "class", "form-label svelte-1gvbvt1");
			attr(label0, "for", "agricultural-land");
			attr(select0, "id", "agricultural-land");
			attr(select0, "class", "svelte-1gvbvt1");
			attr(label1, "class", "form-label svelte-1gvbvt1");
			attr(label1, "for", "agricultural-category");
			attr(select1, "id", "agricultural-category");
			attr(select1, "class", "svelte-1gvbvt1");
			attr(label2, "class", "form-label svelte-1gvbvt1");
			attr(label2, "for", "agricultural-crop");
			attr(select2, "id", "agricultural-crop");
			attr(select2, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, label0, anchor);
			insert(target, t1, anchor);
			insert(target, select0, anchor);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(select0, null);
				}
			}

			select_option(select0, /*agriculturalLand*/ ctx[7]);
			insert(target, t2, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t3, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t4, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, t5, anchor);
			insert(target, label1, anchor);
			insert(target, t7, anchor);
			insert(target, select1, anchor);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(select1, null);
				}
			}

			select_option(select1, /*agriculturalCategory*/ ctx[11]);
			insert(target, t8, anchor);
			insert(target, label2, anchor);
			insert(target, t10, anchor);
			insert(target, select2, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select2, null);
				}
			}

			select_option(select2, /*agriculturalCrop*/ ctx[12]);
			insert(target, t11, anchor);
			if (if_block3) if_block3.m(target, anchor);
			insert(target, t12, anchor);
			if (if_block4) if_block4.m(target, anchor);
			insert(target, if_block4_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(select0, "change", /*change_handler*/ ctx[56]),
					listen(select1, "change", /*change_handler_4*/ ctx[60]),
					listen(select2, "change", /*change_handler_5*/ ctx[61])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalLand*/ 128) {
				select_option(select0, /*agriculturalLand*/ ctx[7]);
			}

			if (/*agriculturalLand*/ ctx[7] === 'irrigated') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_12(ctx);
					if_block0.c();
					if_block0.m(t3.parentNode, t3);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*agriculturalFrequencyChoices*/ ctx[26].length > 0) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_11(ctx);
					if_block1.c();
					if_block1.m(t4.parentNode, t4);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*agriculturalSystemChoices*/ ctx[25].length > 1) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_10(ctx);
					if_block2.c();
					if_block2.m(t5.parentNode, t5);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*agriculturalCategoryChoices*/ 16777216) {
				each_value_3 = ensure_array_like(/*agriculturalCategoryChoices*/ ctx[24]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_3(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(select1, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_3.length;
			}

			if (dirty[0] & /*agriculturalCategory, agriculturalCategoryChoices*/ 16779264) {
				select_option(select1, /*agriculturalCategory*/ ctx[11]);
			}

			if (dirty[0] & /*agriculturalCropChoices*/ 8388608) {
				each_value_2 = ensure_array_like(/*agriculturalCropChoices*/ ctx[23]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_2(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select2, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_2.length;
			}

			if (dirty[0] & /*agriculturalCrop, agriculturalCropChoices*/ 8392704) {
				select_option(select2, /*agriculturalCrop*/ ctx[12]);
			}

			if (/*agriculturalOperationChoices*/ ctx[22].length > 0) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_9(ctx);
					if_block3.c();
					if_block3.m(t12.parentNode, t12);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (/*agriculturalLand*/ ctx[7] === 'irrigated' && /*waterAvailable*/ ctx[8] === 'no') {
				if (if_block4) ; else {
					if_block4 = create_if_block_8();
					if_block4.c();
					if_block4.m(if_block4_anchor.parentNode, if_block4_anchor);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label0);
				detach(t1);
				detach(select0);
				detach(t2);
				detach(t3);
				detach(t4);
				detach(t5);
				detach(label1);
				detach(t7);
				detach(select1);
				detach(t8);
				detach(label2);
				detach(t10);
				detach(select2);
				detach(t11);
				detach(t12);
				detach(if_block4_anchor);
			}

			destroy_each(each_blocks_2, detaching);
			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d(detaching);
			if (if_block2) if_block2.d(detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block3) if_block3.d(detaching);
			if (if_block4) if_block4.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (217:16) {#if selectedGroup === '4'}
function create_if_block_15(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_10 = ensure_array_like(group4SettingOptions);
	let each_blocks = [];

	for (let i = 0; i < each_value_10.length; i += 1) {
		each_blocks[i] = create_each_block_10(get_each_context_10(ctx, each_value_10, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Tipo de actuación";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "group4-setting");
			attr(select, "id", "group4-setting");
			attr(select, "class", "svelte-1gvbvt1");
			if (/*group4Setting*/ ctx[14] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[63].call(select));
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

			select_option(select, /*group4Setting*/ ctx[14], true);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*select_change_handler*/ ctx[63]),
					listen(select, "change", blurSelect)
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*group4Setting*/ 16384) {
				select_option(select, /*group4Setting*/ ctx[14]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (220:24) {#each group4SettingOptions as option}
function create_each_block_10(ctx) {
	let option_1;

	return {
		c() {
			option_1 = element("option");
			option_1.textContent = `${/*option*/ ctx[96].label}`;
			option_1.__value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (226:16) {#if selectedGroup === '5'}
function create_if_block_14(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_9 = ensure_array_like(group5TerrainOptions);
	let each_blocks = [];

	for (let i = 0; i < each_value_9.length; i += 1) {
		each_blocks[i] = create_each_block_9(get_each_context_9(ctx, each_value_9, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Tipo de terreno";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "group5-terrain");
			attr(select, "id", "group5-terrain");
			attr(select, "class", "svelte-1gvbvt1");
			if (/*group5Terrain*/ ctx[15] === void 0) add_render_callback(() => /*select_change_handler_1*/ ctx[64].call(select));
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

			select_option(select, /*group5Terrain*/ ctx[15], true);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*select_change_handler_1*/ ctx[64]),
					listen(select, "change", blurSelect)
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*group5Terrain*/ 32768) {
				select_option(select, /*group5Terrain*/ ctx[15]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (229:24) {#each group5TerrainOptions as option}
function create_each_block_9(ctx) {
	let option_1;

	return {
		c() {
			option_1 = element("option");
			option_1.textContent = `${/*option*/ ctx[96].label}`;
			option_1.__value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (235:16) {#if selectedActivities.length > 1}
function create_if_block_13(ctx) {
	let label;
	let t0;
	let t1;
	let previous_key = /*selectedGroup*/ ctx[3];
	let key_block_anchor;
	let key_block = create_key_block(ctx);

	return {
		c() {
			label = element("label");
			t0 = text(/*activityFieldLabel*/ ctx[28]);
			t1 = space();
			key_block.c();
			key_block_anchor = empty();
			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "work-activity");
		},
		m(target, anchor) {
			insert(target, label, anchor);
			append(label, t0);
			insert(target, t1, anchor);
			key_block.m(target, anchor);
			insert(target, key_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*activityFieldLabel*/ 268435456) set_data(t0, /*activityFieldLabel*/ ctx[28]);

			if (dirty[0] & /*selectedGroup*/ 8 && safe_not_equal(previous_key, previous_key = /*selectedGroup*/ ctx[3])) {
				key_block.d(1);
				key_block = create_key_block(ctx);
				key_block.c();
				key_block.m(key_block_anchor.parentNode, key_block_anchor);
			} else {
				key_block.p(ctx, dirty);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(key_block_anchor);
			}

			key_block.d(detaching);
		}
	};
}

// (239:28) {#each selectedActivities as activity}
function create_each_block_8(ctx) {
	let option_1;
	let t_value = /*activity*/ ctx[111].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*activity*/ ctx[111].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedActivities*/ 65536 && t_value !== (t_value = /*activity*/ ctx[111].label + "")) set_data(t, t_value);

			if (dirty[0] & /*selectedActivities*/ 65536 && option_1_value_value !== (option_1_value_value = /*activity*/ ctx[111].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (237:20) {#key selectedGroup}
function create_key_block(ctx) {
	let select;
	let mounted;
	let dispose;
	let each_value_8 = ensure_array_like(/*selectedActivities*/ ctx[16]);
	let each_blocks = [];

	for (let i = 0; i < each_value_8.length; i += 1) {
		each_blocks[i] = create_each_block_8(get_each_context_8(ctx, each_value_8, i));
	}

	return {
		c() {
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(select, "id", "work-activity");
			attr(select, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, select, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*selectedActivity*/ ctx[4]);

			if (!mounted) {
				dispose = listen(select, "change", /*changeWorkActivity*/ ctx[40]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedActivities*/ 65536) {
				each_value_8 = ensure_array_like(/*selectedActivities*/ ctx[16]);
				let i;

				for (i = 0; i < each_value_8.length; i += 1) {
					const child_ctx = get_each_context_8(ctx, each_value_8, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_8(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_8.length;
			}

			if (dirty[0] & /*selectedActivity, selectedActivities*/ 65552) {
				select_option(select, /*selectedActivity*/ ctx[4]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (158:20) {#each agriculturalLandOptions as option}
function create_each_block_7(ctx) {
	let option_1;

	return {
		c() {
			option_1 = element("option");
			option_1.textContent = `${/*option*/ ctx[96].label}`;
			option_1.__value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (163:16) {#if agriculturalLand === 'irrigated'}
function create_if_block_12(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_6 = ensure_array_like(waterAvailabilityOptions);
	let each_blocks = [];

	for (let i = 0; i < each_value_6.length; i += 1) {
		each_blocks[i] = create_each_block_6(get_each_context_6(ctx, each_value_6, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Disponibilidad de agua";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "water-available");
			attr(select, "id", "water-available");
			attr(select, "class", "svelte-1gvbvt1");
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

			select_option(select, /*waterAvailable*/ ctx[8]);

			if (!mounted) {
				dispose = listen(select, "change", /*change_handler_1*/ ctx[57]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*waterAvailable*/ 256) {
				select_option(select, /*waterAvailable*/ ctx[8]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (166:24) {#each waterAvailabilityOptions as option}
function create_each_block_6(ctx) {
	let option_1;

	return {
		c() {
			option_1 = element("option");
			option_1.textContent = `${/*option*/ ctx[96].label}`;
			option_1.__value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (172:16) {#if agriculturalFrequencyChoices.length > 0}
function create_if_block_11(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_5 = ensure_array_like(/*agriculturalFrequencyChoices*/ ctx[26]);
	let each_blocks = [];

	for (let i = 0; i < each_value_5.length; i += 1) {
		each_blocks[i] = create_each_block_5(get_each_context_5(ctx, each_value_5, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Periodicidad del riego";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "irrigation-frequency");
			attr(select, "id", "irrigation-frequency");
			attr(select, "class", "svelte-1gvbvt1");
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

			select_option(select, /*irrigationFrequency*/ ctx[9]);

			if (!mounted) {
				dispose = listen(select, "change", /*change_handler_2*/ ctx[58]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalFrequencyChoices*/ 67108864) {
				each_value_5 = ensure_array_like(/*agriculturalFrequencyChoices*/ ctx[26]);
				let i;

				for (i = 0; i < each_value_5.length; i += 1) {
					const child_ctx = get_each_context_5(ctx, each_value_5, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_5(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_5.length;
			}

			if (dirty[0] & /*irrigationFrequency, agriculturalFrequencyChoices*/ 67109376) {
				select_option(select, /*irrigationFrequency*/ ctx[9]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (175:24) {#each agriculturalFrequencyChoices as option}
function create_each_block_5(ctx) {
	let option_1;
	let t_value = /*option*/ ctx[96].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalFrequencyChoices*/ 67108864 && t_value !== (t_value = /*option*/ ctx[96].label + "")) set_data(t, t_value);

			if (dirty[0] & /*agriculturalFrequencyChoices*/ 67108864 && option_1_value_value !== (option_1_value_value = /*option*/ ctx[96].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (181:16) {#if agriculturalSystemChoices.length > 1}
function create_if_block_10(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_4 = ensure_array_like(/*agriculturalSystemChoices*/ ctx[25]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Sistema de riego";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "irrigation-system");
			attr(select, "id", "irrigation-system");
			attr(select, "class", "svelte-1gvbvt1");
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

			select_option(select, /*irrigationSystem*/ ctx[10]);

			if (!mounted) {
				dispose = listen(select, "change", /*change_handler_3*/ ctx[59]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalSystemChoices*/ 33554432) {
				each_value_4 = ensure_array_like(/*agriculturalSystemChoices*/ ctx[25]);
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

			if (dirty[0] & /*irrigationSystem, agriculturalSystemChoices*/ 33555456) {
				select_option(select, /*irrigationSystem*/ ctx[10]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (184:24) {#each agriculturalSystemChoices as option}
function create_each_block_4(ctx) {
	let option_1;
	let t_value = /*option*/ ctx[96].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalSystemChoices*/ 33554432 && t_value !== (t_value = /*option*/ ctx[96].label + "")) set_data(t, t_value);

			if (dirty[0] & /*agriculturalSystemChoices*/ 33554432 && option_1_value_value !== (option_1_value_value = /*option*/ ctx[96].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (192:20) {#each agriculturalCategoryChoices as option}
function create_each_block_3(ctx) {
	let option_1;
	let t_value = /*option*/ ctx[96].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalCategoryChoices*/ 16777216 && t_value !== (t_value = /*option*/ ctx[96].label + "")) set_data(t, t_value);

			if (dirty[0] & /*agriculturalCategoryChoices*/ 16777216 && option_1_value_value !== (option_1_value_value = /*option*/ ctx[96].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (199:20) {#each agriculturalCropChoices as option}
function create_each_block_2(ctx) {
	let option_1;
	let t_value = /*option*/ ctx[96].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalCropChoices*/ 8388608 && t_value !== (t_value = /*option*/ ctx[96].label + "")) set_data(t, t_value);

			if (dirty[0] & /*agriculturalCropChoices*/ 8388608 && option_1_value_value !== (option_1_value_value = /*option*/ ctx[96].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (204:16) {#if agriculturalOperationChoices.length > 0}
function create_if_block_9(ctx) {
	let label;
	let t1;
	let select;
	let mounted;
	let dispose;
	let each_value_1 = ensure_array_like(/*agriculturalOperationChoices*/ ctx[22]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			label = element("label");
			label.textContent = "Tipo de labor";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "agricultural-operation");
			attr(select, "id", "agricultural-operation");
			attr(select, "class", "svelte-1gvbvt1");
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

			select_option(select, /*agriculturalOperation*/ ctx[13]);

			if (!mounted) {
				dispose = listen(select, "change", /*change_handler_6*/ ctx[62]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalOperationChoices*/ 4194304) {
				each_value_1 = ensure_array_like(/*agriculturalOperationChoices*/ ctx[22]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(select, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_1.length;
			}

			if (dirty[0] & /*agriculturalOperation, agriculturalOperationChoices*/ 4202496) {
				select_option(select, /*agriculturalOperation*/ ctx[13]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			destroy_each(each_blocks, detaching);
			mounted = false;
			dispose();
		}
	};
}

// (207:24) {#each agriculturalOperationChoices as option}
function create_each_block_1(ctx) {
	let option_1;
	let t_value = /*option*/ ctx[96].label + "";
	let t;
	let option_1_value_value;

	return {
		c() {
			option_1 = element("option");
			t = text(t_value);
			option_1.__value = option_1_value_value = /*option*/ ctx[96].value;
			set_input_value(option_1, option_1.__value);
		},
		m(target, anchor) {
			insert(target, option_1, anchor);
			append(option_1, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*agriculturalOperationChoices*/ 4194304 && t_value !== (t_value = /*option*/ ctx[96].label + "")) set_data(t, t_value);

			if (dirty[0] & /*agriculturalOperationChoices*/ 4194304 && option_1_value_value !== (option_1_value_value = /*option*/ ctx[96].value)) {
				option_1.__value = option_1_value_value;
				set_input_value(option_1, option_1.__value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(option_1);
			}
		}
	};
}

// (213:16) {#if agriculturalLand === 'irrigated' && waterAvailable === 'no'}
function create_if_block_8(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Sin disponibilidad de agua se muestran únicamente las opciones de secano.";
			attr(p, "class", "activity-context svelte-1gvbvt1");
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

// (247:12) {#if selectedActivityContext}
function create_if_block_6(ctx) {
	let p;
	let t;

	return {
		c() {
			p = element("p");
			t = text(/*selectedActivityContext*/ ctx[27]);
			attr(p, "class", "activity-context svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedActivityContext*/ 134217728) set_data(t, /*selectedActivityContext*/ ctx[27]);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (251:12) {#if selectedGroup === '1' && isRedAlert(inspection.temperature)}
function create_if_block_5(ctx) {
	let label;
	let input;
	let t;
	let mounted;
	let dispose;

	return {
		c() {
			label = element("label");
			input = element("input");
			t = text("\n                    Se trata de arroz que está actualmente bajo el agua");
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-1gvbvt1");
			attr(label, "class", "check-label svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, label, anchor);
			append(label, input);
			input.checked = /*riceUnderWater*/ ctx[6];
			append(label, t);

			if (!mounted) {
				dispose = listen(input, "change", /*input_change_handler*/ ctx[65]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*riceUnderWater*/ 64) {
				input.checked = /*riceUnderWater*/ ctx[6];
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
			}

			mounted = false;
			dispose();
		}
	};
}

// (258:12) {#if selectedGroup === '3' && ['closure', 'infrastructure'].includes(selectedActivity)}
function create_if_block_4(ctx) {
	let label;
	let t1;
	let select;
	let option0;
	let option1;
	let option2;
	let mounted;
	let dispose;

	return {
		c() {
			label = element("label");
			label.textContent = "Vegetación predominante";
			t1 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = "Haya, robles atlánticos, alisos, fresnos, abedules, abetal o mezclas húmedas";
			option1 = element("option");
			option1.textContent = "Radiata, taeda, marítimo, laricio de Córcega, ciprés, alerce, pícea, Douglas, cedro…";
			option2 = element("option");
			option2.textContent = "No arbolado";
			attr(label, "class", "form-label svelte-1gvbvt1");
			attr(label, "for", "work-vegetation");
			option0.__value = "humid";
			set_input_value(option0, option0.__value);
			option1.__value = "conifer";
			set_input_value(option1, option1.__value);
			option2.__value = "non-wooded";
			set_input_value(option2, option2.__value);
			attr(select, "id", "work-vegetation");
			attr(select, "class", "svelte-1gvbvt1");
			if (/*selectedVegetation*/ ctx[5] === void 0) add_render_callback(() => /*select_change_handler_2*/ ctx[66].call(select));
		},
		m(target, anchor) {
			insert(target, label, anchor);
			insert(target, t1, anchor);
			insert(target, select, anchor);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			select_option(select, /*selectedVegetation*/ ctx[5], true);

			if (!mounted) {
				dispose = listen(select, "change", /*select_change_handler_2*/ ctx[66]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedVegetation*/ 32) {
				select_option(select, /*selectedVegetation*/ ctx[5]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(label);
				detach(t1);
				detach(select);
			}

			mounted = false;
			dispose();
		}
	};
}

// (267:12) {#if workResult}
function create_if_block_1(ctx) {
	let article;
	let p;
	let t1;
	let h4;
	let t2_value = resultIcon(/*workResult*/ ctx[21].kind) + "";
	let t2;
	let t3;
	let t4_value = /*workResult*/ ctx[21].title + "";
	let t4;
	let t5;
	let t6;
	let t7;
	let small;
	let t8;
	let t9_value = /*workResult*/ ctx[21].pages + "";
	let t9;
	let t10;
	let article_class_value;
	let t11;
	let button;

	let t12_value = (/*copyStatus*/ ctx[20] === 'copied'
	? '✓ Resumen copiado'
	: /*copyStatus*/ ctx[20] === 'error'
		? 'No se ha podido copiar'
		: '📋 Copiar resumen para compartir') + "";

	let t12;
	let mounted;
	let dispose;
	let if_block0 = /*workResult*/ ctx[21].conditions.length > 0 && create_if_block_3(ctx);
	let if_block1 = /*workResult*/ ctx[21].note && create_if_block_2(ctx);

	return {
		c() {
			article = element("article");
			p = element("p");
			p.textContent = "Interpretación orientativa del Anexo 4 de 2026";
			t1 = space();
			h4 = element("h4");
			t2 = text(t2_value);
			t3 = space();
			t4 = text(t4_value);
			t5 = space();
			if (if_block0) if_block0.c();
			t6 = space();
			if (if_block1) if_block1.c();
			t7 = space();
			small = element("small");
			t8 = text("Referencia: Anexo 4 de 2026 · ");
			t9 = text(t9_value);
			t10 = text(".");
			t11 = space();
			button = element("button");
			t12 = text(t12_value);
			attr(p, "class", "result-context svelte-1gvbvt1");
			attr(h4, "class", "svelte-1gvbvt1");
			attr(small, "class", "svelte-1gvbvt1");
			attr(article, "class", article_class_value = "" + (null_to_empty(`authorization-result authorization-result--${/*workResult*/ ctx[21].kind}`) + " svelte-1gvbvt1"));
			attr(button, "class", "copy-summary-button svelte-1gvbvt1");
			attr(button, "type", "button");
			toggle_class(button, "copy-summary-button--success", /*copyStatus*/ ctx[20] === 'copied');
		},
		m(target, anchor) {
			insert(target, article, anchor);
			append(article, p);
			append(article, t1);
			append(article, h4);
			append(h4, t2);
			append(h4, t3);
			append(h4, t4);
			append(article, t5);
			if (if_block0) if_block0.m(article, null);
			append(article, t6);
			if (if_block1) if_block1.m(article, null);
			append(article, t7);
			append(article, small);
			append(small, t8);
			append(small, t9);
			append(small, t10);
			insert(target, t11, anchor);
			insert(target, button, anchor);
			append(button, t12);

			if (!mounted) {
				dispose = listen(button, "click", /*copyWorkSummary*/ ctx[42]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*workResult*/ 2097152 && t2_value !== (t2_value = resultIcon(/*workResult*/ ctx[21].kind) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*workResult*/ 2097152 && t4_value !== (t4_value = /*workResult*/ ctx[21].title + "")) set_data(t4, t4_value);

			if (/*workResult*/ ctx[21].conditions.length > 0) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_3(ctx);
					if_block0.c();
					if_block0.m(article, t6);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*workResult*/ ctx[21].note) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_2(ctx);
					if_block1.c();
					if_block1.m(article, t7);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*workResult*/ 2097152 && t9_value !== (t9_value = /*workResult*/ ctx[21].pages + "")) set_data(t9, t9_value);

			if (dirty[0] & /*workResult*/ 2097152 && article_class_value !== (article_class_value = "" + (null_to_empty(`authorization-result authorization-result--${/*workResult*/ ctx[21].kind}`) + " svelte-1gvbvt1"))) {
				attr(article, "class", article_class_value);
			}

			if (dirty[0] & /*copyStatus*/ 1048576 && t12_value !== (t12_value = (/*copyStatus*/ ctx[20] === 'copied'
			? '✓ Resumen copiado'
			: /*copyStatus*/ ctx[20] === 'error'
				? 'No se ha podido copiar'
				: '📋 Copiar resumen para compartir') + "")) set_data(t12, t12_value);

			if (dirty[0] & /*copyStatus*/ 1048576) {
				toggle_class(button, "copy-summary-button--success", /*copyStatus*/ ctx[20] === 'copied');
			}
		},
		d(detaching) {
			if (detaching) {
				detach(article);
				detach(t11);
				detach(button);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			dispose();
		}
	};
}

// (271:20) {#if workResult.conditions.length > 0}
function create_if_block_3(ctx) {
	let ul;
	let each_value = ensure_array_like(/*workResult*/ ctx[21].conditions);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	return {
		c() {
			ul = element("ul");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(ul, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, ul, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(ul, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*workResult*/ 2097152) {
				each_value = ensure_array_like(/*workResult*/ ctx[21].conditions);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(ul, null);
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
				detach(ul);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (273:28) {#each workResult.conditions as condition}
function create_each_block(ctx) {
	let li;
	let t_value = /*condition*/ ctx[93] + "";
	let t;

	return {
		c() {
			li = element("li");
			t = text(t_value);
			attr(li, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, li, anchor);
			append(li, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*workResult*/ 2097152 && t_value !== (t_value = /*condition*/ ctx[93] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(li);
			}
		}
	};
}

// (278:20) {#if workResult.note}
function create_if_block_2(ctx) {
	let p;
	let t_value = /*workResult*/ ctx[21].note + "";
	let t;

	return {
		c() {
			p = element("p");
			t = text(t_value);
			attr(p, "class", "svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*workResult*/ 2097152 && t_value !== (t_value = /*workResult*/ ctx[21].note + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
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
	let p0;
	let t5;
	let fieldset0;
	let legend0;
	let t7;
	let div2;
	let t8;
	let fieldset1;
	let legend1;
	let t10;
	let div3;
	let t11;
	let div4;
	let div4_aria_label_value;
	let t12;
	let label;
	let span0;
	let t14;
	let strong0;
	let t15_value = Math.round(/*opacity*/ ctx[18] * 100) + "";
	let t15;
	let t16;
	let t17;
	let input;
	let input_value_value;
	let t18;
	let t19;
	let p1;
	let t22;
	let t23;
	let button;
	let t25;
	let p2;
	let t26;
	let strong1;
	let t27;
	let t28;
	let p3;
	let t29;
	let a0;
	let t31;
	let a1;
	let t32;
	let t33;
	let t34;
	let p4;
	let t35;
	let a2;
	let t37;
	let t38;
	let t39;
	let mounted;
	let dispose;
	let each_value_15 = ensure_array_like(/*products*/ ctx[33]);
	let each_blocks_2 = [];

	for (let i = 0; i < each_value_15.length; i += 1) {
		each_blocks_2[i] = create_each_block_15(get_each_context_15(ctx, each_value_15, i));
	}

	let each_value_14 = ensure_array_like(/*days*/ ctx[34]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_14.length; i += 1) {
		each_blocks_1[i] = create_each_block_14(get_each_context_14(ctx, each_value_14, i));
	}

	let each_value_13 = ensure_array_like(/*currentLegend*/ ctx[30]);
	let each_blocks = [];

	for (let i = 0; i < each_value_13.length; i += 1) {
		each_blocks[i] = create_each_block_13(get_each_context_13(ctx, each_value_13, i));
	}

	let if_block0 = /*error*/ ctx[19] && create_if_block_17(ctx);
	let if_block1 = /*inspection*/ ctx[2] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[31]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[31]}`;
			t3 = space();
			p0 = element("p");
			p0.textContent = "Plugin no oficial con mapas de riesgo de incendio y avisos por temperaturas máximas del\n        Gobierno de Navarra. Ofrece orientación para trabajos en suelo no urbanizable según el\n        Anexo 4 del Plan 2026.";
			t5 = space();
			fieldset0 = element("fieldset");
			legend0 = element("legend");
			legend0.textContent = "Tipo de mapa";
			t7 = space();
			div2 = element("div");

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				each_blocks_2[i].c();
			}

			t8 = space();
			fieldset1 = element("fieldset");
			legend1 = element("legend");
			legend1.textContent = "Día";
			t10 = space();
			div3 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t11 = space();
			div4 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t12 = space();
			label = element("label");
			span0 = element("span");
			span0.textContent = "Opacidad de la capa";
			t14 = space();
			strong0 = element("strong");
			t15 = text(t15_value);
			t16 = text(" %");
			t17 = space();
			input = element("input");
			t18 = space();
			if (if_block0) if_block0.c();
			t19 = space();
			p1 = element("p");

			p1.innerHTML = `<span aria-hidden="true" class="svelte-1gvbvt1">👆</span>
        Pulsa un municipio en el mapa para consultar las restricciones.`;

			t22 = space();
			if (if_block1) if_block1.c();
			t23 = space();
			button = element("button");
			button.textContent = "Centrar el mapa en Navarra";
			t25 = space();
			p2 = element("p");
			t26 = text("Mostrando: ");
			strong1 = element("strong");
			t27 = text(/*selectedLabel*/ ctx[29]);
			t28 = space();
			p3 = element("p");
			t29 = text("Fuente de los datos:\n        ");
			a0 = element("a");
			a0.textContent = "SITNA – Gobierno de Navarra";
			t31 = text(".\n        Fecha: la indicada en cada consulta WMS.\n        ");
			a1 = element("a");
			t32 = text("Reutilización CC BY 4.0");
			t33 = text(".");
			t34 = space();
			p4 = element("p");
			t35 = text("Plugin desarrollado por\n        ");
			a2 = element("a");
			a2.innerHTML = `<strong>LurGeroa Basogintza</strong>`;
			t37 = text(".\n        Versión ");
			t38 = text(/*version*/ ctx[32]);
			t39 = text(".");
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(p0, "class", "intro svelte-1gvbvt1");
			attr(legend0, "class", "svelte-1gvbvt1");
			attr(div2, "class", "product-selector svelte-1gvbvt1");
			attr(div2, "role", "group");
			attr(div2, "aria-label", "Tipo de mapa");
			attr(fieldset0, "class", "svelte-1gvbvt1");
			attr(legend1, "class", "svelte-1gvbvt1");
			attr(div3, "class", "day-selector svelte-1gvbvt1");
			attr(div3, "role", "group");
			attr(div3, "aria-label", "Día del mapa");
			attr(fieldset1, "class", "svelte-1gvbvt1");
			attr(div4, "class", "navarra-alert-legend svelte-1gvbvt1");
			attr(div4, "aria-label", div4_aria_label_value = `Leyenda de ${/*currentProduct*/ ctx[17].label}`);
			attr(label, "class", "opacity-control svelte-1gvbvt1");
			attr(label, "for", "navarra-layer-opacity");
			attr(input, "id", "navarra-layer-opacity");
			attr(input, "type", "range");
			attr(input, "min", "20");
			attr(input, "max", "100");
			attr(input, "step", "5");
			input.value = input_value_value = /*opacity*/ ctx[18] * 100;
			attr(input, "class", "svelte-1gvbvt1");
			attr(p1, "class", "click-hint svelte-1gvbvt1");
			attr(button, "class", "zoom-button svelte-1gvbvt1");
			attr(button, "type", "button");
			attr(p2, "class", "message svelte-1gvbvt1");
			attr(a0, "href", "https://www.navarra.es/es/prevencion-de-incendios-forestales");
			attr(a0, "target", "_blank");
			attr(a0, "rel", "noreferrer");
			attr(a0, "class", "svelte-1gvbvt1");
			attr(a1, "href", DATA_TERMS_URL);
			attr(a1, "target", "_blank");
			attr(a1, "rel", "noreferrer");
			attr(a1, "class", "svelte-1gvbvt1");
			attr(p3, "class", "source svelte-1gvbvt1");
			attr(a2, "href", "https://www.lurgeroa.com/");
			attr(a2, "target", "_blank");
			attr(a2, "rel", "noreferrer");
			attr(a2, "class", "svelte-1gvbvt1");
			attr(p4, "class", "credits svelte-1gvbvt1");
			attr(section, "class", "plugin__content navarra-fire-plugin svelte-1gvbvt1");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, p0);
			append(section, t5);
			append(section, fieldset0);
			append(fieldset0, legend0);
			append(fieldset0, t7);
			append(fieldset0, div2);

			for (let i = 0; i < each_blocks_2.length; i += 1) {
				if (each_blocks_2[i]) {
					each_blocks_2[i].m(div2, null);
				}
			}

			append(section, t8);
			append(section, fieldset1);
			append(fieldset1, legend1);
			append(fieldset1, t10);
			append(fieldset1, div3);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div3, null);
				}
			}

			append(section, t11);
			append(section, div4);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div4, null);
				}
			}

			append(section, t12);
			append(section, label);
			append(label, span0);
			append(label, t14);
			append(label, strong0);
			append(strong0, t15);
			append(strong0, t16);
			append(section, t17);
			append(section, input);
			append(section, t18);
			if (if_block0) if_block0.m(section, null);
			append(section, t19);
			append(section, p1);
			append(section, t22);
			if (if_block1) if_block1.m(section, null);
			append(section, t23);
			append(section, button);
			append(section, t25);
			append(section, p2);
			append(p2, t26);
			append(p2, strong1);
			append(strong1, t27);
			append(section, t28);
			append(section, p3);
			append(p3, t29);
			append(p3, a0);
			append(p3, t31);
			append(p3, a1);
			append(a1, t32);
			append(p3, t33);
			append(section, t34);
			append(section, p4);
			append(p4, t35);
			append(p4, a2);
			append(p4, t37);
			append(p4, t38);
			append(p4, t39);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler_1*/ ctx[53]),
					listen(input, "input", /*changeOpacity*/ ctx[43]),
					listen(button, "click", /*zoomToNavarra*/ ctx[44])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*selectedProduct*/ 1 | dirty[1] & /*products, selectProduct*/ 36) {
				each_value_15 = ensure_array_like(/*products*/ ctx[33]);
				let i;

				for (i = 0; i < each_value_15.length; i += 1) {
					const child_ctx = get_each_context_15(ctx, each_value_15, i);

					if (each_blocks_2[i]) {
						each_blocks_2[i].p(child_ctx, dirty);
					} else {
						each_blocks_2[i] = create_each_block_15(child_ctx);
						each_blocks_2[i].c();
						each_blocks_2[i].m(div2, null);
					}
				}

				for (; i < each_blocks_2.length; i += 1) {
					each_blocks_2[i].d(1);
				}

				each_blocks_2.length = each_value_15.length;
			}

			if (dirty[0] & /*selectedDay*/ 2 | dirty[1] & /*days, selectDay*/ 72) {
				each_value_14 = ensure_array_like(/*days*/ ctx[34]);
				let i;

				for (i = 0; i < each_value_14.length; i += 1) {
					const child_ctx = get_each_context_14(ctx, each_value_14, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_14(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div3, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_14.length;
			}

			if (dirty[0] & /*currentLegend*/ 1073741824) {
				each_value_13 = ensure_array_like(/*currentLegend*/ ctx[30]);
				let i;

				for (i = 0; i < each_value_13.length; i += 1) {
					const child_ctx = get_each_context_13(ctx, each_value_13, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_13(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div4, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_13.length;
			}

			if (dirty[0] & /*currentProduct*/ 131072 && div4_aria_label_value !== (div4_aria_label_value = `Leyenda de ${/*currentProduct*/ ctx[17].label}`)) {
				attr(div4, "aria-label", div4_aria_label_value);
			}

			if (dirty[0] & /*opacity*/ 262144 && t15_value !== (t15_value = Math.round(/*opacity*/ ctx[18] * 100) + "")) set_data(t15, t15_value);

			if (dirty[0] & /*opacity*/ 262144 && input_value_value !== (input_value_value = /*opacity*/ ctx[18] * 100)) {
				input.value = input_value_value;
			}

			if (/*error*/ ctx[19]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_17(ctx);
					if_block0.c();
					if_block0.m(section, t19);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*inspection*/ ctx[2]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block(ctx);
					if_block1.c();
					if_block1.m(section, t23);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*selectedLabel*/ 536870912) set_data(t27, /*selectedLabel*/ ctx[29]);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
			}

			destroy_each(each_blocks_2, detaching);
			destroy_each(each_blocks_1, detaching);
			destroy_each(each_blocks, detaching);
			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

const WMS_BASE = 'https://inspire.navarra.es/services/riesgoIncendios/wms';
const ANNEX_2026_URL = 'https://gobiernoabierto.navarra.es/sites/default/files/assets/files/planes-programas/05.03%20Anexo%204.%20Autorizaciones_2026_II.pdf';
const PLAN_2026_URL = 'https://gobiernoabierto.navarra.es/es/gobernanza/planes-y-programas-accion-gobierno/plan-anual-de-prevencion-incendios-forestales-2026';
const DATA_TERMS_URL = 'https://geoportal.navarra.es/es/aviso-legal';

function blurSelect(event) {
	event.currentTarget.blur();
}

function isExtremeRisk(value) {
	return normalizeText(value) === 'extremo';
}

function isRedAlert(value) {
	return normalizeText(value) === 'rojo';
}

function resultIcon(kind) {
	return ({
		allowed: '✅',
		limited: '🟠',
		prohibited: '⛔',
		'not-active': 'ℹ️',
		review: '⚠️'
	})[kind];
}

function alertLevelIcon(value) {
	return ({
		'sin aviso': '🟢',
		'muy bajo': '🔵',
		bajo: '🔵',
		moderado: '🟢',
		alto: '🟡',
		'muy alto': '🟠',
		extremo: '🔴',
		amarillo: '🟡',
		naranja: '🟠',
		rojo: '🔴'
	})[normalizeText(value)] ?? '⚪';
}

function optionLabel(options, value) {
	return options.find(option => option.value === value)?.label ?? value;
}

function fallbackCopyText(text) {
	const textarea = document.createElement('textarea');
	textarea.value = text;
	textarea.setAttribute('readonly', '');
	textarea.style.position = 'fixed';
	textarea.style.opacity = '0';
	document.body.appendChild(textarea);
	textarea.focus();
	textarea.select();
	textarea.setSelectionRange(0, textarea.value.length);
	const copied = document.execCommand('copy');
	textarea.remove();
	return copied;
}

function formatDate(dayOffset) {
	const date = new Date();
	date.setHours(12, 0, 0, 0);
	date.setDate(date.getDate() + dayOffset);
	return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }).format(date);
}

function combinedFeatureInfoHtml(data) {
	return `
            <div class="navarra-feature-popup">
                <h3>${escapeHtml(data.municipality)}</h3>
                <article class="navarra-feature-card">
                    <dl>
                        <div><dt>Riesgo</dt><dd><span class="navarra-alert-badge" style="background:${alertColor(data.risk)}">${escapeHtml(data.risk)}</span></dd></div>
                        <div><dt>Meteoalerta</dt><dd><span class="navarra-alert-badge" style="background:${alertColor(data.temperature)}">${escapeHtml(data.temperature)}</span></dd></div>
                        <div><dt>Fecha</dt><dd>${escapeHtml(data.riskDate || data.temperatureDate)}</dd></div>
                        <div><dt>Zona</dt><dd>${escapeHtml(data.zone)}</dd></div>
                    </dl>
                </article>
                <p class="navarra-popup-hint">Completa la consulta de trabajos en el panel del plugin.</p>
            </div>`;
}

function propertyText(properties, key) {
	const value = properties?.[key];

	return value === null || value === undefined || value === ''
	? '—'
	: String(value);
}

function normalizeText(value) {
	return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es-ES').trim();
}

function alertColor(alert) {
	const colors = {
		'sin aviso': '#00b927',
		'muy bajo': '#25b6d2',
		bajo: '#55c6d0',
		moderado: '#45c95a',
		alto: '#dce72b',
		'muy alto': '#ff870b',
		amarillo: '#e2c900',
		naranja: '#ff870b',
		rojo: '#ed1c24',
		extremo: '#ed1c24'
	};

	return colors[alert.toLocaleLowerCase('es-ES')] ?? '#777';
}

function escapeHtml(value) {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

function instance($$self, $$props, $$invalidate) {
	let currentProduct;
	let currentLegend;
	let selectedLabel;
	let selectedActivities;
	let validSelectedActivity;
	let activityFieldLabel;
	let selectedActivityContext;
	let advisorSelection;
	let agriculturalFrequencyChoices;
	let agriculturalSystemChoices;
	let agriculturalCategoryChoices;
	let agriculturalCropChoices;
	let agriculturalOperationChoices;
	let workResult;
	const { title, version } = config;
	const NAVARRA_BOUNDS = [[41.89, -2.52], [43.33, -0.69]];

	const products = [
		{
			id: 'risk',
			label: 'Riesgo de incendio',
			shortLabel: 'Riesgo de incendio',
			icon: '🔥',
			layerPrefix: 'vw_riesgomunicipiod'
		},
		{
			id: 'temperature',
			label: 'Temperaturas máximas',
			shortLabel: 'Temperaturas máximas',
			icon: '🌡️',
			layerPrefix: 'vw_riesgometeoalertad'
		}
	];

	const days = [
		{ offset: 0, label: 'Hoy' },
		{ offset: 1, label: 'Mañana' },
		{ offset: 2, label: 'Pasado mañana' }
	];

	const riskLegend = [
		{ label: 'Muy bajo', color: '#25b6d2' },
		{ label: 'Bajo', color: '#55c6d0' },
		{ label: 'Moderado', color: '#45c95a' },
		{ label: 'Alto', color: '#e9f334' },
		{ label: 'Muy alto', color: '#ff870b' },
		{ label: 'Extremo', color: '#ed1c24' },
		{
			label: 'Error / sin datos',
			color: '#999',
			wide: true
		}
	];

	const temperatureLegend = [
		{ label: 'Sin aviso', color: '#00ef22' },
		{ label: 'Amarillo', color: '#ffe52e' },
		{ label: 'Naranja', color: '#ff870b' },
		{ label: 'Rojo', color: '#ed1c24' },
		{
			label: 'Error / sin datos',
			color: '#999',
			wide: true
		}
	];

	const VEHICLE_EXCEPTIONS = [
		'Vehículos oficiales de cualquiera de las Administraciones públicas.',
		'Vehículos destinados a prestaciones contractuales efectuadas a las Administraciones públicas que requieran circular por estas vías.',
		'Vehículos de Mancomunidades de Aguas y Residuos.',
		'Vehículos utilizados en labores de construcción o mantenimiento de obra civil e infraestructuras legalmente autorizadas.',
		'Vehículos que circulen por la necesidad de acceso a su propiedad.',
		'Vehículos empleados en el ejercicio reglamentario de la actividad cinegética y piscícola.',
		'Vehículos de socios o miembros de cotos de hongos durante la temporada, con acreditación expedida por el titular del coto.',
		'Vehículos utilizados en el ejercicio reglamentario de actividades comerciales en el ámbito turístico.',
		'Vehículos de apoyo a espectáculos públicos y actividades recreativas autorizadas, incluidas las acampadas organizadas y autorizadas.',
		'Vehículos de personas usuarias de zonas oficiales de baño, hasta los aparcamientos habilitados.',
		'Vehículos de personas usuarias de zonas habilitadas de aparcamiento.',
		'Vehículos utilizados en labores agrícolas, ganaderas, forestales, de minería o canteras, y de obra civil e infraestructuras.'
	];

	let selectedProduct = 'risk';
	let selectedDay = 0;
	let opacity = 0.65;
	let layer = null;
	let pendingLayer = null;
	let popup = null;
	let featureRequest = null;
	let error = '';
	let copyStatus = 'idle';
	let copyStatusTimer = null;
	let destroyed = false;
	let layerGeneration = 0;
	let layerChangeTimer = null;
	let inspection = null;
	let selectedGroup = '3';
	let selectedActivity = groupActivities[selectedGroup][0].value;
	let selectedVegetation = 'humid';
	let riceUnderWater = false;
	let agriculturalLand = 'irrigated';
	let waterAvailable = 'yes';
	let irrigationFrequency = 'eventual';
	let irrigationSystem = 'indifferent';
	let agriculturalCategory = 'irrigated-eventual-main';
	let agriculturalCrop = 'irrigated-eventual-cereals';
	let agriculturalOperation = 'harvest';
	let group4Setting = group4SettingOptions[0].value;
	let group5Terrain = group5TerrainOptions[0].value;

	function currentWorkSelection() {
		return {
			group: selectedGroup,
			activity: selectedActivity,
			vegetation: selectedVegetation,
			riceUnderWater,
			agriculturalLand,
			waterAvailable,
			irrigationFrequency,
			irrigationSystem,
			agriculturalCategory,
			agriculturalCrop,
			agriculturalOperation,
			group4Setting,
			group5Terrain
		};
	}

	function applyNormalizedAgriculturalSelection() {
		const normalized = normalizeAgriculturalSelection(currentWorkSelection());
		$$invalidate(8, waterAvailable = normalized.waterAvailable);
		$$invalidate(9, irrigationFrequency = normalized.irrigationFrequency);
		$$invalidate(10, irrigationSystem = normalized.irrigationSystem);
		$$invalidate(11, agriculturalCategory = normalized.agriculturalCategory);
		$$invalidate(12, agriculturalCrop = normalized.agriculturalCrop);
		$$invalidate(13, agriculturalOperation = normalized.agriculturalOperation);
	}

	function activeLayerName(productId = selectedProduct, dayOffset = selectedDay) {
		const product = products.find(item => item.id === productId) ?? products[0];
		return `${product.layerPrefix}${dayOffset}`;
	}

	function layerUrl(productId = selectedProduct, dayOffset = selectedDay) {
		const query = [
			'service=WMS',
			'request=GetMap',
			'version=1.1.1',
			`layers=${activeLayerName(productId, dayOffset)}`,
			'styles=',
			'format=image/png',
			'transparent=true',
			'srs=EPSG:3857',
			'bbox={bbox-epsg-3857}',
			'width=256',
			'height=256'
		].join('&');

		return `${WMS_BASE}?${query}`;
	}

	function clearLayerTimers() {
		if (layerChangeTimer !== null) {
			window.clearTimeout(layerChangeTimer);
			layerChangeTimer = null;
		}
	}

	function addLayer(
		generation = layerGeneration,
	productId = selectedProduct,
	dayOffset = selectedDay
	) {
		if (destroyed || generation !== layerGeneration || pendingLayer) {
			return;
		}

		let tileFailed = false;
		let activated = false;

		const newLayer = new L.TileLayer(layerUrl(productId, dayOffset),
		{
				opacity,
				minZoom: 5,
				maxZoom: 18,
				bounds: NAVARRA_BOUNDS,
				noWrap: true,
				updateWhenIdle: true,
				keepBuffer: 0,
				attribution: 'Fuente de los datos: SITNA – Gobierno de Navarra'
			});

		const activateLayer = () => {
			if (activated || generation !== layerGeneration || destroyed) {
				return;
			}

			const previousLayer = layer;
			layer = newLayer;
			pendingLayer = null;
			activated = true;
			previousLayer?.remove();
		};

		newLayer.on('tileerror', () => {
			if (generation !== layerGeneration) {
				return;
			}

			tileFailed = true;
		});

		newLayer.on('tileload', () => {
			activateLayer();
		});

		newLayer.on('load', () => {
			if (generation !== layerGeneration) {
				newLayer.remove();
				return;
			}

			if (!activated && tileFailed) {
				newLayer.remove();
				pendingLayer = null;
				$$invalidate(19, error = 'No se ha podido cargar la capa oficial. Se mantiene el mapa anterior.');
				return;
			}

			activateLayer();

			$$invalidate(19, error = tileFailed
			? 'La capa se ha cargado parcialmente. Puedes reintentar si faltan municipios.'
			: '');
		});

		pendingLayer = newLayer;
		map.addLayer(newLayer);
		activateLayer();
	}

	function updateLayer(delay = 300) {
		$$invalidate(19, error = '');
		closeFeatureInfo();
		const generation = ++layerGeneration;
		clearLayerTimers();
		pendingLayer?.remove();
		pendingLayer = null;

		layerChangeTimer = window.setTimeout(
			() => {
				layerChangeTimer = null;
				addLayer(generation, selectedProduct, selectedDay);
			},
			delay
		);
	}

	function selectProduct(productId) {
		if (productId === selectedProduct) {
			return;
		}

		$$invalidate(0, selectedProduct = productId);
		updateLayer();
	}

	function selectDay(dayOffset) {
		if (dayOffset === selectedDay) {
			return;
		}

		$$invalidate(1, selectedDay = dayOffset);
		updateLayer();
	}

	function retryLayer() {
		updateLayer(0);
	}

	function changeWorkGroup(event) {
		const select = event.currentTarget;
		const nextGroup = select.value;

		if (!Object.prototype.hasOwnProperty.call(groupActivities, nextGroup)) {
			return;
		}

		$$invalidate(3, selectedGroup = nextGroup);
		$$invalidate(4, selectedActivity = groupActivities[nextGroup][0].value);
		$$invalidate(5, selectedVegetation = nextGroup === '3' ? 'humid' : 'non-wooded');
		$$invalidate(6, riceUnderWater = false);

		if (nextGroup === '1') {
			applyNormalizedAgriculturalSelection();
		}

		select.blur();
	}

	function changeWorkActivity(event) {
		const select = event.currentTarget;
		const nextActivity = select.value;

		if (groupActivities[selectedGroup].some(activity => activity.value === nextActivity)) {
			$$invalidate(4, selectedActivity = nextActivity);

			$$invalidate(5, selectedVegetation = selectedGroup === '3' && ['closure', 'infrastructure'].includes(nextActivity)
			? 'humid'
			: 'non-wooded');
		}

		select.blur();
	}

	function changeAgricultural(field, event) {
		const select = event.currentTarget;
		const value = select.value;

		if (field === 'land') {
			$$invalidate(7, agriculturalLand = value);
		}

		if (field === 'water') {
			$$invalidate(8, waterAvailable = value);
		}

		if (field === 'frequency') {
			$$invalidate(9, irrigationFrequency = value);
		}

		if (field === 'system') {
			$$invalidate(10, irrigationSystem = value);
		}

		if (field === 'category') {
			$$invalidate(11, agriculturalCategory = value);
		}

		if (field === 'crop') {
			$$invalidate(12, agriculturalCrop = value);
		}

		if (field === 'operation') {
			$$invalidate(13, agriculturalOperation = value);
		}

		applyNormalizedAgriculturalSelection();
		select.blur();
	}

	function selectedWorkLines() {
		const groupLabel = (workGroups.find(group => group.id === selectedGroup)?.label ?? selectedGroup).replace(/^\d+\s*·\s*/, '');
		const lines = [`🛠️ Actividad: *${groupLabel}*`];

		if (selectedGroup === '1') {
			if (inspection && isRedAlert(inspection.temperature)) {
				lines.push(`🌾 Arroz bajo el agua: *${riceUnderWater ? 'Sí' : 'No'}*`);
				return lines;
			}

			lines.push(`🌾 Tipo de parcela: *${optionLabel(agriculturalLandOptions, agriculturalLand)}*`);

			if (agriculturalLand === 'irrigated') {
				lines.push(`💧 Disponibilidad de agua: *${optionLabel(waterAvailabilityOptions, waterAvailable)}*`);
			}

			if (agriculturalFrequencyChoices.length > 0) {
				lines.push(`💧 Periodicidad del riego: *${optionLabel(agriculturalFrequencyChoices, irrigationFrequency)}*`);
			}

			if (agriculturalSystemChoices.length > 1) {
				lines.push(`💧 Sistema de riego: *${optionLabel(agriculturalSystemChoices, irrigationSystem)}*`);
			}

			lines.push(`🌾 Grupo de la tabla: *${optionLabel(agriculturalCategoryChoices, agriculturalCategory)}*`);
			lines.push(`🌱 Cultivo: *${optionLabel(agriculturalCropChoices, agriculturalCrop)}*`);

			if (agriculturalOperationChoices.length > 0) {
				lines.push(`⚙️ Labor: *${optionLabel(agriculturalOperationChoices, agriculturalOperation)}*`);
			}

			return lines;
		}

		if (selectedGroup === '4') {
			lines.push(`🏗️ Tipo de actuación: *${optionLabel(group4SettingOptions, group4Setting)}*`);
		}

		if (selectedGroup === '5') {
			lines.push(`🌍 Tipo de terreno: *${optionLabel(group5TerrainOptions, group5Terrain)}*`);
		}

		lines.push(`⚙️ Trabajo: *${optionLabel(selectedActivities, selectedActivity)}*`);

		if (selectedGroup === '3' && ['closure', 'infrastructure'].includes(selectedActivity)) {
			const vegetationLabels = {
				humid: 'Arbolado húmedo: haya, robles atlánticos, alisos, fresnos, abedules o abetal',
				conifer: 'Arbolado de coníferas productivas',
				'non-wooded': 'No arbolado'
			};

			lines.push(`🌿 Vegetación: *${vegetationLabels[selectedVegetation]}*`);
		}

		return lines;
	}

	function workSummaryText() {
		if (!inspection || !workResult) {
			return '';
		}

		const date = inspection.riskDate !== '—'
		? inspection.riskDate
		: inspection.temperatureDate;

		const lines = [
			'🔥 *PREVENCIÓN DE INCENDIOS · NAVARRA* 🔥',
			'',
			`📍 Municipio: *${inspection.municipality}*`,
			`🗺️ Zona: *${inspection.zone}*`,
			`📅 Fecha: *${date}*`,
			'',
			`⚠️ Riesgo de incendio: ${alertLevelIcon(inspection.risk)} *${inspection.risk}*`,
			`🌡️ Meteoalerta: ${alertLevelIcon(inspection.temperature)} *${inspection.temperature}*`,
			'',
			...selectedWorkLines(),
			'',
			'☝️ *RESTRICCIÓN* ☝️',
			...isExtremeRisk(inspection.risk)
			? [
					'⛔ Los vehículos a motor *NO PUEDEN CIRCULAR* por pistas forestales y otros caminos rurales, salvo las excepciones previstas en el Plan 2026.'
				]
			: [],
			`${resultIcon(workResult.kind)} *${workResult.title.toLocaleUpperCase('es-ES')}*`
		];

		if (workResult.conditions.length > 0) {
			lines.push('*Condiciones:*');
			lines.push(...workResult.conditions.map(condition => `• ${condition}`));
		}

		if (workResult.note) {
			lines.push(`📝 ${workResult.note}`);
		}

		lines.push('', `📖 *Referencia:* Anexo 4 del Plan de Prevención de Incendios Forestales de Navarra de 2026 · ${workResult.pages}.`, '', 'ℹ️ Consulta orientativa para trabajos en suelo no urbanizable. No constituye una autorización. Comprueba siempre la normativa y posibles modificaciones o suspensiones vigentes.', '', '©️ Generado con el plugin de *Windy* desarrollado por *LurGeroa Basogintza*.');
		return lines.join('\n');
	}

	function showCopyStatus(status) {
		$$invalidate(20, copyStatus = status);

		if (copyStatusTimer !== null) {
			window.clearTimeout(copyStatusTimer);
		}

		copyStatusTimer = window.setTimeout(
			() => {
				$$invalidate(20, copyStatus = 'idle');
				copyStatusTimer = null;
			},
			2500
		);
	}

	async function copyWorkSummary() {
		const text = workSummaryText();

		if (!text) {
			showCopyStatus('error');
			return;
		}

		try {
			if (!navigator.clipboard?.writeText) {
				if (!fallbackCopyText(text)) {
					throw new Error('Clipboard unavailable');
				}
			} else {
				try {
					await navigator.clipboard.writeText(text);
				} catch {
					if (!fallbackCopyText(text)) {
						throw new Error('Clipboard unavailable');
					}
				}
			}

			showCopyStatus('copied');
		} catch {
			showCopyStatus('error');
		}
	}

	function changeOpacity(event) {
		const value = Number(event.currentTarget.value);
		$$invalidate(18, opacity = value / 100);
		layer?.setOpacity(opacity);
	}

	function zoomToNavarra() {
		map.fitBounds(NAVARRA_BOUNDS, { padding: [24, 24] });
	}

	function featureInfoUrl(event, layerName) {
		const bounds = map.getBounds();
		const size = map.getSize();
		const point = event.containerPoint;

		const params = new URLSearchParams({
				service: 'WMS',
				request: 'GetFeatureInfo',
				version: '1.1.1',
				layers: layerName,
				query_layers: layerName,
				styles: '',
				format: 'image/png',
				info_format: 'application/json',
				feature_count: '1',
				srs: 'EPSG:4326',
				bbox: bounds.toBBoxString(),
				width: String(Math.max(1, Math.round(size.x))),
				height: String(Math.max(1, Math.round(size.y))),
				x: String(Math.round(point.x)),
				y: String(Math.round(point.y))
			});

		return `${WMS_BASE}?${params.toString()}`;
	}

	async function handleMapClick(event) {
		const navarraBounds = new L.LatLngBounds(NAVARRA_BOUNDS);

		if (!navarraBounds.contains(event.latlng)) {
			return;
		}

		featureRequest?.abort();
		const request = new AbortController();
		featureRequest = request;
		showPopup(event.latlng, '<div class="navarra-feature-status">Consultando datos oficiales…</div>');

		try {
			const [riskFeatures, temperatureFeatures] = await Promise.all([
				fetchFeatures(event, activeLayerName('risk', selectedDay), request.signal),
				fetchFeatures(event, activeLayerName('temperature', selectedDay), request.signal)
			]);

			if (featureRequest !== request || request.signal.aborted) {
				return;
			}

			if (riskFeatures.length === 0 && temperatureFeatures.length === 0) {
				showPopup(event.latlng, '<div class="navarra-feature-status">No se han encontrado datos en este punto.</div>');
				return;
			}

			const riskProperties = riskFeatures[0];
			const municipality = propertyText(riskProperties ?? temperatureFeatures[0], 'Municipio');
			const temperatureProperties = temperatureFeatures.find(properties => normalizeText(propertyText(properties, 'Municipio')) === normalizeText(municipality)) ?? temperatureFeatures[0];

			$$invalidate(2, inspection = {
				municipality,
				risk: propertyText(riskProperties, 'Alerta'),
				temperature: propertyText(temperatureProperties, 'Alerta'),
				zone: propertyText(temperatureProperties ?? riskProperties, 'Zona Meteoalerta'),
				riskDate: propertyText(riskProperties, 'Fecha riesgo'),
				temperatureDate: propertyText(temperatureProperties, 'Fecha aviso')
			});

			showPopup(event.latlng, combinedFeatureInfoHtml(inspection));
		} catch(requestError) {
			if (requestError.name === 'AbortError') {
				return;
			}

			showPopup(event.latlng, '<div class="navarra-feature-status navarra-feature-status--error">No se ha podido consultar la información.</div>');
		} finally {
			if (featureRequest === request) {
				featureRequest = null;
			}
		}
	}

	async function fetchFeatures(event, layerName, signal) {
		const response = await fetch(featureInfoUrl(event, layerName), { signal });

		if (!response.ok) {
			throw new Error(`HTTP ${response.status}`);
		}

		const data = await response.json();
		return (data.features ?? []).map(feature => feature.properties).filter(properties => Boolean(properties));
	}

	function showPopup(latlng, content) {
		const previousPopup = popup;
		popup = null;
		previousPopup?.remove();

		const nextPopup = new L.Popup({
				autoClose: true,
				closeButton: true,
				closeButtonLabel: 'Cerrar información',
				closeOnClick: false,
				maxHeight: 340,
				maxWidth: 360,
				minWidth: 260
			});

		nextPopup.on('remove', () => {
			if (popup !== nextPopup) {
				return;
			}

			popup = null;
			featureRequest?.abort();
			featureRequest = null;
		});

		popup = nextPopup;
		nextPopup.setLatLng(latlng).setContent(content).openOn(map);
	}

	function closeFeatureInfo() {
		featureRequest?.abort();
		featureRequest = null;
		const previousPopup = popup;
		popup = null;
		previousPopup?.remove();
	}

	const onopen = () => {
		if (!layer && !pendingLayer) {
			addLayer();
		}
	};

	onMount(async () => {
		await map.waitReady();

		if (!layer && !pendingLayer) {
			addLayer();
		}

		map.on('click', handleMapClick);
		zoomToNavarra();
	});

	onDestroy(() => {
		destroyed = true;
		layerGeneration += 1;
		clearLayerTimers();

		if (copyStatusTimer !== null) {
			window.clearTimeout(copyStatusTimer);
			copyStatusTimer = null;
		}

		map.off('click', handleMapClick);
		closeFeatureInfo();
		pendingLayer?.remove();
		pendingLayer = null;
		layer?.remove();
		layer = null;
	});

	function click_handler(event) {
		bubble.call(this, $$self, event);
	}

	function dblclick_handler(event) {
		bubble.call(this, $$self, event);
	}

	function pointerdown_handler(event) {
		bubble.call(this, $$self, event);
	}

	function wheel_handler(event) {
		bubble.call(this, $$self, event);
	}

	function keydown_handler(event) {
		bubble.call(this, $$self, event);
	}

	const click_handler_1 = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_2 = product => selectProduct(product.id);
	const click_handler_3 = day => selectDay(day.offset);
	const change_handler = event => changeAgricultural('land', event);
	const change_handler_1 = event => changeAgricultural('water', event);
	const change_handler_2 = event => changeAgricultural('frequency', event);
	const change_handler_3 = event => changeAgricultural('system', event);
	const change_handler_4 = event => changeAgricultural('category', event);
	const change_handler_5 = event => changeAgricultural('crop', event);
	const change_handler_6 = event => changeAgricultural('operation', event);

	function select_change_handler() {
		group4Setting = select_value(this);
		$$invalidate(14, group4Setting);
	}

	function select_change_handler_1() {
		group5Terrain = select_value(this);
		$$invalidate(15, group5Terrain);
	}

	function input_change_handler() {
		riceUnderWater = this.checked;
		$$invalidate(6, riceUnderWater);
	}

	function select_change_handler_2() {
		selectedVegetation = select_value(this);
		(((($$invalidate(5, selectedVegetation), $$invalidate(16, selectedActivities)), $$invalidate(4, selectedActivity)), $$invalidate(3, selectedGroup)), $$invalidate(2, inspection));
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*selectedProduct*/ 1) {
			$$invalidate(17, currentProduct = products.find(product => product.id === selectedProduct) ?? products[0]);
		}

		if ($$self.$$.dirty[0] & /*selectedProduct*/ 1) {
			$$invalidate(30, currentLegend = selectedProduct === 'risk'
			? riskLegend
			: temperatureLegend);
		}

		if ($$self.$$.dirty[0] & /*currentProduct, selectedDay*/ 131074) {
			$$invalidate(29, selectedLabel = `${currentProduct.label} · ${days[selectedDay].label}, ${formatDate(selectedDay)}`);
		}

		if ($$self.$$.dirty[0] & /*selectedGroup, inspection*/ 12) {
			$$invalidate(16, selectedActivities = activitiesForGroup(selectedGroup, inspection?.zone ?? ''));
		}

		if ($$self.$$.dirty[0] & /*selectedActivities, selectedActivity, selectedGroup*/ 65560) {
			if (selectedActivities.length > 0 && !selectedActivities.some(activity => activity.value === selectedActivity)) {
				$$invalidate(4, selectedActivity = selectedActivities[0].value);
				$$invalidate(5, selectedVegetation = selectedGroup === '3' ? 'humid' : 'non-wooded');
			}
		}

		if ($$self.$$.dirty[0] & /*selectedActivities, selectedActivity*/ 65552) {
			$$invalidate(47, validSelectedActivity = selectedActivities.some(activity => activity.value === selectedActivity));
		}

		if ($$self.$$.dirty[0] & /*selectedGroup*/ 8) {
			$$invalidate(28, activityFieldLabel = selectedGroup === '2'
			? 'Tipo de vegetación'
			: selectedGroup === '4'
				? 'Tipo de maquinaria'
				: 'Trabajo o maquinaria');
		}

		if ($$self.$$.dirty[0] & /*selectedGroup, selectedActivity*/ 24 | $$self.$$.dirty[1] & /*validSelectedActivity*/ 65536) {
			$$invalidate(27, selectedActivityContext = validSelectedActivity
			? activityContext(selectedGroup, selectedActivity)
			: '');
		}

		if ($$self.$$.dirty[0] & /*selectedGroup, selectedActivity, selectedVegetation, riceUnderWater, agriculturalLand, waterAvailable, irrigationFrequency, irrigationSystem, agriculturalCategory, agriculturalCrop, agriculturalOperation, group4Setting, group5Terrain*/ 65528) {
			$$invalidate(46, advisorSelection = {
				group: selectedGroup,
				activity: selectedActivity,
				vegetation: selectedVegetation,
				riceUnderWater,
				agriculturalLand,
				waterAvailable,
				irrigationFrequency,
				irrigationSystem,
				agriculturalCategory,
				agriculturalCrop,
				agriculturalOperation,
				group4Setting,
				group5Terrain
			});
		}

		if ($$self.$$.dirty[1] & /*advisorSelection*/ 32768) {
			$$invalidate(26, agriculturalFrequencyChoices = agriculturalFrequencyOptions(advisorSelection));
		}

		if ($$self.$$.dirty[1] & /*advisorSelection*/ 32768) {
			$$invalidate(25, agriculturalSystemChoices = agriculturalSystemOptions(advisorSelection));
		}

		if ($$self.$$.dirty[1] & /*advisorSelection*/ 32768) {
			$$invalidate(24, agriculturalCategoryChoices = agriculturalCategoryOptions(advisorSelection));
		}

		if ($$self.$$.dirty[1] & /*advisorSelection*/ 32768) {
			$$invalidate(23, agriculturalCropChoices = agriculturalCropOptions(advisorSelection));
		}

		if ($$self.$$.dirty[1] & /*advisorSelection*/ 32768) {
			$$invalidate(22, agriculturalOperationChoices = agriculturalOperationOptions(advisorSelection));
		}

		if ($$self.$$.dirty[0] & /*inspection*/ 4 | $$self.$$.dirty[1] & /*validSelectedActivity, advisorSelection*/ 98304) {
			$$invalidate(21, workResult = inspection && validSelectedActivity
			? evaluateAuthorization(
					{
						risk: inspection.risk,
						temperature: inspection.temperature,
						zone: inspection.zone,
						date: inspection.riskDate !== '—'
						? inspection.riskDate
						: inspection.temperatureDate
					},
					advisorSelection
				)
			: null);
		}
	};

	return [
		selectedProduct,
		selectedDay,
		inspection,
		selectedGroup,
		selectedActivity,
		selectedVegetation,
		riceUnderWater,
		agriculturalLand,
		waterAvailable,
		irrigationFrequency,
		irrigationSystem,
		agriculturalCategory,
		agriculturalCrop,
		agriculturalOperation,
		group4Setting,
		group5Terrain,
		selectedActivities,
		currentProduct,
		opacity,
		error,
		copyStatus,
		workResult,
		agriculturalOperationChoices,
		agriculturalCropChoices,
		agriculturalCategoryChoices,
		agriculturalSystemChoices,
		agriculturalFrequencyChoices,
		selectedActivityContext,
		activityFieldLabel,
		selectedLabel,
		currentLegend,
		title,
		version,
		products,
		days,
		VEHICLE_EXCEPTIONS,
		selectProduct,
		selectDay,
		retryLayer,
		changeWorkGroup,
		changeWorkActivity,
		changeAgricultural,
		copyWorkSummary,
		changeOpacity,
		zoomToNavarra,
		onopen,
		advisorSelection,
		validSelectedActivity,
		click_handler,
		dblclick_handler,
		pointerdown_handler,
		wheel_handler,
		keydown_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		change_handler,
		change_handler_1,
		change_handler_2,
		change_handler_3,
		change_handler_4,
		change_handler_5,
		change_handler_6,
		select_change_handler,
		select_change_handler_1,
		input_change_handler,
		select_change_handler_2
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 45 }, add_css, [-1, -1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[45];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
