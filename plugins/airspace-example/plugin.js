const __pluginConfig =  {
  "name": "windy-plugin-airspace-example",
  "version": "1.0.1",
  "title": "Airspaces example",
  "icon": "🚁",
  "description": "This plugin demonstrates capabilities of Windy Plugin System.",
  "author": "IL (Windy.com)",
  "repository": "https://github.com/windycom/windy-plugin-template",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "built": 1708065288569,
  "builtReadable": "2024-02-16T06:34:48.569Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import store from '@windy/store';
const store = W.store;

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
	if (!mounting || value !== undefined) {
		select.selectedIndex = -1; // no option should be selected
	}
}

function select_value(select) {
	const selected_option = select.querySelector(':checked');
	return selected_option && selected_option.__value;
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

const countriesOriginal = [
    {
        name: 'canada_ca',
        bounds: [
            [
                [
                    41.6765556,
                    -136.4300944
                ],
                [
                    68.9703832,
                    -51
                ]
            ]
        ]
    },
    {
        name: 'sweden_se',
        bounds: [
            [
                [
                    54.9166667,
                    10.5808333
                ],
                [
                    69.06,
                    23.9102778
                ]
            ]
        ]
    },
    {
        name: 'italy_it',
        bounds: [
            [
                [
                    33.8916892,
                    6.6275
                ],
                [
                    47.0922222,
                    19
                ]
            ]
        ]
    },
    {
        name: 'united_states_of_america_us',
        bounds: [
            [
                [
                    17.6067308,
                    -177.4610333
                ],
                [
                    71.3527167,
                    -64.7020125
                ]
            ],
            [
                [
                    8.6483817,
                    144.5240934
                ],
                [
                    16.2176427,
                    167.8041225
                ]
            ]
        ]
    },
    {
        name: 'spain_es',
        bounds: [
            [
                [
                    21.6836559,
                    -20
                ],
                [
                    44.9682528,
                    4.931418
                ]
            ]
        ]
    },
    {
        name: 'switzerland_ch',
        bounds: [
            [
                [
                    45.6205556,
                    5.4894444
                ],
                [
                    47.8833333,
                    10.4913889
                ]
            ]
        ]
    },
    {
        name: 'denmark_dk',
        bounds: [
            [
                [
                    54.4883333,
                    4.1905556
                ],
                [
                    58.5,
                    15.2178687
                ]
            ]
        ]
    },
    {
        name: 'greenland_gl',
        bounds: [
            [
                [
                    60.9609684,
                    -75.1508823
                ],
                [
                    78.0300983,
                    -21.6406036
                ]
            ]
        ]
    },
    {
        name: 'united_kingdom_gb',
        bounds: [
            [
                [
                    49.8142436,
                    -7.9826465
                ],
                [
                    59.3441667,
                    2.5
                ]
            ]
        ]
    },
    {
        name: 'united_arab_emirates_ae',
        bounds: [
            [
                [
                    22.625,
                    51.5833333
                ],
                [
                    26.0849177,
                    56.9049319
                ]
            ]
        ]
    },
    {
        name: 'australia_au',
        bounds: [
            [
                [
                    -80,
                    75
                ],
                [
                    -2,
                    163
                ]
            ]
        ]
    },
    {
        name: 'latvia_lv',
        bounds: [
            [
                [
                    55.6794444,
                    18.5063889
                ],
                [
                    58.5383333,
                    28.2394444
                ]
            ]
        ]
    },
    {
        name: 'finland_fi',
        bounds: [
            [
                [
                    59.2319444,
                    19.2688889
                ],
                [
                    70.0919444,
                    31.5869444
                ]
            ]
        ]
    },
    {
        name: 'france_fr',
        bounds: [
            [
                [
                    41.1705556,
                    -4.8833333
                ],
                [
                    51.1166667,
                    9.75
                ]
            ]
        ]
    },
    {
        name: 'japan_jp',
        bounds: [
            [
                [
                    21.8341667,
                    122.8882641
                ],
                [
                    45.4883108,
                    154.0157088
                ]
            ]
        ]
    },
    {
        name: 'norway_no',
        bounds: [
            [
                [
                    56.0861111,
                    0
                ],
                [
                    82,
                    31.7166667
                ]
            ]
        ]
    },
    {
        name: 'iceland_is',
        bounds: [
            [
                [
                    63.2255556,
                    -24.1357563
                ],
                [
                    66.0163156,
                    -14.0025566
                ]
            ]
        ]
    },
    {
        name: 'bahrain_bh',
        bounds: [
            [
                [
                    22.625,
                    48.8666667
                ],
                [
                    28.7333333,
                    55.3866667
                ]
            ]
        ]
    },
    {
        name: 'germany_de',
        bounds: [
            [
                [
                    47.27,
                    3.7605556
                ],
                [
                    55.1666667,
                    15.0413889
                ]
            ]
        ]
    },
    {
        name: 'estonia_ee',
        bounds: [
            [
                [
                    57.5177778,
                    21.3966667
                ],
                [
                    59.9083333,
                    28.2133333
                ]
            ]
        ]
    },
    {
        name: 'poland_pl',
        bounds: [
            [
                [
                    48.9436111,
                    14.1219444
                ],
                [
                    56.4283333,
                    26.6383333
                ]
            ]
        ]
    },
    {
        name: 'portugal_pt',
        bounds: [
            [
                [
                    17,
                    -40
                ],
                [
                    45,
                    -6.3293755
                ]
            ]
        ]
    },
    {
        name: 'colombia_co',
        bounds: [
            [
                [
                    0.1588728,
                    -77.4954121
                ],
                [
                    11.0641667,
                    -68
                ]
            ]
        ]
    },
    {
        name: 'belgium_be',
        bounds: [
            [
                [
                    49.4477778,
                    2
                ],
                [
                    51.5052778,
                    6.4077778
                ]
            ]
        ]
    },
    {
        name: 'sri_lanka_lk',
        bounds: [
            [
                [
                    -2,
                    77
                ],
                [
                    10,
                    92
                ]
            ]
        ]
    },
    {
        name: 'romania_ro',
        bounds: [
            [
                [
                    43.5151519,
                    20.2644444
                ],
                [
                    48.0525,
                    29.85
                ]
            ]
        ]
    },
    {
        name: 'croatia_hr',
        bounds: [
            [
                [
                    41.1883333,
                    12.7619444
                ],
                [
                    46.554582,
                    19.443591
                ]
            ]
        ]
    },
    {
        name: 'greece_gr',
        bounds: [
            [
                [
                    34.3988889,
                    19.1
                ],
                [
                    41.25,
                    29.6795105
                ]
            ]
        ]
    },
    {
        name: 'lao_pdr_la',
        bounds: [
            [
                [
                    13.9098243,
                    100.0831315
                ],
                [
                    22.5092068,
                    107.6350684
                ]
            ]
        ]
    },
    {
        name: 'lithuania_lt',
        bounds: [
            [
                [
                    53.898707,
                    20
                ],
                [
                    56.45042,
                    26.83565
                ]
            ]
        ]
    },
    {
        name: 'serbia_rs',
        bounds: [
            [
                [
                    41.1333333,
                    17.6158333
                ],
                [
                    46.189446,
                    23.005272
                ]
            ]
        ]
    },
    {
        name: 'israel_il',
        bounds: [
            [
                [
                    29.4666667,
                    33.9546283
                ],
                [
                    33.1,
                    35.5836111
                ]
            ]
        ]
    },
    {
        name: 'argentina_ar',
        bounds: [
            [
                [
                    -90,
                    -74
                ],
                [
                    -21.7813889,
                    -10
                ]
            ]
        ]
    },
    {
        name: 'south_africa_za',
        bounds: [
            [
                [
                    -37,
                    9.9719444
                ],
                [
                    -22.125,
                    35.9708333
                ]
            ]
        ]
    },
    {
        name: 'bulgaria_bg',
        bounds: [
            [
                [
                    41.4166667,
                    22.3569444
                ],
                [
                    44.2141667,
                    29.7833333
                ]
            ]
        ]
    },
    {
        name: 'netherlands_nl',
        bounds: [
            [
                [
                    50.7538889,
                    2
                ],
                [
                    55,
                    7.6163889
                ]
            ]
        ]
    },
    {
        name: 'brazil_br',
        bounds: [
            [
                [
                    -31.6666667,
                    -70.7824717
                ],
                [
                    4.133,
                    -34.2105922
                ]
            ]
        ]
    },
    {
        name: 'bosnia_and_herzegovina_ba',
        bounds: [
            [
                [
                    42.6107436,
                    15.7833333
                ],
                [
                    45.1538889,
                    19.3452778
                ]
            ]
        ]
    },
    {
        name: 'hungary_hu',
        bounds: [
            [
                [
                    45.7375,
                    16.1127778
                ],
                [
                    48.5844444,
                    22.8961111
                ]
            ]
        ]
    },
    {
        name: 'ireland_ie',
        bounds: [
            [
                [
                    48.5,
                    -22.3397222
                ],
                [
                    64.2297656,
                    -5.2583333
                ]
            ]
        ]
    },
    {
        name: 'slovakia_sk',
        bounds: [
            [
                [
                    47.7311111,
                    16.8333333
                ],
                [
                    49.6136111,
                    22.5655556
                ]
            ]
        ]
    },
    {
        name: 'nepal_np',
        bounds: [
            [
                [
                    26.347779,
                    80.052222
                ],
                [
                    30.446945,
                    88.199298
                ]
            ]
        ]
    },
    {
        name: 'namibia_na',
        bounds: [
            [
                [
                    -28,
                    11.0288889
                ],
                [
                    -16.6666667,
                    25.5
                ]
            ]
        ]
    },
    {
        name: 'new_zealand_nz',
        bounds: [
            [
                [
                    -48.15,
                    165.3
                ],
                [
                    -33.6752933,
                    179.7333333
                ]
            ]
        ]
    },
    {
        name: 'pakistan_pk',
        bounds: [
            [
                [
                    23.5005556,
                    64.7370174
                ],
                [
                    34.8805626,
                    74
                ]
            ]
        ]
    },
    {
        name: 'moldova_md',
        bounds: [
            [
                [
                    45.4733333,
                    26.6188889
                ],
                [
                    48.4891667,
                    30.1355556
                ]
            ]
        ]
    },
    {
        name: 'austria_at',
        bounds: [
            [
                [
                    46.3722222,
                    9.5308333
                ],
                [
                    49.0183333,
                    17.1608333
                ]
            ]
        ]
    },
    {
        name: 'slovenia_si',
        bounds: [
            [
                [
                    45.3900806,
                    13.3872222
                ],
                [
                    46.8769444,
                    16.6194444
                ]
            ]
        ]
    },
    {
        name: 'luxembourg_lu',
        bounds: [
            [
                [
                    49.4494444,
                    5.2947213
                ],
                [
                    50.1847222,
                    6.5308333
                ]
            ]
        ]
    },
    {
        name: 'madagascar_mg',
        bounds: [
            [
                [
                    -26.4333333,
                    42.7666667
                ],
                [
                    -11.1060564,
                    51.3333333
                ]
            ]
        ]
    },
    {
        name: 'czech_republic_cz',
        bounds: [
            [
                [
                    48.5519444,
                    12.0913889
                ],
                [
                    51.0566667,
                    18.8622222
                ]
            ]
        ]
    },
    {
        name: 'qatar_qa',
        bounds: [
            [
                [
                    24.4230556,
                    50.6166667
                ],
                [
                    26.3333333,
                    52.8272222
                ]
            ]
        ]
    },
    {
        name: 'kenya_ke',
        bounds: [
            [
                [
                    -8.5020278,
                    33.9211056
                ],
                [
                    4.4281108,
                    44.0010556
                ]
            ]
        ]
    },
    {
        name: 'albania_al',
        bounds: [
            [
                [
                    40.3308333,
                    19.0019444
                ],
                [
                    42.25,
                    20.9183333
                ]
            ]
        ]
    },
    {
        name: 'cyprus_cy',
        bounds: [
            [
                [
                    32.6138889,
                    31.8960951
                ],
                [
                    35.1833333,
                    34.9986111
                ]
            ]
        ]
    },
    {
        name: 'mauritius_mu',
        bounds: [
            [
                [
                    -45,
                    55.5
                ],
                [
                    -6,
                    75
                ]
            ]
        ]
    },
    {
        name: 'vanuatu_vu',
        bounds: [
            [
                [
                    -21,
                    163
                ],
                [
                    -13,
                    170.5
                ]
            ]
        ]
    },
    {
        name: 'chile_cl',
        bounds: [
            [
                [
                    -62.9403269,
                    -111.6521686
                ],
                [
                    -18.3333333,
                    -57.3758358
                ]
            ]
        ]
    },
    {
        name: 'faroe_islands_fo',
        bounds: [
            [
                [
                    60.9587308,
                    -8.742735
                ],
                [
                    62.9573803,
                    -4.4905984
                ]
            ]
        ]
    }
];
const cc2emoji = (cc)=>{
    const offset = 127397;
    const f = cc.codePointAt(0);
    const s = cc.codePointAt(1);
    return String.fromCodePoint(f + offset) + String.fromCodePoint(s + offset);
};
const getCC = (name)=>{
    const parts = name.split('_');
    return parts.pop();
};
const beautifyCountryName = (name)=>{
    const parts = name.split('_');
    const cc = parts.pop();
    const emoji = cc && cc2emoji(cc.toUpperCase());
    const formattedParts = parts.map((part)=>part.charAt(0).toUpperCase() + part.slice(1));
    return `${emoji} ${formattedParts.join(' ')}`;
};
const countries = countriesOriginal.map((country)=>{
    return {
        ...country,
        cc: getCC(country.name),
        title: beautifyCountryName(country.name)
    };
});

/* examples/05-airspace-map/plugin.svelte generated by Svelte v4.2.11 */

function add_css(target) {
	append_styles(target, "svelte-1a6fozg", "small.svelte-1a6fozg{display:block;line-height:1.5}select.svelte-1a6fozg:focus{outline:none}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[7] = list[i];
	const constants_0 = /*country*/ child_ctx[7];
	child_ctx[8] = constants_0.cc;
	child_ctx[9] = constants_0.title;
	return child_ctx;
}

// (3:4) {#each countries as country}
function create_each_block(ctx) {
	let option;

	return {
		c() {
			option = element("option");
			option.textContent = `${/*title*/ ctx[9]} `;
			option.__value = /*cc*/ ctx[8];
			set_input_value(option, option.__value);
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

// (18:0) {:else}
function create_else_block(ctx) {
	let small;
	let t0;
	let t1;

	return {
		c() {
			small = element("small");
			t0 = text("Error: ");
			t1 = text(/*error*/ ctx[1]);
			attr(small, "class", "rounded-box bg-error size-s mt-10 svelte-1a6fozg");
		},
		m(target, anchor) {
			insert(target, small, anchor);
			append(small, t0);
			append(small, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 2) set_data(t1, /*error*/ ctx[1]);
		},
		d(detaching) {
			if (detaching) {
				detach(small);
			}
		}
	};
}

// (10:0) {#if !error}
function create_if_block(ctx) {
	let small0;
	let t3;
	let small1;

	return {
		c() {
			small0 = element("small");

			small0.innerHTML = `This is just example for our plugin developers,
        so <b>airspace data are obsolete</b> and not updated ☠️`;

			t3 = space();
			small1 = element("small");
			small1.innerHTML = `Airspaces provided by <a href="https://www.openaip.net/" class="clickable dotted" target="_top">Open AIP</a>`;
			attr(small0, "class", "size-xxs mt-10 svelte-1a6fozg");
			attr(small1, "class", "size-xxs mt-5 svelte-1a6fozg");
		},
		m(target, anchor) {
			insert(target, small0, anchor);
			insert(target, t3, anchor);
			insert(target, small1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(small0);
				detach(t3);
				detach(small1);
			}
		}
	};
}

function create_fragment(ctx) {
	let div;
	let t1;
	let select;
	let t2;
	let if_block_anchor;
	let mounted;
	let dispose;
	let each_value = ensure_array_like(countries);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	function select_block_type(ctx, dirty) {
		if (!/*error*/ ctx[1]) return create_if_block;
		return create_else_block;
	}

	let current_block_type = select_block_type(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			div = element("div");
			div.textContent = "Select a country:";
			t1 = space();
			select = element("select");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t2 = space();
			if_block.c();
			if_block_anchor = empty();
			attr(div, "class", "size-s mb-5");
			attr(select, "class", "svelte-1a6fozg");
			if (/*selectedCC*/ ctx[0] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[2].call(select));
		},
		m(target, anchor) {
			insert(target, div, anchor);
			insert(target, t1, anchor);
			insert(target, select, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(select, null);
				}
			}

			select_option(select, /*selectedCC*/ ctx[0], true);
			insert(target, t2, anchor);
			if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);

			if (!mounted) {
				dispose = listen(select, "change", /*select_change_handler*/ ctx[2]);
				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*selectedCC*/ 1) {
				select_option(select, /*selectedCC*/ ctx[0]);
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block) {
				if_block.p(ctx, dirty);
			} else {
				if_block.d(1);
				if_block = current_block_type(ctx);

				if (if_block) {
					if_block.c();
					if_block.m(if_block_anchor.parentNode, if_block_anchor);
				}
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div);
				detach(t1);
				detach(select);
				detach(t2);
				detach(if_block_anchor);
			}

			destroy_each(each_blocks, detaching);
			if_block.d(detaching);
			mounted = false;
			dispose();
		}
	};
}

const dataLocation = 'https://www.windy.com/img/windy-plugins';

function instance($$self, $$props, $$invalidate) {
	const userCC = store.get('country');
	const isCountrySupported = countries.some(c => c.cc === userCC);
	let selectedCC = isCountrySupported ? userCC : 'cz';
	let error = null;
	let layer = null;

	const loadSelectedCoutry = async cc => {
		$$invalidate(1, error = null);
		const country = countries.find(c => c.cc === cc);

		if (!country) {
			return;
		}

		const { name, bounds } = country;

		try {
			const geoJson = await fetch(`${dataLocation}/${name}.geojson`);
			const geoJsonData = await geoJson.json();

			if (layer) {
				layer.remove();
			}

			layer = new L.GeoJSON(geoJsonData,
			{
					style: {
						color: '#76f5f7',
						weight: 1,
						opacity: 0.7,
						fillOpacity: 0.2,
						fillColor: 'transparent'
					}
				});

			map.addLayer(layer);
			map.fitBounds(bounds[0]);
		} catch(e) {
			$$invalidate(1, error = e);
		}
	};

	onDestroy(() => {
		if (layer) {
			layer.remove();
		}
	});

	function select_change_handler() {
		selectedCC = select_value(this);
		$$invalidate(0, selectedCC);
	}

	$$self.$$.update = () => {
		if ($$self.$$.dirty & /*selectedCC*/ 1) {
			loadSelectedCoutry(selectedCC);
		}
	};

	return [selectedCC, error, select_change_handler];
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
