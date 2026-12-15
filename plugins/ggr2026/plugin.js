const __pluginConfig =  {
  "name": "windy-plugin-ggr2026",
  "version": "0.4.0",
  "icon": "⛵",
  "title": "Golden Globe Race 2026",
  "description": "Competitor positions and historical tracks over Windy weather maps.",
  "author": "GGR tracker",
  "repository": "https://github.com/ggrwindy/windyggr",
  "homepage": "https://github.com/ggrwindy/windyggr#readme",
  "desktopUI": "embedded",
  "mobileUI": "small",
  "routerPath": "/ggr2026",
  "private": false,
  "built": 1796304175166,
  "builtReadable": "2026-12-03T13:22:55.166Z",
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

const YB_ENDPOINTS = {
    setup: 'https://cf.yb.tl/JSON/ggr2026/RaceSetup',
    history: 'https://cf.yb.tl/BIN/ggr2026/AllPositions3',
    standings: 'https://cf.yb.tl/JSON/ggr2026/Leaderboard'
};
/** Decode the public tracker's big-endian absolute and backward-delta fixes. */ function decodePositions(data) {
    const view = new DataView(data);
    let offset = 0;
    function read(bytes, signed = false) {
        if (offset + bytes > view.byteLength) throw new Error(`Truncated track positions at byte ${offset}.`);
        const at = offset;
        offset += bytes;
        if (bytes === 1) return view.getUint8(at);
        if (bytes === 2) return signed ? view.getInt16(at) : view.getUint16(at);
        return signed ? view.getInt32(at) : view.getUint32(at);
    }
    const flags = read(1), epoch = read(4);
    if (flags & -16) throw new Error(`Unsupported track positions flags: ${flags}.`);
    const teams = new Map();
    while(offset < view.byteLength){
        const id = read(2), count = read(2);
        if (teams.has(id)) throw new Error(`Duplicate tracker team ID ${id}.`);
        let previous = null;
        const points = [];
        for(let i = 0; i < count; i++){
            if (offset >= view.byteLength) throw new Error('Missing track position record.');
            const delta = !!(view.getUint8(offset) & 128);
            let at, lat, lon;
            if (delta) {
                if (!previous) throw new Error('Track delta has no preceding absolute position.');
                at = previous.at - (read(2) & 32767);
                lat = previous.lat + read(2, true);
                lon = previous.lon + read(2, true);
            } else {
                at = epoch + read(4);
                lat = read(4, true);
                lon = read(4, true);
            }
            const altitude = flags & 1 ? read(2, true) : undefined;
            if (flags & 2) {
                read(delta ? 2 : 4, true);
                if (flags & 4) read(1);
            }
            if (flags & 8) read(delta ? 2 : 4, true);
            previous = {
                at,
                lat,
                lon
            };
            if (Math.abs(lat) > 9000000 || Math.abs(lon) > 18000000) throw new Error(`Invalid track coordinate for team ${id}.`);
            const point = {
                timestamp: new Date(at * 1000).toISOString().replace('.000Z', 'Z'),
                latitude: lat / 100000,
                longitude: lon / 100000
            };
            if (altitude !== undefined) point.altitude_m = altitude;
            points.push(point);
        }
        // Preserve distinct and repeated fixes, including fixes sharing one GPS second.
        teams.set(id, points.sort((a, b)=>a.timestamp.localeCompare(b.timestamp)));
    }
    return teams;
}
function normalizeYb(value, positions) {
    const setup = value;
    if (!setup || typeof setup.title !== 'string' || !Array.isArray(setup.teams) || !Array.isArray(setup.tags)) {
        throw new Error('Invalid race metadata.');
    }
    const tags = new Map(setup.tags.map((tag)=>[
            tag.id,
            tag.name
        ]));
    const ids = new Set();
    const competitors = [], references = [];
    for (const team of setup.teams){
        if (!Number.isInteger(team.id) || typeof team.name !== 'string' || ids.has(team.id)) throw new Error('Invalid or duplicate tracker team.');
        ids.add(team.id);
        const classes = (team.tags || []).map((id)=>{
            const name = tags.get(id);
            if (typeof name !== 'string') throw new Error(`Unknown tracker class ${id}.`);
            return name;
        });
        const track = positions.get(team.id) || [];
        const boat = {
            tracker_id: String(team.id),
            name: team.name,
            boat_name: team.owner ?? null,
            status: team.status ?? '',
            classes,
            latest_position: track.at(-1) || null,
            track
        };
        if (team.colour && /^[a-f0-9]{6}$/i.test(team.colour)) boat.color = '#' + team.colour;
        (classes.includes('Previous Competitors') ? references : competitors).push(boat);
    }
    if ([
        ...positions.keys()
    ].some((id)=>!ids.has(id))) throw new Error('track positions contain unknown teams.');
    if (!competitors.some((boat)=>boat.latest_position)) throw new Error('The tracker returned no current competitor positions.');
    return {
        schema_version: 1,
        race: 'ggr2026',
        fetched_at: new Date().toISOString(),
        competitors,
        reference_boats: references
    };
}
function applyStandings(race, setup, value) {
    const board = value;
    if (!Array.isArray(board?.tags)) {
        race.standingsUnavailable = true;
        return;
    }
    const boats = new Map(race.competitors.map((b)=>[
            b.tracker_id,
            b
        ]));
    const nauticalMiles = (metres)=>typeof metres === 'number' && Number.isFinite(metres) && metres >= 0 ? metres / 1852 : undefined;
    for (const group of board.tags){
        const className = setup.tags.find((tag)=>tag.id === group?.id)?.name;
        if (!className || !Array.isArray(group.teams)) continue;
        for (const row of group.teams){
            const boat = boats.get(String(row?.id));
            if (!boat || !boat.classes.includes(className) || ![
                'RACING',
                'FINISHED'
            ].includes(boat.status) || ![
                'RACING',
                'FINISHED'
            ].includes(row.status) || !Number.isInteger(row.rankR) || row.rankR < 1) continue;
            if (boat.standing && className !== 'All Boats') continue;
            boat.standing = {
                className,
                rank: row.rankR,
                remainingNm: nauticalMiles(row.dtf),
                sailedNm: nauticalMiles(row.dmg),
                dayRunNm: nauticalMiles(row.d24),
                recentVmgKn: typeof row.vmgR === 'number' && Number.isFinite(row.vmgR) ? row.vmgR / 1.852 : undefined
            };
        }
    }
    if (!race.competitors.some((boat)=>boat.standing)) race.standingsUnavailable = true;
}
async function fetchYbRace(signal, request = fetch) {
    // Plain CORS GETs: no credentials, API keys, custom headers, proxy, or own server.
    const options = {
        signal,
        mode: 'cors',
        credentials: 'omit'
    };
    const [setup, binary, board] = await Promise.all([
        request(YB_ENDPOINTS.setup, options).then((res)=>{
            if (!res.ok) throw new Error(`Tracker metadata returned HTTP ${res.status}.`);
            return res.json();
        }),
        request(YB_ENDPOINTS.history, options).then((res)=>{
            if (!res.ok) throw new Error(`Tracker history returned HTTP ${res.status}.`);
            return res.arrayBuffer();
        }),
        request(YB_ENDPOINTS.standings, options).then((res)=>res.ok ? res.json() : null).catch(()=>null)
    ]);
    const race = normalizeYb(setup, decodePositions(binary));
    applyStandings(race, setup, board);
    return race;
}

const decimal = new Intl.NumberFormat('en', {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1
});
function standingLines(s) {
    const lines = [
        `#${s.rank} · ${s.className}`
    ];
    if (s.remainingNm !== undefined) lines.push(`${decimal.format(s.remainingNm)} nm to finish`);
    if (s.sailedNm !== undefined) lines.push(`${decimal.format(s.sailedNm)} nm sailed`);
    if (s.dayRunNm !== undefined) lines.push(`${decimal.format(s.dayRunNm)} nm in the last 24h`);
    if (s.recentVmgKn !== undefined) lines.push(`${decimal.format(s.recentVmgKn)} kn recent VMG toward finish`);
    return lines;
}
function validateRace(value) {
    const data = value;
    const validPoint = (p)=>p && Number.isFinite(p.latitude) && Math.abs(p.latitude) <= 90 && Number.isFinite(p.longitude) && Math.abs(p.longitude) <= 180 && Number.isFinite(Date.parse(p.timestamp));
    if (!data || data.schema_version !== 1 || data.race !== 'ggr2026' || !Number.isFinite(Date.parse(data.fetched_at)) || !Array.isArray(data.competitors) || !Array.isArray(data.reference_boats) || !data.competitors.length) {
        throw new Error('Invalid GGR 2026 race data.');
    }
    const ids = new Set();
    for (const boat of [
        ...data.competitors,
        ...data.reference_boats
    ]){
        if (!boat || typeof boat.tracker_id !== 'string' || ids.has(boat.tracker_id) || typeof boat.name !== 'string' || !Array.isArray(boat.track) || !boat.track.every(validPoint) || boat.latest_position !== null && !validPoint(boat.latest_position)) {
            throw new Error('Invalid competitor or track in race data.');
        }
        ids.add(boat.tracker_id);
    }
    return data;
}
function colorFor(boat) {
    if (boat.color && /^#[0-9a-f]{6}$/i.test(boat.color)) return boat.color;
    let hash = 0;
    for (const char of boat.tracker_id)hash = hash * 31 + char.charCodeAt(0) >>> 0;
    return `hsl(${hash * 137.508 % 360}, 80%, 60%)`;
}
function ageLabel(timestamp, now = Date.now()) {
    const hours = Math.max(0, (now - Date.parse(timestamp)) / 3600000);
    if (hours < 1) return `${Math.floor(hours * 60)}m ago`;
    if (hours < 48) return `${Math.floor(hours)}h ${Math.floor(hours % 1 * 60)}m ago`;
    return `${Math.floor(hours / 24)}d ago`;
}
function utcLabel(timestamp) {
    return new Date(timestamp).toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
}
function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (char)=>({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
}
function navigation(boat) {
    const end = boat.latest_position;
    if (!end) return null;
    let start;
    for(let i = boat.track.length - 1; i >= 0; i--){
        if (boat.track[i].timestamp < end.timestamp) {
            start = boat.track[i];
            break;
        }
    }
    if (!start) return null;
    const radians = (degrees)=>degrees * Math.PI / 180;
    const lat1 = radians(start.latitude), lat2 = radians(end.latitude);
    const dLat = lat2 - lat1, dLon = radians(end.longitude - start.longitude);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    const distanceNM = 3440.065 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
    const hours = (Date.parse(end.timestamp) - Date.parse(start.timestamp)) / 3600000;
    const bearing = (Math.atan2(Math.sin(dLon) * Math.cos(lat2), Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon)) * 180 / Math.PI + 360) % 360;
    return {
        bearing,
        speed: distanceNM / hours,
        hours
    };
}
/** Continue the last measured leg for up to one reporting interval. */ function projectedFix(boat, time, motion) {
    const fix = boat.latest_position;
    if (!fix || boat.status !== 'RACING' || !motion || motion.speed <= 0 || motion.hours > 8) return null;
    const hours = (time - Date.parse(fix.timestamp)) / 3600000;
    if (!Number.isFinite(hours) || hours <= 0) return null;
    const rad = Math.PI / 180;
    const arc = motion.speed * hours / 3440.065;
    const heading = motion.bearing * rad;
    const lat = fix.latitude * rad;
    // A rhumb line keeps the measured compass course constant across the forecast.
    const deltaLat = arc * Math.cos(heading);
    const targetLat = lat + deltaLat;
    if (Math.abs(targetLat) >= Math.PI / 2 || Math.abs(lat) >= Math.PI / 2) return null;
    const deltaMercator = Math.asinh(Math.tan(targetLat)) - Math.asinh(Math.tan(lat));
    const scale = Math.abs(deltaMercator) > 1e-12 ? deltaLat / deltaMercator : Math.cos(lat);
    const deltaLon = arc * Math.sin(heading) / scale;
    const longitude = fix.longitude + deltaLon / rad;
    return {
        timestamp: new Date(time).toISOString(),
        latitude: targetLat / rad,
        longitude: ((longitude + 180) % 360 + 360) % 360 - 180
    };
}
function splitTrack(points) {
    if (!points.length) return [];
    const segments = [
        [
            [
                points[0].latitude,
                points[0].longitude
            ]
        ]
    ];
    for (const point of points.slice(1)){
        const end = [
            point.latitude,
            point.longitude
        ];
        const segment = segments[segments.length - 1];
        const start = segment[segment.length - 1];
        const difference = end[1] - start[1];
        if (Math.abs(difference) > 180) {
            const adjusted = end[1] - (difference > 180 ? 360 : -360);
            const boundary = difference > 180 ? -180 : 180;
            const latitude = start[0] + (boundary - start[1]) / (adjusted - start[1]) * (end[0] - start[0]);
            segment.push([
                latitude,
                boundary
            ]);
            segments.push([
                [
                    latitude,
                    -boundary
                ],
                end
            ]);
        } else segment.push(end);
    }
    return segments.filter((segment)=>segment.length >= 2);
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-5s5d93", "#plugin-windy-plugin-ggr2026{width:354px !important;height:auto !important;max-height:none !important;padding:0 !important;margin-top:40px !important;max-width:calc(100vw - 16px)}#plugin-windy-plugin-ggr2026 > .closing-x{top:14px !important;right:12px !important;width:28px;height:28px;margin:0 !important;display:grid;place-items:center;border:1px solid #597381;border-radius:5px;background:#263e4c;color:#eaf0f2}#plugin-windy-plugin-ggr2026 > .closing-x::before,#plugin-windy-plugin-ggr2026 > .closing-x::after{content:'';position:absolute;top:50%;left:50%;width:14px;height:2px;margin:0;border-radius:1px;background:currentColor;transform:translate(-50%, -50%) rotate(45deg)}#plugin-windy-plugin-ggr2026 > .closing-x::after{transform:translate(-50%, -50%) rotate(-45deg)}#plugin-windy-plugin-ggr2026 > .closing-x:hover{background:#385768}.ggr-panel.svelte-5s5d93.svelte-5s5d93{width:100%;box-sizing:border-box;max-height:calc(100dvh - 350px);display:flex;flex-direction:column;color:#eaf0f2;font:13px/1.45 system-ui, sans-serif;background:#132834f2;border:1px solid #456170;border-radius:12px;box-shadow:0 8px 30px #0005;overflow-x:hidden;overflow-y:auto}header.svelte-5s5d93.svelte-5s5d93,.toolbar.svelte-5s5d93.svelte-5s5d93,.summary.svelte-5s5d93.svelte-5s5d93,.filters.svelte-5s5d93.svelte-5s5d93,.hint.svelte-5s5d93.svelte-5s5d93,.search-row.svelte-5s5d93.svelte-5s5d93,.error.svelte-5s5d93.svelte-5s5d93{flex-shrink:0}header.svelte-5s5d93.svelte-5s5d93{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:14px 52px 10px 14px;border-bottom:1px solid #3b5260}h2.svelte-5s5d93.svelte-5s5d93{margin:3px 0 0;font-size:14px;font-weight:600;line-height:1.4}h2.svelte-5s5d93 span.svelte-5s5d93{color:#efbd69;margin-left:5px}.eyebrow.svelte-5s5d93.svelte-5s5d93{letter-spacing:2px;font-size:9px;color:#b1cbd8;font-weight:650}button.svelte-5s5d93.svelte-5s5d93,input.svelte-5s5d93.svelte-5s5d93,select.svelte-5s5d93.svelte-5s5d93{font:inherit}button.svelte-5s5d93.svelte-5s5d93{cursor:pointer;border:1px solid #597381;background:#263e4c;color:#eaf0f2;border-radius:5px;padding:5px 8px}button.svelte-5s5d93.svelte-5s5d93:hover{background:#385768}button.svelte-5s5d93.svelte-5s5d93:disabled{opacity:.55;cursor:default}button.svelte-5s5d93.svelte-5s5d93:focus-visible,input.svelte-5s5d93.svelte-5s5d93:focus-visible,select.svelte-5s5d93.svelte-5s5d93:focus-visible{outline:2px solid #f2c783;outline-offset:2px}.collapse.svelte-5s5d93.svelte-5s5d93{flex-shrink:0;font-size:22px;line-height:1;border:0;background:transparent}.fleet-controls.svelte-5s5d93.svelte-5s5d93{flex:none;margin-bottom:6px;border-bottom:1px solid #3b5260}.fleet-controls.svelte-5s5d93 summary.svelte-5s5d93{padding:7px 14px;cursor:pointer;font-weight:600}.fleet-controls.svelte-5s5d93 summary.svelte-5s5d93::marker{color:#f2c783}.fleet-controls.svelte-5s5d93 summary.svelte-5s5d93:focus-visible{outline:2px solid #f2c783;outline-offset:-3px}.toolbar.svelte-5s5d93.svelte-5s5d93{display:flex;align-items:center;gap:6px;padding:10px 12px 6px}.auto.svelte-5s5d93.svelte-5s5d93{display:inline-flex;align-items:center;gap:6px;margin-left:auto;padding:5px 8px;border:1px solid #597381;border-radius:5px;background:#263e4c;color:#eaf0f2;cursor:pointer;white-space:nowrap}.auto.svelte-5s5d93.svelte-5s5d93:hover{background:#385768}.auto.checked.svelte-5s5d93.svelte-5s5d93{background:#f2c783;border-color:#f2c783;color:#132834;box-shadow:inset 0 1px 2px #0003}.auto.checked.svelte-5s5d93.svelte-5s5d93:hover{background:#ffd69a;border-color:#ffd69a}.auto.checked.svelte-5s5d93 input.svelte-5s5d93{accent-color:#132834}.auto.svelte-5s5d93 input.svelte-5s5d93{margin:0}input[type=checkbox].svelte-5s5d93.svelte-5s5d93{accent-color:#f2c783;width:14px;height:14px;cursor:pointer;vertical-align:middle}.summary.svelte-5s5d93.svelte-5s5d93{display:flex;justify-content:space-between;padding:4px 14px;color:#b4cbd5;font-size:11px}.summary.svelte-5s5d93 b.svelte-5s5d93{color:#f2c783}.filters.svelte-5s5d93.svelte-5s5d93{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px 0;font-size:11px}select.svelte-5s5d93.svelte-5s5d93{background:#263e4c;color:#eaf0f2;border:1px solid #597381;border-radius:4px;padding:4px;max-width:117px}.hint.svelte-5s5d93.svelte-5s5d93{font-size:11px;color:#b1c5cf;padding:0 14px;margin:8px 0}.line-key.svelte-5s5d93.svelte-5s5d93{display:inline-block;width:19px;vertical-align:middle;border-top:2px solid currentColor}.line-key.dashed.svelte-5s5d93.svelte-5s5d93{border-top-style:dashed;margin-left:12px}.search-row.svelte-5s5d93.svelte-5s5d93{display:flex;gap:5px;padding:0 12px 8px}.search-row.svelte-5s5d93 input.svelte-5s5d93{width:100%;min-width:50px}input[type=text].svelte-5s5d93.svelte-5s5d93{padding:6px 8px;background:#0e202b;color:#edf3f6;border:1px solid #4d6776;border-radius:5px}input.svelte-5s5d93.svelte-5s5d93::placeholder{color:#91aab8;font-size:11px}.boats.svelte-5s5d93.svelte-5s5d93{min-height:40px;flex:1 1 auto;max-height:min(32vh, 290px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:#6d8795 #162d3b}.boat.svelte-5s5d93.svelte-5s5d93{display:flex;gap:7px;align-items:center;border-left:3px solid var(--boat-color);padding:6px 12px 6px 8px;margin:0 12px 3px;background:#203744;border-radius:0 4px 4px 0}.boat.selected.svelte-5s5d93.svelte-5s5d93{background:#385665}.boat-info.svelte-5s5d93.svelte-5s5d93{flex:1;min-width:0;border:0;padding:0;text-align:left;background:transparent}.boat-info.svelte-5s5d93.svelte-5s5d93:hover{color:#f2c783}.boat-name.svelte-5s5d93.svelte-5s5d93,.boat-meta.svelte-5s5d93.svelte-5s5d93{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.boat-name.svelte-5s5d93.svelte-5s5d93{font-size:12px;font-weight:600}.boat-meta.svelte-5s5d93.svelte-5s5d93{font-size:10px;color:#b1c5cf}.age.svelte-5s5d93.svelte-5s5d93{font-size:10px;color:#c1d0d8;white-space:nowrap}.warning.svelte-5s5d93.svelte-5s5d93{color:#f2c783}.favorite-toggle.svelte-5s5d93.svelte-5s5d93{flex-shrink:0;width:25px;padding:1px;border-color:transparent;background:transparent;color:#91aab8;font-size:20px;line-height:24px}.favorite-toggle.svelte-5s5d93.svelte-5s5d93:hover,.favorite-toggle.checked.svelte-5s5d93.svelte-5s5d93{color:#f2c783}.boat.favorite.svelte-5s5d93 .boat-name.svelte-5s5d93{color:#f2c783;font-weight:700}.skipper.svelte-5s5d93.svelte-5s5d93{display:flex;align-items:baseline;gap:5px}.rank.svelte-5s5d93.svelte-5s5d93{color:#f2c783;font-size:11px;font-variant-numeric:tabular-nums}.distance.svelte-5s5d93.svelte-5s5d93{font-size:11px;color:#d7e4ea}.error.svelte-5s5d93.svelte-5s5d93{padding:8px 14px;color:#ffd0be;background:#693c34;margin:8px 12px;border-radius:4px;font-size:11px}@media(max-width: 600px){#plugin-windy-plugin-ggr2026{width:calc(100vw - 24px) !important;margin-top:0 !important}.ggr-panel.svelte-5s5d93.svelte-5s5d93{max-height:65dvh}.boats.svelte-5s5d93.svelte-5s5d93{max-height:20vh}header.svelte-5s5d93.svelte-5s5d93{padding-top:8px;padding-bottom:6px}}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[52] = list[i];
	return child_ctx;
}

// (6:4) {#if !collapsed}
function create_if_block(ctx) {
	let details;
	let summary;
	let t1;
	let div;
	let button0;
	let t2;
	let button0_disabled_value;
	let t3;
	let button1;
	let t4_value = (/*loading*/ ctx[11] ? 'Loading…' : 'Refresh') + "";
	let t4;
	let t5;
	let label;
	let input;
	let t6;
	let t7;
	let t8;
	let t9;
	let if_block2_anchor;
	let mounted;
	let dispose;
	let if_block0 = /*race*/ ctx[0] && create_if_block_8(ctx);
	let if_block1 = /*error*/ ctx[12] && create_if_block_7(ctx);

	function select_block_type(ctx, dirty) {
		if (/*race*/ ctx[0]) return create_if_block_1;
		if (!/*error*/ ctx[12]) return create_if_block_6;
	}

	let current_block_type = select_block_type(ctx);
	let if_block2 = current_block_type && current_block_type(ctx);

	return {
		c() {
			details = element("details");
			summary = element("summary");
			summary.textContent = "Fleet controls";
			t1 = space();
			div = element("div");
			button0 = element("button");
			t2 = text("Fit fleet");
			t3 = space();
			button1 = element("button");
			t4 = text(t4_value);
			t5 = space();
			label = element("label");
			input = element("input");
			t6 = text(" Auto Refresh (10min)");
			t7 = space();
			if (if_block0) if_block0.c();
			t8 = space();
			if (if_block1) if_block1.c();
			t9 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			attr(summary, "class", "svelte-5s5d93");
			button0.disabled = button0_disabled_value = !/*race*/ ctx[0];
			attr(button0, "class", "svelte-5s5d93");
			button1.disabled = /*loading*/ ctx[11];
			attr(button1, "class", "svelte-5s5d93");
			attr(input, "type", "checkbox");
			attr(input, "class", "svelte-5s5d93");
			attr(label, "class", "auto svelte-5s5d93");
			toggle_class(label, "checked", /*autoRefresh*/ ctx[7]);
			attr(div, "class", "toolbar svelte-5s5d93");
			attr(details, "class", "fleet-controls svelte-5s5d93");
		},
		m(target, anchor) {
			insert(target, details, anchor);
			append(details, summary);
			append(details, t1);
			append(details, div);
			append(div, button0);
			append(button0, t2);
			append(div, t3);
			append(div, button1);
			append(button1, t4);
			append(div, t5);
			append(div, label);
			append(label, input);
			input.checked = /*autoRefresh*/ ctx[7];
			append(label, t6);
			append(details, t7);
			if (if_block0) if_block0.m(details, null);
			details.open = /*controlsOpen*/ ctx[8];
			insert(target, t8, anchor);
			if (if_block1) if_block1.m(target, anchor);
			insert(target, t9, anchor);
			if (if_block2) if_block2.m(target, anchor);
			insert(target, if_block2_anchor, anchor);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*fitFleet*/ ctx[19]),
					listen(button1, "click", /*click_handler_1*/ ctx[27]),
					listen(input, "change", /*input_change_handler*/ ctx[28]),
					listen(details, "toggle", /*details_toggle_handler*/ ctx[34])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*race*/ 1 && button0_disabled_value !== (button0_disabled_value = !/*race*/ ctx[0])) {
				button0.disabled = button0_disabled_value;
			}

			if (dirty[0] & /*loading*/ 2048 && t4_value !== (t4_value = (/*loading*/ ctx[11] ? 'Loading…' : 'Refresh') + "")) set_data(t4, t4_value);

			if (dirty[0] & /*loading*/ 2048) {
				button1.disabled = /*loading*/ ctx[11];
			}

			if (dirty[0] & /*autoRefresh*/ 128) {
				input.checked = /*autoRefresh*/ ctx[7];
			}

			if (dirty[0] & /*autoRefresh*/ 128) {
				toggle_class(label, "checked", /*autoRefresh*/ ctx[7]);
			}

			if (/*race*/ ctx[0]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_8(ctx);
					if_block0.c();
					if_block0.m(details, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*controlsOpen*/ 256) {
				details.open = /*controlsOpen*/ ctx[8];
			}

			if (/*error*/ ctx[12]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_7(ctx);
					if_block1.c();
					if_block1.m(t9.parentNode, t9);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block2) {
				if_block2.p(ctx, dirty);
			} else {
				if (if_block2) if_block2.d(1);
				if_block2 = current_block_type && current_block_type(ctx);

				if (if_block2) {
					if_block2.c();
					if_block2.m(if_block2_anchor.parentNode, if_block2_anchor);
				}
			}
		},
		d(detaching) {
			if (detaching) {
				detach(details);
				detach(t8);
				detach(t9);
				detach(if_block2_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d(detaching);

			if (if_block2) {
				if_block2.d(detaching);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (14:12) {#if race}
function create_if_block_8(ctx) {
	let div0;
	let span0;
	let b;
	let t0_value = /*visibleBoats*/ ctx[9].length + "";
	let t0;
	let t1;
	let t2;
	let span1;
	let t3;
	let t4_value = ageLabel(/*race*/ ctx[0].fetched_at, /*now*/ ctx[13]) + "";
	let t4;
	let t5;
	let div1;
	let label0;
	let t6;
	let select;
	let option0;
	let option1;
	let option2;
	let option3;
	let t11;
	let label1;
	let input0;
	let t12;
	let t13;
	let p;
	let span2;
	let t14;
	let span3;
	let t15;
	let br;
	let t16;

	let t17_value = (/*projectionCount*/ ctx[14]
	? 'Ghost boats continue at their last measured speed and course.'
	: 'Estimates appear after a moving boat’s latest GPS fix.') + "";

	let t17;
	let t18;
	let div2;
	let input1;
	let button0;
	let button1;
	let mounted;
	let dispose;

	return {
		c() {
			div0 = element("div");
			span0 = element("span");
			b = element("b");
			t0 = text(t0_value);
			t1 = text(" boats on map");
			t2 = space();
			span1 = element("span");
			t3 = text("Updated ");
			t4 = text(t4_value);
			t5 = space();
			div1 = element("div");
			label0 = element("label");
			t6 = text("Tracks ");
			select = element("select");
			option0 = element("option");
			option0.textContent = "Full history";
			option1 = element("option");
			option1.textContent = "Last 7 days";
			option2 = element("option");
			option2.textContent = "Last 24 hours";
			option3 = element("option");
			option3.textContent = "Off";
			t11 = space();
			label1 = element("label");
			input0 = element("input");
			t12 = text(" Reference boats");
			t13 = space();
			p = element("p");
			span2 = element("span");
			t14 = text(" GPS track ");
			span3 = element("span");
			t15 = text(" Estimated at slider time");
			br = element("br");
			t16 = space();
			t17 = text(t17_value);
			t18 = space();
			div2 = element("div");
			input1 = element("input");
			button0 = element("button");
			button0.textContent = "All";
			button1 = element("button");
			button1.textContent = "None";
			attr(b, "class", "svelte-5s5d93");
			attr(span1, "class", "svelte-5s5d93");
			toggle_class(span1, "warning", /*now*/ ctx[13] - Date.parse(/*race*/ ctx[0].fetched_at) > 1800000);
			attr(div0, "class", "summary svelte-5s5d93");
			option0.__value = "all";
			set_input_value(option0, option0.__value);
			option1.__value = "168";
			set_input_value(option1, option1.__value);
			option2.__value = "24";
			set_input_value(option2, option2.__value);
			option3.__value = "none";
			set_input_value(option3, option3.__value);
			attr(select, "class", "svelte-5s5d93");
			if (/*trackWindow*/ ctx[5] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[29].call(select));
			attr(input0, "type", "checkbox");
			attr(input0, "class", "svelte-5s5d93");
			attr(div1, "class", "filters svelte-5s5d93");
			attr(span2, "class", "line-key svelte-5s5d93");
			attr(span3, "class", "line-key dashed svelte-5s5d93");
			attr(p, "class", "hint svelte-5s5d93");
			attr(input1, "type", "text");
			attr(input1, "aria-label", "Search competitors");
			attr(input1, "placeholder", "Find a skipper or boat");
			attr(input1, "class", "svelte-5s5d93");
			attr(button0, "class", "svelte-5s5d93");
			attr(button1, "class", "svelte-5s5d93");
			attr(div2, "class", "search-row svelte-5s5d93");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, span0);
			append(span0, b);
			append(b, t0);
			append(span0, t1);
			append(div0, t2);
			append(div0, span1);
			append(span1, t3);
			append(span1, t4);
			insert(target, t5, anchor);
			insert(target, div1, anchor);
			append(div1, label0);
			append(label0, t6);
			append(label0, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			append(select, option3);
			select_option(select, /*trackWindow*/ ctx[5], true);
			append(div1, t11);
			append(div1, label1);
			append(label1, input0);
			input0.checked = /*showReferences*/ ctx[6];
			append(label1, t12);
			insert(target, t13, anchor);
			insert(target, p, anchor);
			append(p, span2);
			append(p, t14);
			append(p, span3);
			append(p, t15);
			append(p, br);
			append(p, t16);
			append(p, t17);
			insert(target, t18, anchor);
			insert(target, div2, anchor);
			append(div2, input1);
			set_input_value(input1, /*search*/ ctx[4]);
			append(div2, button0);
			append(div2, button1);

			if (!mounted) {
				dispose = [
					listen(select, "change", /*select_change_handler*/ ctx[29]),
					listen(input0, "change", /*input0_change_handler*/ ctx[30]),
					listen(input1, "input", /*input1_input_handler*/ ctx[31]),
					listen(button0, "click", /*click_handler_2*/ ctx[32]),
					listen(button1, "click", /*click_handler_3*/ ctx[33])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*visibleBoats*/ 512 && t0_value !== (t0_value = /*visibleBoats*/ ctx[9].length + "")) set_data(t0, t0_value);
			if (dirty[0] & /*race, now*/ 8193 && t4_value !== (t4_value = ageLabel(/*race*/ ctx[0].fetched_at, /*now*/ ctx[13]) + "")) set_data(t4, t4_value);

			if (dirty[0] & /*now, race*/ 8193) {
				toggle_class(span1, "warning", /*now*/ ctx[13] - Date.parse(/*race*/ ctx[0].fetched_at) > 1800000);
			}

			if (dirty[0] & /*trackWindow*/ 32) {
				select_option(select, /*trackWindow*/ ctx[5]);
			}

			if (dirty[0] & /*showReferences*/ 64) {
				input0.checked = /*showReferences*/ ctx[6];
			}

			if (dirty[0] & /*projectionCount*/ 16384 && t17_value !== (t17_value = (/*projectionCount*/ ctx[14]
			? 'Ghost boats continue at their last measured speed and course.'
			: 'Estimates appear after a moving boat’s latest GPS fix.') + "")) set_data(t17, t17_value);

			if (dirty[0] & /*search*/ 16 && input1.value !== /*search*/ ctx[4]) {
				set_input_value(input1, /*search*/ ctx[4]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t5);
				detach(div1);
				detach(t13);
				detach(p);
				detach(t18);
				detach(div2);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

// (28:8) {#if error}
function create_if_block_7(ctx) {
	let p;
	let t0;

	let t1_value = (/*race*/ ctx[0]
	? ' Showing the last successful load.'
	: '') + "";

	let t1;

	return {
		c() {
			p = element("p");
			t0 = text(/*error*/ ctx[12]);
			t1 = text(t1_value);
			attr(p, "class", "error svelte-5s5d93");
			attr(p, "role", "alert");
		},
		m(target, anchor) {
			insert(target, p, anchor);
			append(p, t0);
			append(p, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 4096) set_data(t0, /*error*/ ctx[12]);

			if (dirty[0] & /*race*/ 1 && t1_value !== (t1_value = (/*race*/ ctx[0]
			? ' Showing the last successful load.'
			: '') + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p);
			}
		}
	};
}

// (45:25) 
function create_if_block_6(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Loading competitor positions and historical tracks…";
			attr(p, "class", "hint svelte-5s5d93");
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

// (29:8) {#if race}
function create_if_block_1(ctx) {
	let t;
	let div;
	let each_blocks = [];
	let each_1_lookup = new Map();
	let if_block = /*race*/ ctx[0].standingsUnavailable && create_if_block_5();
	let each_value = ensure_array_like(/*listedBoats*/ ctx[15]);
	const get_key = ctx => /*boat*/ ctx[52].tracker_id;

	for (let i = 0; i < each_value.length; i += 1) {
		let child_ctx = get_each_context(ctx, each_value, i);
		let key = get_key(child_ctx);
		each_1_lookup.set(key, each_blocks[i] = create_each_block(key, child_ctx));
	}

	return {
		c() {
			if (if_block) if_block.c();
			t = space();
			div = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div, "class", "boats svelte-5s5d93");
		},
		m(target, anchor) {
			if (if_block) if_block.m(target, anchor);
			insert(target, t, anchor);
			insert(target, div, anchor);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div, null);
				}
			}
		},
		p(ctx, dirty) {
			if (/*race*/ ctx[0].standingsUnavailable) {
				if (if_block) ; else {
					if_block = create_if_block_5();
					if_block.c();
					if_block.m(t.parentNode, t);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*selectedId, listedBoats, favorites, now, toggleFavorite, focusBoat, enabled, toggleBoat*/ 1286158) {
				each_value = ensure_array_like(/*listedBoats*/ ctx[15]);
				each_blocks = update_keyed_each(each_blocks, dirty, get_key, 1, ctx, each_value, each_1_lookup, div, destroy_block, create_each_block, null, get_each_context);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t);
				detach(div);
			}

			if (if_block) if_block.d(detaching);

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].d();
			}
		}
	};
}

// (30:12) {#if race.standingsUnavailable}
function create_if_block_5(ctx) {
	let p;

	return {
		c() {
			p = element("p");
			p.textContent = "Standings unavailable for this update.";
			attr(p, "class", "hint svelte-5s5d93");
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

// (36:50) {#if boat.standing}
function create_if_block_4(ctx) {
	let span;
	let t0;
	let t1_value = /*boat*/ ctx[52].standing.rank + "";
	let t1;
	let span_title_value;

	return {
		c() {
			span = element("span");
			t0 = text("#");
			t1 = text(t1_value);
			attr(span, "class", "rank svelte-5s5d93");
			attr(span, "title", span_title_value = /*boat*/ ctx[52].standing.className);
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*listedBoats*/ 32768 && t1_value !== (t1_value = /*boat*/ ctx[52].standing.rank + "")) set_data(t1, t1_value);

			if (dirty[0] & /*listedBoats*/ 32768 && span_title_value !== (span_title_value = /*boat*/ ctx[52].standing.className)) {
				attr(span, "title", span_title_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (37:141) {#if boat.standing && boat.standing.className !== 'All Boats'}
function create_if_block_3(ctx) {
	let t0;
	let t1_value = /*boat*/ ctx[52].standing.className + "";
	let t1;

	return {
		c() {
			t0 = text("· ");
			t1 = text(t1_value);
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*listedBoats*/ 32768 && t1_value !== (t1_value = /*boat*/ ctx[52].standing.className + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (38:28) {#if boat.standing?.remainingNm !== undefined}
function create_if_block_2(ctx) {
	let span;
	let t0_value = /*boat*/ ctx[52].standing.remainingNm.toLocaleString('en', { maximumFractionDigits: 0 }) + "";
	let t0;
	let t1;

	return {
		c() {
			span = element("span");
			t0 = text(t0_value);
			t1 = text(" nm to finish");
			attr(span, "class", "distance svelte-5s5d93");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*listedBoats*/ 32768 && t0_value !== (t0_value = /*boat*/ ctx[52].standing.remainingNm.toLocaleString('en', { maximumFractionDigits: 0 }) + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (32:16) {#each listedBoats as boat (boat.tracker_id)}
function create_each_block(key_1, ctx) {
	let div;
	let input;
	let input_aria_label_value;
	let input_checked_value;
	let t0;
	let button0;
	let span1;
	let span0;
	let t1_value = /*boat*/ ctx[52].name + "";
	let t1;
	let t2;
	let span2;
	let t3_value = (/*boat*/ ctx[52].boat_name || 'Historical reference') + "";
	let t3;

	let t4_value = (/*boat*/ ctx[52].status === 'RETIRED'
	? ' · retired'
	: '') + "";

	let t4;
	let t5;
	let button0_disabled_value;
	let t6;
	let button1;

	let t7_value = (/*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id]
	? '★'
	: '☆') + "";

	let t7;
	let button1_aria_label_value;
	let button1_aria_pressed_value;
	let button1_title_value;
	let t8;
	let span3;

	let t9_value = (/*boat*/ ctx[52].latest_position
	? ageLabel(/*boat*/ ctx[52].latest_position.timestamp, /*now*/ ctx[13])
	: 'No fix') + "";

	let t9;
	let t10;
	let mounted;
	let dispose;

	function change_handler(...args) {
		return /*change_handler*/ ctx[35](/*boat*/ ctx[52], ...args);
	}

	let if_block0 = /*boat*/ ctx[52].standing && create_if_block_4(ctx);
	let if_block1 = /*boat*/ ctx[52].standing && /*boat*/ ctx[52].standing.className !== 'All Boats' && create_if_block_3(ctx);
	let if_block2 = /*boat*/ ctx[52].standing?.remainingNm !== undefined && create_if_block_2(ctx);

	function click_handler_4() {
		return /*click_handler_4*/ ctx[36](/*boat*/ ctx[52]);
	}

	function click_handler_5() {
		return /*click_handler_5*/ ctx[37](/*boat*/ ctx[52]);
	}

	return {
		key: key_1,
		first: null,
		c() {
			div = element("div");
			input = element("input");
			t0 = space();
			button0 = element("button");
			span1 = element("span");
			if (if_block0) if_block0.c();
			span0 = element("span");
			t1 = text(t1_value);
			t2 = space();
			span2 = element("span");
			t3 = text(t3_value);
			t4 = text(t4_value);
			if (if_block1) if_block1.c();
			t5 = space();
			if (if_block2) if_block2.c();
			t6 = space();
			button1 = element("button");
			t7 = text(t7_value);
			t8 = space();
			span3 = element("span");
			t9 = text(t9_value);
			t10 = space();
			attr(input, "type", "checkbox");
			attr(input, "aria-label", input_aria_label_value = 'Show ' + /*boat*/ ctx[52].name);
			input.checked = input_checked_value = /*enabled*/ ctx[1][/*boat*/ ctx[52].tracker_id] !== false;
			attr(input, "class", "svelte-5s5d93");
			attr(span0, "class", "boat-name svelte-5s5d93");
			attr(span1, "class", "skipper svelte-5s5d93");
			attr(span2, "class", "boat-meta svelte-5s5d93");
			attr(button0, "class", "boat-info svelte-5s5d93");
			button0.disabled = button0_disabled_value = !/*boat*/ ctx[52].latest_position;
			attr(button1, "class", "favorite-toggle svelte-5s5d93");
			attr(button1, "aria-label", button1_aria_label_value = 'Favorite ' + /*boat*/ ctx[52].name);
			attr(button1, "aria-pressed", button1_aria_pressed_value = /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true);

			attr(button1, "title", button1_title_value = /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id]
			? 'Remove from favorites'
			: 'Add to favorites');

			toggle_class(button1, "checked", /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true);
			attr(span3, "class", "age svelte-5s5d93");
			toggle_class(span3, "warning", /*boat*/ ctx[52].latest_position && /*now*/ ctx[13] - Date.parse(/*boat*/ ctx[52].latest_position.timestamp) > 28800000);
			attr(div, "class", "boat svelte-5s5d93");
			toggle_class(div, "selected", /*selectedId*/ ctx[3] === /*boat*/ ctx[52].tracker_id);
			toggle_class(div, "favorite", /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true);
			set_style(div, "--boat-color", colorFor(/*boat*/ ctx[52]));
			this.first = div;
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, input);
			append(div, t0);
			append(div, button0);
			append(button0, span1);
			if (if_block0) if_block0.m(span1, null);
			append(span1, span0);
			append(span0, t1);
			append(button0, t2);
			append(button0, span2);
			append(span2, t3);
			append(span2, t4);
			if (if_block1) if_block1.m(span2, null);
			append(button0, t5);
			if (if_block2) if_block2.m(button0, null);
			append(div, t6);
			append(div, button1);
			append(button1, t7);
			append(div, t8);
			append(div, span3);
			append(span3, t9);
			append(div, t10);

			if (!mounted) {
				dispose = [
					listen(input, "change", change_handler),
					listen(button0, "click", click_handler_4),
					listen(button1, "click", click_handler_5)
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;

			if (dirty[0] & /*listedBoats*/ 32768 && input_aria_label_value !== (input_aria_label_value = 'Show ' + /*boat*/ ctx[52].name)) {
				attr(input, "aria-label", input_aria_label_value);
			}

			if (dirty[0] & /*enabled, listedBoats*/ 32770 && input_checked_value !== (input_checked_value = /*enabled*/ ctx[1][/*boat*/ ctx[52].tracker_id] !== false)) {
				input.checked = input_checked_value;
			}

			if (/*boat*/ ctx[52].standing) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_4(ctx);
					if_block0.c();
					if_block0.m(span1, span0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*listedBoats*/ 32768 && t1_value !== (t1_value = /*boat*/ ctx[52].name + "")) set_data(t1, t1_value);
			if (dirty[0] & /*listedBoats*/ 32768 && t3_value !== (t3_value = (/*boat*/ ctx[52].boat_name || 'Historical reference') + "")) set_data(t3, t3_value);

			if (dirty[0] & /*listedBoats*/ 32768 && t4_value !== (t4_value = (/*boat*/ ctx[52].status === 'RETIRED'
			? ' · retired'
			: '') + "")) set_data(t4, t4_value);

			if (/*boat*/ ctx[52].standing && /*boat*/ ctx[52].standing.className !== 'All Boats') {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_3(ctx);
					if_block1.c();
					if_block1.m(span2, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*boat*/ ctx[52].standing?.remainingNm !== undefined) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_2(ctx);
					if_block2.c();
					if_block2.m(button0, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*listedBoats*/ 32768 && button0_disabled_value !== (button0_disabled_value = !/*boat*/ ctx[52].latest_position)) {
				button0.disabled = button0_disabled_value;
			}

			if (dirty[0] & /*favorites, listedBoats*/ 32772 && t7_value !== (t7_value = (/*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id]
			? '★'
			: '☆') + "")) set_data(t7, t7_value);

			if (dirty[0] & /*listedBoats*/ 32768 && button1_aria_label_value !== (button1_aria_label_value = 'Favorite ' + /*boat*/ ctx[52].name)) {
				attr(button1, "aria-label", button1_aria_label_value);
			}

			if (dirty[0] & /*favorites, listedBoats*/ 32772 && button1_aria_pressed_value !== (button1_aria_pressed_value = /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true)) {
				attr(button1, "aria-pressed", button1_aria_pressed_value);
			}

			if (dirty[0] & /*favorites, listedBoats*/ 32772 && button1_title_value !== (button1_title_value = /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id]
			? 'Remove from favorites'
			: 'Add to favorites')) {
				attr(button1, "title", button1_title_value);
			}

			if (dirty[0] & /*favorites, listedBoats*/ 32772) {
				toggle_class(button1, "checked", /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true);
			}

			if (dirty[0] & /*listedBoats, now*/ 40960 && t9_value !== (t9_value = (/*boat*/ ctx[52].latest_position
			? ageLabel(/*boat*/ ctx[52].latest_position.timestamp, /*now*/ ctx[13])
			: 'No fix') + "")) set_data(t9, t9_value);

			if (dirty[0] & /*listedBoats, now*/ 40960) {
				toggle_class(span3, "warning", /*boat*/ ctx[52].latest_position && /*now*/ ctx[13] - Date.parse(/*boat*/ ctx[52].latest_position.timestamp) > 28800000);
			}

			if (dirty[0] & /*selectedId, listedBoats*/ 32776) {
				toggle_class(div, "selected", /*selectedId*/ ctx[3] === /*boat*/ ctx[52].tracker_id);
			}

			if (dirty[0] & /*favorites, listedBoats*/ 32772) {
				toggle_class(div, "favorite", /*favorites*/ ctx[2][/*boat*/ ctx[52].tracker_id] === true);
			}

			if (dirty[0] & /*listedBoats*/ 32768) {
				set_style(div, "--boat-color", colorFor(/*boat*/ ctx[52]));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment(ctx) {
	let section;
	let header;
	let div;
	let t3;
	let button;
	let t4_value = (/*collapsed*/ ctx[10] ? '+' : '−') + "";
	let t4;
	let button_aria_label_value;
	let t5;
	let mounted;
	let dispose;
	let if_block = !/*collapsed*/ ctx[10] && create_if_block(ctx);

	return {
		c() {
			section = element("section");
			header = element("header");
			div = element("div");
			div.innerHTML = `<span class="eyebrow svelte-5s5d93">GOLDEN GLOBE RACE</span><h2 class="svelte-5s5d93">Alone around the world <span class="svelte-5s5d93">2026</span></h2>`;
			t3 = space();
			button = element("button");
			t4 = text(t4_value);
			t5 = space();
			if (if_block) if_block.c();
			attr(button, "class", "collapse svelte-5s5d93");

			attr(button, "aria-label", button_aria_label_value = /*collapsed*/ ctx[10]
			? 'Expand tracker'
			: 'Collapse tracker');

			attr(header, "class", "svelte-5s5d93");
			attr(section, "class", "ggr-panel svelte-5s5d93");
			attr(section, "aria-label", "Golden Globe Race tracker");
		},
		m(target, anchor) {
			insert(target, section, anchor);
			append(section, header);
			append(header, div);
			append(header, t3);
			append(header, button);
			append(button, t4);
			append(section, t5);
			if (if_block) if_block.m(section, null);

			if (!mounted) {
				dispose = listen(button, "click", /*click_handler*/ ctx[26]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*collapsed*/ 1024 && t4_value !== (t4_value = (/*collapsed*/ ctx[10] ? '+' : '−') + "")) set_data(t4, t4_value);

			if (dirty[0] & /*collapsed*/ 1024 && button_aria_label_value !== (button_aria_label_value = /*collapsed*/ ctx[10]
			? 'Expand tracker'
			: 'Collapse tracker')) {
				attr(button, "aria-label", button_aria_label_value);
			}

			if (!/*collapsed*/ ctx[10]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block(ctx);
					if_block.c();
					if_block.m(section, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(section);
			}

			if (if_block) if_block.d();
			mounted = false;
			dispose();
		}
	};
}

const storageKey = 'ggr2026-tracker-v1';

function savePreferences(boats, tracks, references, auto, starred, open) {
	try {
		localStorage.setItem(storageKey, JSON.stringify({
			enabled: boats,
			trackWindow: tracks,
			showReferences: references,
			autoRefresh: auto,
			favorites: starred,
			controlsOpen: open
		}));
	} catch {
		
	}
}

function boatIcon(name, color, favorite, bearing) {
	const size = favorite ? 38 : 28;

	return L.divIcon({
		className: favorite
		? 'ggr-marker ggr-favorite-marker'
		: 'ggr-marker',
		iconSize: [size, size],
		iconAnchor: [size / 2, size / 2],
		html: `<div title="${name}" style="width:${size}px;height:${size}px;filter:drop-shadow(0 ${favorite ? '2px 4px' : '1px 2px'} #000)"><svg viewBox="0 0 28 28" style="width:${size}px;height:${size}px;transform:rotate(${bearing}deg)"><path d="M14 2 Q24 17 20 25 L8 25 Q4 17 14 2Z" fill="${color}" stroke="white" stroke-width="${favorite ? 2.4 : 1.6}"/><path d="M14 8V20" stroke="#122634" stroke-width="1.8"/></svg></div>`
	});
}

function instance($$self, $$props, $$invalidate) {
	let race = null;
	let enabled = {};
	let favorites = {};
	let selectedId = '';
	let search = '';
	let trackWindow = '168';
	let showReferences = false;
	let autoRefresh = true;
	let collapsed = false;
	let controlsOpen = false;
	let loading = false;
	let error = '';
	let now = Date.now();
	let active = false;
	let ready = false;
	let firstFit = true;
	let request = null;
	let interval;
	let layers = [];
	let forecastTime = NaN;
	let projectionLayers = [];
	let projectionCount = 0;
	let popup = null;
	let allBoats = [];
	let visibleBoats = [];
	let listedBoats = [];

	function clearPopup() {
		const current = popup;
		popup = null;
		if (current?.isOpen()) current.remove();
	}

	function dismissPopupOutside(event) {
		if (popup?.isOpen() && !event.composedPath().includes(popup.getElement())) clearPopup();
	}

	function clearLayers() {
		clearPopup();
		for (const layer of layers) map.removeLayer(layer);
		layers = [];
	}

	function draw(boats, windowHours, focusId, starred) {
		clearLayers();
		const drawOrder = [...boats].sort((a, b) => Number(starred[a.tracker_id] === true) - Number(starred[b.tracker_id] === true));

		for (const boat of drawOrder) {
			const position = boat.latest_position;
			const color = colorFor(boat);
			const favorite = starred[boat.tracker_id] === true;

			if (windowHours !== 'none') {
				const cutoff = windowHours === 'all'
				? -Infinity
				: Date.parse(position.timestamp) - Number(windowHours) * 3600000;

				for (const segment of splitTrack(boat.track.filter(point => Date.parse(point.timestamp) >= cutoff))) {
					const line = new L.Polyline(segment,
					{
							color,
							weight: (favorite ? 4 : 2) + (boat.tracker_id === focusId ? 2 : 0),
							opacity: favorite ? 1 : 0.8
						}).addTo(map);

					layers.push(line);
				}
			}

			const nav = navigation(boat);
			const name = escapeHtml(boat.name);
			const icon = boatIcon(name, color, favorite, nav?.bearing || 0);
			const marker = new L.Marker([position.latitude, position.longitude], { icon, zIndexOffset: favorite ? 10000 : 0 }).addTo(map);
			marker.on('click', () => focusBoat(boat));
			layers.push(marker);
		}
	}

	function clearProjections() {
		for (const layer of projectionLayers) map.removeLayer(layer);
		projectionLayers = [];
	}

	function drawProjections(boats, data, time, starred) {
		clearProjections();
		let count = 0;

		for (const boat of boats) {
			if (!data?.competitors.includes(boat) || !boat.latest_position) continue;
			const motion = navigation(boat);
			const estimate = projectedFix(boat, time, motion);
			if (!estimate || !motion) continue;
			const color = colorFor(boat);
			const favorite = starred[boat.tracker_id] === true;

			for (const points of splitTrack([boat.latest_position, estimate])) {
				projectionLayers.push(new L.Polyline(points,
				{
						color,
						dashArray: '5 6',
						weight: favorite ? 4 : 2,
						opacity: 0.8,
						interactive: false
					}).addTo(map));
			}

			const label = boat.name + ' · estimated ' + utcLabel(estimate.timestamp);
			const icon = boatIcon(escapeHtml(label), color, favorite, motion.bearing);

			projectionLayers.push(new L.Marker([estimate.latitude, estimate.longitude],
			{
					icon,
					title: label,
					alt: label,
					opacity: 0.5,
					zIndexOffset: -1e4,
					interactive: false,
					keyboard: false
				}).addTo(map));

			count++;
		}

		return count;
	}

	function updateForecastTime(time) {
		$$invalidate(24, forecastTime = time);
	}

	function toggleBoat(id, checked) {
		$$invalidate(1, enabled = { ...enabled, [id]: checked });
		if (!checked && selectedId === id) $$invalidate(3, selectedId = '');
	}

	function toggleFavorite(id) {
		$$invalidate(2, favorites = {
			...favorites,
			[id]: favorites[id] !== true
		});
	}

	function setAll(value) {
		$$invalidate(1, enabled = {
			...enabled,
			...Object.fromEntries(allBoats.map(boat => [boat.tracker_id, value]))
		});

		if (!value) $$invalidate(3, selectedId = '');
	}

	function fitFleet() {
		const points = (race?.competitors || []).filter(boat => enabled[boat.tracker_id] !== false && boat.status !== 'RETIRED' && boat.latest_position).map(boat => [boat.latest_position.latitude, boat.latest_position.longitude]);
		if (points.length) map.fitBounds(points, { padding: [55, 55], maxZoom: 7 });
	}

	function focusBoat(boat) {
		if (!boat.latest_position) return;
		$$invalidate(1, enabled = { ...enabled, [boat.tracker_id]: true });
		$$invalidate(3, selectedId = boat.tracker_id);
		const p = boat.latest_position;
		map.panTo([p.latitude, p.longitude]);

		queueMicrotask(() => {
			if (!active) return;
			const nav = navigation(boat);

			const html = `<div style="min-width:210px;line-height:1.6"><strong>${escapeHtml(boat.name)}</strong><br>${escapeHtml(boat.boat_name || 'Historical reference')}<br>${utcLabel(p.timestamp)}<br>${p.latitude.toFixed(5)}°, ${p.longitude.toFixed(5)}°${nav
			? `<br>Average ${nav.speed.toFixed(1)} kn · course ${Math.round(nav.bearing)}° over ${nav.hours.toFixed(1)}h`
			: ''}</div>`;

			clearPopup();

			const stats = boat.standing
			? standingLines(boat.standing).map(escapeHtml).join('<br>')
			: '';

			popup = new L.Popup({ closeOnClick: true }).setLatLng([p.latitude, p.longitude]).setContent(stats
			? html + '<div style="margin-top:6px">' + stats + '</div>'
			: html).openOn(map);
		});
	}

	async function refresh() {
		if (loading || !active) return;
		$$invalidate(11, loading = true);
		$$invalidate(12, error = '');
		request = new AbortController();
		const timeout = setTimeout(() => request?.abort(), 25000);

		try {
			const result = validateRace(await fetchYbRace(request.signal));
			if (!active) return;
			$$invalidate(0, race = result);
			$$invalidate(13, now = Date.now());

			if (firstFit) {
				firstFit = false;
				queueMicrotask(fitFleet);
			}
		} catch(reason) {
			if (active) $$invalidate(12, error = reason instanceof Error && reason.name !== 'AbortError'
			? reason.message
			: 'Data request timed out.');
		} finally {
			clearTimeout(timeout);
			request?.abort();
			request = null;
			$$invalidate(11, loading = false);
		}
	}

	const onopen = () => {
		if (active && !race) void refresh();
	};

	onMount(() => {
		active = true;
		$$invalidate(24, forecastTime = store.get('timestamp'));
		store.on('timestamp', updateForecastTime);
		document.addEventListener('click', dismissPopupOutside, true);

		try {
			const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
			$$invalidate(1, enabled = saved.enabled || {});

			if (saved.favorites && typeof saved.favorites === 'object' && !Array.isArray(saved.favorites)) {
				$$invalidate(2, favorites = Object.fromEntries(Object.entries(saved.favorites).filter(([,value]) => value === true).map(([id]) => [id, true])));
			}

			$$invalidate(5, trackWindow = ['all', '168', '24', 'none'].includes(saved.trackWindow)
			? saved.trackWindow
			: '168');

			$$invalidate(6, showReferences = saved.showReferences === true);
			$$invalidate(7, autoRefresh = saved.autoRefresh !== false);
			$$invalidate(8, controlsOpen = saved.controlsOpen === true);
		} catch {
			
		}

		$$invalidate(23, ready = true);
		void refresh();
		let ticks = 0;

		interval = setInterval(
			() => {
				$$invalidate(13, now = Date.now());
				if (++ticks % 10 === 0 && autoRefresh) void refresh();
			},
			60000
		);
	});

	onDestroy(() => {
		store.off('timestamp', updateForecastTime);
		clearProjections();
		active = false;
		$$invalidate(23, ready = false);
		document.removeEventListener('click', dismissPopupOutside, true);
		clearInterval(interval);
		request?.abort();
		clearLayers();
	});

	const click_handler = () => $$invalidate(10, collapsed = !collapsed);
	const click_handler_1 = () => refresh();

	function input_change_handler() {
		autoRefresh = this.checked;
		$$invalidate(7, autoRefresh);
	}

	function select_change_handler() {
		trackWindow = select_value(this);
		$$invalidate(5, trackWindow);
	}

	function input0_change_handler() {
		showReferences = this.checked;
		$$invalidate(6, showReferences);
	}

	function input1_input_handler() {
		search = this.value;
		$$invalidate(4, search);
	}

	const click_handler_2 = () => setAll(true);
	const click_handler_3 = () => setAll(false);

	function details_toggle_handler() {
		controlsOpen = this.open;
		$$invalidate(8, controlsOpen);
	}

	const change_handler = (boat, event) => toggleBoat(boat.tracker_id, event.currentTarget.checked);
	const click_handler_4 = boat => focusBoat(boat);
	const click_handler_5 = boat => toggleFavorite(boat.tracker_id);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*race, showReferences*/ 65) {
			$$invalidate(25, allBoats = race
			? [...race.competitors, ...showReferences ? race.reference_boats : []]
			: []);
		}

		if ($$self.$$.dirty[0] & /*allBoats, enabled*/ 33554434) {
			$$invalidate(9, visibleBoats = allBoats.filter(boat => enabled[boat.tracker_id] !== false && boat.latest_position));
		}

		if ($$self.$$.dirty[0] & /*allBoats, search, favorites*/ 33554452) {
			$$invalidate(15, listedBoats = allBoats.filter(boat => `${boat.name} ${boat.boat_name || ''}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => Number(favorites[b.tracker_id] === true) - Number(favorites[a.tracker_id] === true) || Number(!!b.standing) - Number(!!a.standing) || Number(b.standing?.className === 'All Boats') - Number(a.standing?.className === 'All Boats') || (a.standing?.className || '').localeCompare(b.standing?.className || '') || (a.standing?.rank || 0) - (b.standing?.rank || 0)));
		}

		if ($$self.$$.dirty[0] & /*ready, visibleBoats, trackWindow, selectedId, favorites*/ 8389164) {
			if (ready) draw(visibleBoats, trackWindow, selectedId, favorites);
		}

		if ($$self.$$.dirty[0] & /*ready, visibleBoats, race, forecastTime, favorites*/ 25166341) {
			if (ready) $$invalidate(14, projectionCount = drawProjections(visibleBoats, race, forecastTime, favorites));
		}

		if ($$self.$$.dirty[0] & /*ready, enabled, trackWindow, showReferences, autoRefresh, favorites, controlsOpen*/ 8389094) {
			if (ready) savePreferences(enabled, trackWindow, showReferences, autoRefresh, favorites, controlsOpen);
		}
	};

	return [
		race,
		enabled,
		favorites,
		selectedId,
		search,
		trackWindow,
		showReferences,
		autoRefresh,
		controlsOpen,
		visibleBoats,
		collapsed,
		loading,
		error,
		now,
		projectionCount,
		listedBoats,
		toggleBoat,
		toggleFavorite,
		setAll,
		fitFleet,
		focusBoat,
		refresh,
		onopen,
		ready,
		forecastTime,
		allBoats,
		click_handler,
		click_handler_1,
		input_change_handler,
		select_change_handler,
		input0_change_handler,
		input1_input_handler,
		click_handler_2,
		click_handler_3,
		details_toggle_handler,
		change_handler,
		click_handler_4,
		click_handler_5
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 22 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[22];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
