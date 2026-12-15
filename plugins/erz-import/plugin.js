const __pluginConfig =  {
  "name": "windy-plugin-erz-import",
  "version": "1.1.1",
  "title": "ERZ routing import",
  "icon": "⛵",
  "description": "Imports an ERZ sailing weather-routing file and moves the boat along the route in sync with the forecast timeline.",
  "author": "Rastislav Pecena",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/erz-import",
  "private": false,
  "built": 1792673278968,
  "builtReadable": "2026-10-22T12:47:58.968Z",
  "screenshot": "screenshot.png"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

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

function subscribe(store, ...callbacks) {
	if (store == null) {
		for (const callback of callbacks) {
			callback(undefined);
		}
		return noop;
	}
	const unsub = store.subscribe(...callbacks);
	return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
}

/** @returns {void} */
function component_subscribe(component, store, callback) {
	component.$$.on_destroy.push(subscribe(store, callback));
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
 * @returns {(event: any) => any} */
function prevent_default(fn) {
	return function (event) {
		event.preventDefault();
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
 * @type {Outro}
 */
let outros;

/**
 * @returns {void} */
function group_outros() {
	outros = {
		r: 0,
		c: [],
		p: outros // parent group
	};
}

/**
 * @returns {void} */
function check_outros() {
	if (!outros.r) {
		run_all(outros.c);
	}
	outros = outros.p;
}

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
			if (callback) {
				if (detach) block.d(1);
				callback();
			}
		});
		block.o(local);
	} else if (callback) {
		callback();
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

/* src/components/DropZone.svelte generated by Svelte v4.2.20 */

function add_css$2(target) {
	append_styles(target, "svelte-fb8nn", ".erz-drop.svelte-fb8nn.svelte-fb8nn{display:flex;flex-direction:column;align-items:center;gap:10px;padding:26px 16px;border:2px dashed rgba(255, 255, 255, 0.35);border-radius:8px;text-align:center;transition:border-color 0.15s, background-color 0.15s}.erz-drop--over.svelte-fb8nn.svelte-fb8nn{border-color:#ff8c00;background-color:rgba(255, 140, 0, 0.12)}.erz-drop__icon.svelte-fb8nn.svelte-fb8nn{font-size:28px;line-height:1}.erz-drop__hint.svelte-fb8nn.svelte-fb8nn{opacity:0.75}.erz-drop.svelte-fb8nn input.svelte-fb8nn{display:none}");
}

function create_fragment$2(ctx) {
	let div2;
	let div0;
	let t1;
	let div1;
	let t3;
	let label;
	let t4;
	let input;
	let mounted;
	let dispose;

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			div0.textContent = "⛵";
			t1 = space();
			div1 = element("div");
			div1.textContent = "Drop an ERZ routing file here";
			t3 = space();
			label = element("label");
			t4 = text("Choose file\n        \n        ");
			input = element("input");
			attr(div0, "class", "erz-drop__icon svelte-fb8nn");
			attr(div1, "class", "erz-drop__hint svelte-fb8nn");
			attr(input, "type", "file");
			attr(input, "class", "svelte-fb8nn");
			attr(label, "class", "button button--variant-orange size-s");
			attr(div2, "class", "erz-drop svelte-fb8nn");
			attr(div2, "role", "region");
			attr(div2, "aria-label", "ERZ file drop area");
			toggle_class(div2, "erz-drop--over", /*isOver*/ ctx[0]);
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
			append(div2, t3);
			append(div2, label);
			append(label, t4);
			append(label, input);

			if (!mounted) {
				dispose = [
					listen(input, "change", /*handleSelect*/ ctx[2]),
					listen(div2, "dragover", prevent_default(/*dragover_handler*/ ctx[4])),
					listen(div2, "dragleave", /*dragleave_handler*/ ctx[5]),
					listen(div2, "drop", prevent_default(/*handleDrop*/ ctx[1]))
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (dirty & /*isOver*/ 1) {
				toggle_class(div2, "erz-drop--over", /*isOver*/ ctx[0]);
			}
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(div2);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function instance$2($$self, $$props, $$invalidate) {
	let { onFile } = $$props;
	let isOver = false;

	const handleDrop = event => {
		$$invalidate(0, isOver = false);
		const file = event.dataTransfer?.files?.[0];

		if (file) {
			onFile(file);
		}
	};

	const handleSelect = event => {
		const input = event.currentTarget;
		const file = input.files?.[0];

		if (file) {
			onFile(file);
		}

		input.value = '';
	};

	const dragover_handler = () => $$invalidate(0, isOver = true);
	const dragleave_handler = () => $$invalidate(0, isOver = false);

	$$self.$$set = $$props => {
		if ('onFile' in $$props) $$invalidate(3, onFile = $$props.onFile);
	};

	return [isOver, handleDrop, handleSelect, onFile, dragover_handler, dragleave_handler];
}

class DropZone extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$2, create_fragment$2, safe_not_equal, { onFile: 3 }, add_css$2);
	}
}

const KNOTS_TO_MS = 0.514444;
const COMPASS = [
    'N',
    'NE',
    'E',
    'SE',
    'S',
    'SW',
    'W',
    'NW'
];
/** Wall clock in the user's own timezone, matching Windy's timeline labels. */ const formatClock = (time)=>new Date(time).toLocaleString(undefined, {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });
const formatDuration = (ms)=>{
    const totalMinutes = Math.round(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours} h ${String(minutes).padStart(2, '0')} min`;
};
const formatDistance = (nm)=>`${nm.toFixed(1)} nm`;
/**
 * Wind speed in whatever unit the user picked in Windy's settings. ERZ stores
 * knots, while Windy's metrics convert from m/s.
 */ const formatWind = (knots)=>metrics.wind.convertValue(knots * KNOTS_TO_MS);
const formatDirection = (deg)=>{
    const index = Math.round(deg / 45) % COMPASS.length;
    return `${Math.round(deg)}° ${COMPASS[index]}`;
};
const formatSpeed = (knots)=>`${knots.toFixed(1)} kn`;

/* src/components/Readout.svelte generated by Svelte v4.2.20 */

function add_css$1(target) {
	append_styles(target, "svelte-e14qwn", ".erz-readout.svelte-e14qwn.svelte-e14qwn{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0}.erz-readout.svelte-e14qwn dt.svelte-e14qwn{opacity:0.6}.erz-readout.svelte-e14qwn dd.svelte-e14qwn{margin:0}.erz-readout__muted.svelte-e14qwn.svelte-e14qwn{opacity:0.6;margin-left:6px}.erz-note.svelte-e14qwn.svelte-e14qwn{margin-bottom:10px;padding:6px 10px;border-left:3px solid #ff8c00;background:rgba(255, 140, 0, 0.12);border-radius:3px}");
}

// (1:0) {#if sample.status !== 'on'}
function create_if_block_5$1(ctx) {
	let div;

	let t_value = (/*sample*/ ctx[0].status === 'before'
	? 'Timeline is before the route starts — boat shown at the departure point.'
	: 'Timeline is past the route end — boat shown at the arrival point.') + "";

	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "erz-note svelte-e14qwn");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*sample*/ 1 && t_value !== (t_value = (/*sample*/ ctx[0].status === 'before'
			? 'Timeline is before the route starts — boat shown at the departure point.'
			: 'Timeline is past the route end — boat shown at the arrival point.') + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (19:8) {#if sample.gustKn !== null}
function create_if_block_4$1(ctx) {
	let span;
	let t0;
	let t1_value = formatWind(/*sample*/ ctx[0].gustKn) + "";
	let t1;

	return {
		c() {
			span = element("span");
			t0 = text("gust ");
			t1 = text(t1_value);
			attr(span, "class", "erz-readout__muted svelte-e14qwn");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*sample*/ 1 && t1_value !== (t1_value = formatWind(/*sample*/ ctx[0].gustKn) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (24:4) {#if sample.sailName}
function create_if_block_3$1(ctx) {
	let dt;
	let dd;
	let t1_value = /*sample*/ ctx[0].sailName + "";
	let t1;

	return {
		c() {
			dt = element("dt");
			dt.textContent = "Sail";
			dd = element("dd");
			t1 = text(t1_value);
			attr(dt, "class", "svelte-e14qwn");
			attr(dd, "class", "svelte-e14qwn");
		},
		m(target, anchor) {
			insert(target, dt, anchor);
			insert(target, dd, anchor);
			append(dd, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*sample*/ 1 && t1_value !== (t1_value = /*sample*/ ctx[0].sailName + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(dt);
				detach(dd);
			}
		}
	};
}

// (29:4) {#if sample.temperatureC !== null || sample.pressureHpa !== null}
function create_if_block$1(ctx) {
	let dt;
	let dd;
	let t1;
	let t2;
	let if_block0 = /*sample*/ ctx[0].temperatureC !== null && create_if_block_2$1(ctx);
	let if_block1 = /*sample*/ ctx[0].pressureHpa !== null && create_if_block_1$1(ctx);

	return {
		c() {
			dt = element("dt");
			dt.textContent = "Air";
			dd = element("dd");
			if (if_block0) if_block0.c();
			t1 = space();
			if (if_block1) if_block1.c();
			t2 = space();
			attr(dt, "class", "svelte-e14qwn");
			attr(dd, "class", "svelte-e14qwn");
		},
		m(target, anchor) {
			insert(target, dt, anchor);
			insert(target, dd, anchor);
			if (if_block0) if_block0.m(dd, null);
			append(dd, t1);
			if (if_block1) if_block1.m(dd, null);
			append(dd, t2);
		},
		p(ctx, dirty) {
			if (/*sample*/ ctx[0].temperatureC !== null) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_2$1(ctx);
					if_block0.c();
					if_block0.m(dd, t1);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (/*sample*/ ctx[0].pressureHpa !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_1$1(ctx);
					if_block1.c();
					if_block1.m(dd, t2);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(dt);
				detach(dd);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
		}
	};
}

// (32:12) {#if sample.temperatureC !== null}
function create_if_block_2$1(ctx) {
	let t0_value = /*sample*/ ctx[0].temperatureC.toFixed(1) + "";
	let t0;
	let t1;

	return {
		c() {
			t0 = text(t0_value);
			t1 = text(" °C");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*sample*/ 1 && t0_value !== (t0_value = /*sample*/ ctx[0].temperatureC.toFixed(1) + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
			}
		}
	};
}

// (33:12) {#if sample.pressureHpa !== null}
function create_if_block_1$1(ctx) {
	let span;
	let t0_value = Math.round(/*sample*/ ctx[0].pressureHpa) + "";
	let t0;
	let t1;

	return {
		c() {
			span = element("span");
			t0 = text(t0_value);
			t1 = text(" hPa");
			attr(span, "class", "erz-readout__muted svelte-e14qwn");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*sample*/ 1 && t0_value !== (t0_value = Math.round(/*sample*/ ctx[0].pressureHpa) + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

function create_fragment$1(ctx) {
	let t0;
	let dl;
	let dt0;
	let dd0;
	let t2_value = /*formatLatLon*/ ctx[2](/*sample*/ ctx[0].position) + "";
	let t2;
	let dt1;
	let dd1;
	let t4_value = formatSpeed(/*sample*/ ctx[0].speedKn) + "";
	let t4;
	let t5;
	let t6_value = formatDirection(/*sample*/ ctx[0].courseDeg) + "";
	let t6;
	let dt2;
	let dd2;
	let t8_value = formatWind(/*sample*/ ctx[0].windSpeedKn) + "";
	let t8;
	let t9;
	let t10_value = formatDirection(/*sample*/ ctx[0].windDirDeg) + "";
	let t10;
	let t11;
	let t12;
	let if_block2_anchor;
	let dt3;
	let dd3;
	let t14_value = formatDistance(/*sample*/ ctx[0].coveredNm) + "";
	let t14;
	let t15;
	let t16_value = formatDistance(/*totalNm*/ ctx[1]) + "";
	let t16;
	let if_block0 = /*sample*/ ctx[0].status !== 'on' && create_if_block_5$1(ctx);
	let if_block1 = /*sample*/ ctx[0].gustKn !== null && create_if_block_4$1(ctx);
	let if_block2 = /*sample*/ ctx[0].sailName && create_if_block_3$1(ctx);
	let if_block3 = (/*sample*/ ctx[0].temperatureC !== null || /*sample*/ ctx[0].pressureHpa !== null) && create_if_block$1(ctx);

	return {
		c() {
			if (if_block0) if_block0.c();
			t0 = space();
			dl = element("dl");
			dt0 = element("dt");
			dt0.textContent = "Position";
			dd0 = element("dd");
			t2 = text(t2_value);
			dt1 = element("dt");
			dt1.textContent = "Boat";
			dd1 = element("dd");
			t4 = text(t4_value);
			t5 = text(" · ");
			t6 = text(t6_value);
			dt2 = element("dt");
			dt2.textContent = "Wind";
			dd2 = element("dd");
			t8 = text(t8_value);
			t9 = text(" · ");
			t10 = text(t10_value);
			t11 = space();
			if (if_block1) if_block1.c();
			t12 = space();
			if (if_block2) if_block2.c();
			if_block2_anchor = empty();
			if (if_block3) if_block3.c();
			dt3 = element("dt");
			dt3.textContent = "Sailed";
			dd3 = element("dd");
			t14 = text(t14_value);
			t15 = text(" of ");
			t16 = text(t16_value);
			attr(dt0, "class", "svelte-e14qwn");
			attr(dd0, "class", "svelte-e14qwn");
			attr(dt1, "class", "svelte-e14qwn");
			attr(dd1, "class", "svelte-e14qwn");
			attr(dt2, "class", "svelte-e14qwn");
			attr(dd2, "class", "svelte-e14qwn");
			attr(dt3, "class", "svelte-e14qwn");
			attr(dd3, "class", "svelte-e14qwn");
			attr(dl, "class", "erz-readout svelte-e14qwn");
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t0, anchor);
			insert(target, dl, anchor);
			append(dl, dt0);
			append(dl, dd0);
			append(dd0, t2);
			append(dl, dt1);
			append(dl, dd1);
			append(dd1, t4);
			append(dd1, t5);
			append(dd1, t6);
			append(dl, dt2);
			append(dl, dd2);
			append(dd2, t8);
			append(dd2, t9);
			append(dd2, t10);
			append(dd2, t11);
			if (if_block1) if_block1.m(dd2, null);
			append(dd2, t12);
			if (if_block2) if_block2.m(dl, null);
			append(dl, if_block2_anchor);
			if (if_block3) if_block3.m(dl, null);
			append(dl, dt3);
			append(dl, dd3);
			append(dd3, t14);
			append(dd3, t15);
			append(dd3, t16);
		},
		p(ctx, [dirty]) {
			if (/*sample*/ ctx[0].status !== 'on') {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_5$1(ctx);
					if_block0.c();
					if_block0.m(t0.parentNode, t0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty & /*sample*/ 1 && t2_value !== (t2_value = /*formatLatLon*/ ctx[2](/*sample*/ ctx[0].position) + "")) set_data(t2, t2_value);
			if (dirty & /*sample*/ 1 && t4_value !== (t4_value = formatSpeed(/*sample*/ ctx[0].speedKn) + "")) set_data(t4, t4_value);
			if (dirty & /*sample*/ 1 && t6_value !== (t6_value = formatDirection(/*sample*/ ctx[0].courseDeg) + "")) set_data(t6, t6_value);
			if (dirty & /*sample*/ 1 && t8_value !== (t8_value = formatWind(/*sample*/ ctx[0].windSpeedKn) + "")) set_data(t8, t8_value);
			if (dirty & /*sample*/ 1 && t10_value !== (t10_value = formatDirection(/*sample*/ ctx[0].windDirDeg) + "")) set_data(t10, t10_value);

			if (/*sample*/ ctx[0].gustKn !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_4$1(ctx);
					if_block1.c();
					if_block1.m(dd2, t12);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*sample*/ ctx[0].sailName) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_3$1(ctx);
					if_block2.c();
					if_block2.m(dl, if_block2_anchor);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*sample*/ ctx[0].temperatureC !== null || /*sample*/ ctx[0].pressureHpa !== null) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block$1(ctx);
					if_block3.c();
					if_block3.m(dl, dt3);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty & /*sample*/ 1 && t14_value !== (t14_value = formatDistance(/*sample*/ ctx[0].coveredNm) + "")) set_data(t14, t14_value);
			if (dirty & /*totalNm*/ 2 && t16_value !== (t16_value = formatDistance(/*totalNm*/ ctx[1]) + "")) set_data(t16, t16_value);
		},
		i: noop,
		o: noop,
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(dl);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
		}
	};
}

function instance$1($$self, $$props, $$invalidate) {
	let { sample } = $$props;
	let { totalNm } = $$props;
	const formatLatLon = ({ lat, lon }) => `${Math.abs(lat).toFixed(3)}°${lat >= 0 ? 'N' : 'S'} ${Math.abs(lon).toFixed(3)}°${lon >= 0 ? 'E' : 'W'}`;

	$$self.$$set = $$props => {
		if ('sample' in $$props) $$invalidate(0, sample = $$props.sample);
		if ('totalNm' in $$props) $$invalidate(1, totalNm = $$props.totalNm);
	};

	return [sample, totalNm, formatLatLon];
}

class Readout extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance$1, create_fragment$1, safe_not_equal, { sample: 0, totalNm: 1 }, add_css$1);
	}
}

const subscriber_queue = [];

/**
 * Create a `Writable` store that allows both updating and reading by subscription.
 *
 * https://svelte.dev/docs/svelte-store#writable
 * @template T
 * @param {T} [value] initial value
 * @param {import('./public.js').StartStopNotifier<T>} [start]
 * @returns {import('./public.js').Writable<T>}
 */
function writable(value, start = noop) {
	/** @type {import('./public.js').Unsubscriber} */
	let stop;
	/** @type {Set<import('./private.js').SubscribeInvalidateTuple<T>>} */
	const subscribers = new Set();
	/** @param {T} new_value
	 * @returns {void}
	 */
	function set(new_value) {
		if (safe_not_equal(value, new_value)) {
			value = new_value;
			if (stop) {
				// store is ready
				const run_queue = !subscriber_queue.length;
				for (const subscriber of subscribers) {
					subscriber[1]();
					subscriber_queue.push(subscriber, value);
				}
				if (run_queue) {
					for (let i = 0; i < subscriber_queue.length; i += 2) {
						subscriber_queue[i][0](subscriber_queue[i + 1]);
					}
					subscriber_queue.length = 0;
				}
			}
		}
	}

	/**
	 * @param {import('./public.js').Updater<T>} fn
	 * @returns {void}
	 */
	function update(fn) {
		set(fn(value));
	}

	/**
	 * @param {import('./public.js').Subscriber<T>} run
	 * @param {import('./private.js').Invalidator<T>} [invalidate]
	 * @returns {import('./public.js').Unsubscriber}
	 */
	function subscribe(run, invalidate = noop) {
		/** @type {import('./private.js').SubscribeInvalidateTuple<T>} */
		const subscriber = [run, invalidate];
		subscribers.add(subscriber);
		if (subscribers.size === 1) {
			stop = start(set, update) || noop;
		}
		run(value);
		return () => {
			subscribers.delete(subscriber);
			if (subscribers.size === 0 && stop) {
				stop();
				stop = null;
			}
		};
	}
	return { set, update, subscribe };
}

/**
 * Takes a store and returns a new one derived from the old one that is readable.
 *
 * https://svelte.dev/docs/svelte-store#readonly
 * @template T
 * @param {import('./public.js').Readable<T>} store  - store to make readonly
 * @returns {import('./public.js').Readable<T>}
 */
function readonly(store) {
	return {
		subscribe: store.subscribe.bind(store)
	};
}

const EARTH_RADIUS_M = 6371000;
const M_PER_NM = 1852;
const toRad = (deg)=>deg * Math.PI / 180;
/**
 * Parses one NMEA-style coordinate pair as stored in an ERZ position field,
 * e.g. `4746.752,N,00404.761,W` (degrees + decimal minutes, hemisphere letter).
 *
 * The French producer writes `O` (Ouest) instead of `W` in some locales, so both
 * are treated as western hemisphere.
 */ const parseNmeaPosition = (field)=>{
    const parts = field.split(',');
    if (parts.length < 4) {
        return null;
    }
    const lat = degreesMinutesToDecimal(parts[0], parts[1]);
    const lon = degreesMinutesToDecimal(parts[2], parts[3]);
    return lat === null || lon === null ? null : {
        lat,
        lon
    };
};
const degreesMinutesToDecimal = (value, hemisphere)=>{
    const raw = parseFloat(value);
    if (!Number.isFinite(raw)) {
        return null;
    }
    const degrees = Math.trunc(raw / 100);
    const minutes = raw - degrees * 100;
    const decimal = degrees + minutes / 60;
    const hemi = hemisphere.trim().toUpperCase();
    return hemi === 'S' || hemi === 'W' || hemi === 'O' ? -decimal : decimal;
};
const distanceNm = (a, b)=>{
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const dLat = lat2 - lat1;
    const dLon = toRad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h)) / M_PER_NM;
};
/**
 * Position between two route points. ERZ legs are ~6 nm, where the great-circle
 * and linear solutions differ by well under a metre, so linear interpolation is
 * used — with longitude unwrapped so a leg crossing the antimeridian does not
 * sweep the long way round the globe.
 */ const interpolatePosition = (a, b, fraction)=>{
    let dLon = b.lon - a.lon;
    if (dLon > 180) {
        dLon -= 360;
    } else if (dLon < -180) {
        dLon += 360;
    }
    const lon = a.lon + dLon * fraction;
    return {
        lat: a.lat + (b.lat - a.lat) * fraction,
        lon: (lon + 540) % 360 - 180
    };
};
/** Shortest-arc interpolation between two compass bearings. */ const interpolateAngle = (a, b, fraction)=>{
    const delta = (b - a + 540) % 360 - 180;
    return (a + delta * fraction + 360) % 360;
};
const interpolateNumber = (a, b, fraction)=>a + (b - a) * fraction;

class ErzParseError extends Error {
}
const GZIP_MAGIC = [
    0x1f,
    0x8b
];
const FIELD = {
    position: 0,
    time: 1,
    speed: 3,
    course: 4,
    windSpeed: 5,
    windDir: 6,
    pressure: 9,
    markPosition: 10,
    markTime: 11,
    gust: 22,
    temperature: 24,
    modelId: 27,
    sailName: 45
};
/** Below this many fields a line cannot carry the values we rely on. */ const MIN_FIELDS = 28;
/**
 * Reads an ERZ file into text. The payload is gzip in every sample seen, but the
 * magic bytes are checked so an already-decompressed export still loads.
 * ERZ is Latin-1, not UTF-8 — sail names such as "FR0 (Tête)" depend on it.
 */ const readErzFile = async (file)=>{
    const buffer = await file.arrayBuffer();
    const payload = isGzip(new Uint8Array(buffer)) ? await gunzip(buffer) : buffer;
    return new TextDecoder('iso-8859-1').decode(payload);
};
const isGzip = (bytes)=>bytes.length > 2 && bytes[0] === GZIP_MAGIC[0] && bytes[1] === GZIP_MAGIC[1];
const gunzip = async (buffer)=>{
    if (typeof DecompressionStream === 'undefined') {
        throw new ErzParseError('This browser cannot decompress gzip (DecompressionStream).');
    }
    const stream = new Blob([
        buffer
    ]).stream().pipeThrough(new DecompressionStream('gzip'));
    try {
        return await new Response(stream).arrayBuffer();
    } catch  {
        throw new ErzParseError('The file looks gzipped but could not be decompressed.');
    }
};
const parseErz = (text, timeBase = 'utc')=>{
    const lines = text.split(/\r?\n/).filter((line)=>line.trim().length > 0);
    if (!lines.length) {
        throw new ErzParseError('The file is empty.');
    }
    const points = [];
    const marks = [];
    let modelId = null;
    let skippedLines = 0;
    for (const line of lines){
        const fields = line.split(';');
        if (fields.length < MIN_FIELDS) {
            skippedLines++;
            continue;
        }
        const position = parseNmeaPosition(fields[FIELD.position]);
        const time = parseErzTime(fields[FIELD.time], timeBase);
        if (!position || time === null) {
            skippedLines++;
            continue;
        }
        points.push({
            time,
            position,
            speedKn: num(fields[FIELD.speed]) ?? 0,
            courseDeg: num(fields[FIELD.course]) ?? 0,
            windSpeedKn: num(fields[FIELD.windSpeed]) ?? 0,
            windDirDeg: num(fields[FIELD.windDir]) ?? 0,
            gustKn: num(fields[FIELD.gust]),
            pressureHpa: num(fields[FIELD.pressure]),
            temperatureC: num(fields[FIELD.temperature]),
            sailName: fields[FIELD.sailName]?.trim() || null,
            legNm: 0,
            cumulativeNm: 0
        });
        const markPosition = parseNmeaPosition(fields[FIELD.markPosition] ?? '');
        const markTime = parseErzTime(fields[FIELD.markTime] ?? '', timeBase);
        if (markPosition && markTime !== null) {
            marks.push({
                time: markTime,
                position: markPosition
            });
        }
        modelId ??= fields[FIELD.modelId]?.trim() || null;
    }
    if (points.length < 2) {
        throw new ErzParseError('No usable route found. Expected an ERZ routing export with at least two points.');
    }
    points.sort((a, b)=>a.time - b.time);
    let distance = 0;
    for(let i = 1; i < points.length; i++){
        points[i].legNm = distanceNm(points[i - 1].position, points[i].position);
        distance += points[i].legNm;
        points[i].cumulativeNm = distance;
    }
    return {
        points,
        marks,
        modelId,
        distanceNm: distance,
        timeBase,
        skippedLines
    };
};
/**
 * ERZ writes `YYYY/MM/DD HH:MM:SS`, but exporters configured for a European
 * locale have been seen writing `DD/MM/YYYY`, so the order is detected from the
 * four-digit year rather than assumed.
 */ const parseErzTime = (field, timeBase)=>{
    const match = field?.trim().match(/^(\d{1,4})\/(\d{1,2})\/(\d{1,4})[ T](\d{1,2}):(\d{2}):(\d{2})$/);
    if (!match) {
        return null;
    }
    const [, first, month, third, hours, minutes, seconds] = match;
    const yearFirst = first.length === 4;
    const year = Number(yearFirst ? first : third);
    const day = Number(yearFirst ? third : first);
    const parts = [
        year,
        Number(month) - 1,
        day,
        Number(hours),
        Number(minutes),
        Number(seconds)
    ];
    const time = timeBase === 'utc' ? Date.UTC(...parts) : new Date(...parts).getTime();
    return Number.isFinite(time) ? time : null;
};
const num = (value)=>{
    if (value === undefined) {
        return null;
    }
    const trimmed = value.trim();
    if (!trimmed) {
        return null;
    }
    const parsed = Number(trimmed);
    // The exporter pads unknown values with FLT_MAX; treat those as missing.
    return Number.isFinite(parsed) && Math.abs(parsed) < 1e30 ? parsed : null;
};

const ROUTE_COLOR = '#33ccff';
const SAILED_COLOR = '#ff8c00';
const MARK_COLOR = '#ffffff';
const BOAT_SVG = `<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.784,13.635c0,0 -0.106,-2.924 0.006,-4.379c0.115,-1.502 0.318,-3.151 0.686,-4.632c0.163,-0.654 0.45,-1.623 0.755,-2.44c0.202,-0.54 0.407,-1.021 0.554,-1.352c0.038,-0.085 0.122,-0.139 0.215,-0.139c0.092,0 0.176,0.054 0.214,0.139c0.151,0.342 0.361,0.835 0.555,1.352c0.305,0.817 0.592,1.786 0.755,2.44c0.368,1.481 0.571,3.13 0.686,4.632c0.112,1.455 0.006,4.379 0.006,4.379l-4.432,0Z" fill="#111"/>
    <path d="M5.481,12.731c0,0 -0.073,-3.048 0.003,-4.22c0.06,-0.909 0.886,-3.522 1.293,-4.764c0.03,-0.098 0.121,-0.165 0.223,-0.165c0.103,0 0.193,0.067 0.224,0.164c0.406,1.243 1.232,3.856 1.292,4.765c0.076,1.172 0.003,4.22 0.003,4.22l-3.038,0Z" fill="#fff"/>
</svg>`;
/**
 * Everything this plugin draws on the Windy map.
 *
 * Leaflet applies its own `transform` to a marker's `_icon` on every pan and
 * zoom, so the boat's heading is rotated on an inner element instead. That keeps
 * the rotation from being overwritten — the failure the plugin template
 * documents for its own boat example.
 */ class RouteLayer {
    route;
    group;
    sailedLine;
    boat;
    boatBody = null;
    popup = null;
    constructor(route){
        this.route = route;
        const latLngs = route.points.map((p)=>[
                p.position.lat,
                p.position.lon
            ]);
        const fullLine = new L.Polyline(latLngs, {
            color: ROUTE_COLOR,
            weight: 2,
            opacity: 0.65
        });
        this.sailedLine = new L.Polyline([], {
            color: SAILED_COLOR,
            weight: 4,
            opacity: 0.9
        });
        this.boat = new L.Marker(latLngs[0], {
            icon: L.divIcon({
                html: `<div class="erz-boat__body">${BOAT_SVG}</div>`,
                className: 'erz-boat',
                iconSize: [
                    26,
                    26
                ],
                iconAnchor: [
                    13,
                    13
                ]
            }),
            interactive: false,
            zIndexOffset: 1000
        });
        this.group = new L.LayerGroup([
            fullLine,
            this.sailedLine,
            ...this.buildTicks(),
            this.boat
        ]);
        this.group.addTo(map);
    }
    /**
     * Small dot per routing step, plus a ring for every mark the routing passed.
     *
     * Details open in a standalone popup on click. Leaflet GL only implements
     * tooltips for Marker, LayerGroup and Popup — binding one to a path layer
     * throws "This layer type does not support tooltips".
     */ buildTicks() {
        const ticks = this.route.points.map((point)=>{
            const dot = new L.CircleMarker([
                point.position.lat,
                point.position.lon
            ], {
                radius: 3,
                color: ROUTE_COLOR,
                weight: 1,
                fillColor: '#001b2e',
                fillOpacity: 1
            });
            dot.on('click', ()=>this.openPopup(point.position, describePoint(point)));
            return dot;
        });
        for (const mark of this.route.marks){
            const ring = new L.CircleMarker([
                mark.position.lat,
                mark.position.lon
            ], {
                radius: 5,
                color: MARK_COLOR,
                weight: 2,
                fillOpacity: 0
            });
            ring.on('click', ()=>this.openPopup(mark.position, `<b>Mark</b><br>${formatClock(mark.time)}`));
            ticks.push(ring);
        }
        return ticks;
    }
    openPopup(at, html) {
        this.popup?.remove();
        this.popup = new L.Popup().setLatLng([
            at.lat,
            at.lon
        ]).setContent(html).openOn(map);
    }
    update(sample) {
        this.boat.setLatLng([
            sample.position.lat,
            sample.position.lon
        ]);
        this.sailedLine.setLatLngs(this.sailedPath(sample));
        this.setHeading(sample.courseDeg);
    }
    /** Route points already reached, closed off with the boat's exact position. */ sailedPath(sample) {
        const path = [];
        for (const point of this.route.points){
            if (point.cumulativeNm > sample.coveredNm) {
                break;
            }
            path.push([
                point.position.lat,
                point.position.lon
            ]);
        }
        path.push([
            sample.position.lat,
            sample.position.lon
        ]);
        return path;
    }
    setHeading(courseDeg) {
        // Resolved lazily: the icon has no DOM until Leaflet has rendered the marker.
        this.boatBody ??= this.iconElement()?.querySelector('.erz-boat__body') ?? null;
        if (this.boatBody) {
            this.boatBody.style.transform = `rotate(${courseDeg}deg)`;
        }
    }
    iconElement() {
        const marker = this.boat;
        return marker.getElement?.() ?? marker._icon ?? null;
    }
    fitBounds() {
        const bounds = new L.LatLngBounds(this.route.points.map((p)=>[
                p.position.lat,
                p.position.lon
            ]));
        if (bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [
                    40,
                    40
                ]
            });
        }
    }
    destroy() {
        this.popup?.remove();
        this.popup = null;
        map.removeLayer(this.group);
        this.boatBody = null;
    }
}
const describePoint = (point)=>[
        `<b>${formatClock(point.time)}</b>`,
        `Boat ${formatSpeed(point.speedKn)} · ${formatDirection(point.courseDeg)}`,
        `Wind ${formatWind(point.windSpeedKn)} · ${formatDirection(point.windDirDeg)}`,
        point.sailName ? `Sail ${point.sailName}` : ''
    ].filter(Boolean).join('<br>');

const routeStart = (route)=>route.points[0].time;
const routeEnd = (route)=>route.points[route.points.length - 1].time;
/**
 * Position and conditions along the route at an arbitrary time.
 *
 * Times before the start or after the end clamp to the respective endpoint and
 * report it via `status`, so the caller can show the boat parked at the dock
 * rather than hiding it or extrapolating a position the routing never predicted.
 */ const sampleRouteAt = (route, time)=>{
    const { points } = route;
    if (time <= points[0].time) {
        return atPoint(route, 0, 'before');
    }
    const lastIndex = points.length - 1;
    if (time >= points[lastIndex].time) {
        return atPoint(route, lastIndex, 'after');
    }
    const index = findSegmentIndex(points, time);
    const from = points[index - 1];
    const to = points[index];
    const span = to.time - from.time;
    const fraction = span > 0 ? (time - from.time) / span : 0;
    return {
        status: 'on',
        position: interpolatePosition(from.position, to.position, fraction),
        // Speed, course and sail describe the leg that ends at `to`, so they are
        // constant across the segment rather than interpolated between points.
        speedKn: to.speedKn,
        courseDeg: to.courseDeg,
        sailName: to.sailName,
        windSpeedKn: interpolateNumber(from.windSpeedKn, to.windSpeedKn, fraction),
        windDirDeg: interpolateAngle(from.windDirDeg, to.windDirDeg, fraction),
        gustKn: interpolateOptional(from.gustKn, to.gustKn, fraction),
        pressureHpa: interpolateOptional(from.pressureHpa, to.pressureHpa, fraction),
        temperatureC: interpolateOptional(from.temperatureC, to.temperatureC, fraction),
        coveredNm: from.cumulativeNm + to.legNm * fraction
    };
};
/** Index of the first point at or after `time`; the segment is [index - 1, index]. */ const findSegmentIndex = (points, time)=>{
    let low = 1;
    let high = points.length - 1;
    while(low < high){
        const mid = low + high >> 1;
        if (points[mid].time < time) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    return low;
};
const atPoint = (route, index, status)=>{
    const point = route.points[index];
    return {
        status,
        position: point.position,
        speedKn: point.speedKn,
        courseDeg: point.courseDeg,
        windSpeedKn: point.windSpeedKn,
        windDirDeg: point.windDirDeg,
        gustKn: point.gustKn,
        pressureHpa: point.pressureHpa,
        temperatureC: point.temperatureC,
        sailName: point.sailName,
        coveredNm: point.cumulativeNm
    };
};
/** Interpolates a reading that either endpoint may be missing. */ const interpolateOptional = (from, to, fraction)=>from === null || to === null ? from ?? to : interpolateNumber(from, to, fraction);

// Windy destroys the panel component on every close but evaluates the plugin
// module only once, so the route is owned here rather than by the panel: it
// stays on the map and keeps following the timeline until removed, and a
// reopened panel picks it up without another import.
let current = null;
let layer = null;
/** Kept so the time base can be switched without asking for the file again. */ let rawText = '';
let subscriptions = [];
let pendingFrame = 0;
const state = writable(null);
const activeRoute = readonly(state);
const publish = (next)=>{
    current = next;
    state.set(next);
};
const sampleNow = (route)=>sampleRouteAt(route, store.get('timestamp'));
const show = (route, fileName)=>{
    layer?.destroy();
    layer = new RouteLayer(route);
    const sample = sampleNow(route);
    layer.update(sample);
    publish({
        route,
        fileName,
        sample,
        rangeWarning: rangeWarningFor(route)
    });
    followTimeline();
};
const loadRoute = (route, text, fileName)=>{
    rawText = text;
    show(route, fileName);
    layer?.fitBounds();
};
const toggleTimeBase = ()=>{
    if (!current) {
        return;
    }
    const next = current.route.timeBase === 'utc' ? 'local' : 'utc';
    show(parseErz(rawText, next), current.fileName);
};
const clearRoute = ()=>{
    stopFollowingTimeline();
    layer?.destroy();
    layer = null;
    rawText = '';
    publish(null);
};
const jumpToStart = ()=>{
    if (!current) {
        return;
    }
    const from = routeStart(current.route);
    const calendar = store.get('calendar');
    store.set('timestamp', calendar ? calendar.boundTs(from) : from);
};
const followTimeline = ()=>{
    if (subscriptions.length) {
        return;
    }
    subscriptions = [
        store.on('timestamp', scheduleSync),
        store.on('calendar', updateRangeWarning)
    ];
};
const stopFollowingTimeline = ()=>{
    subscriptions.forEach((id)=>store.off(id));
    subscriptions = [];
    if (pendingFrame) {
        cancelAnimationFrame(pendingFrame);
        pendingFrame = 0;
    }
};
/** Moves the boat to whatever moment the timeline is showing. */ const syncToTimeline = ()=>{
    if (!current || !layer) {
        return;
    }
    const sample = sampleNow(current.route);
    layer.update(sample);
    publish({
        ...current,
        sample
    });
};
// The timeline emits a timestamp per frame while animating, so redraws are
// coalesced to one per animation frame.
const scheduleSync = ()=>{
    if (pendingFrame) {
        return;
    }
    pendingFrame = requestAnimationFrame(()=>{
        pendingFrame = 0;
        syncToTimeline();
    });
};
const updateRangeWarning = ()=>{
    if (current) {
        publish({
            ...current,
            rangeWarning: rangeWarningFor(current.route)
        });
    }
};
/**
 * The selected model decides how far the timeline reaches, so the warning is
 * recomputed whenever the user switches model or overlay.
 */ const rangeWarningFor = (route)=>{
    const calendar = store.get('calendar');
    if (!calendar) {
        return '';
    }
    const from = routeStart(route);
    const to = routeEnd(route);
    if (from > calendar.end) {
        return 'The route starts after the selected model’s forecast ends.';
    }
    if (to < calendar.start) {
        return 'The route ended before the selected model’s forecast begins.';
    }
    if (to > calendar.end || from < calendar.start) {
        return 'Only part of the route is covered by the selected model.';
    }
    return '';
};

const config = {
    title: 'ERZ routing import'};

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1jvd2tf", ".erz__lead.svelte-1jvd2tf.svelte-1jvd2tf{margin-top:16px;opacity:0.7}.erz__actions.svelte-1jvd2tf.svelte-1jvd2tf{display:flex;gap:8px;margin:16px 0}.erz__summary.svelte-1jvd2tf.svelte-1jvd2tf{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;opacity:0.85}.erz__summary.svelte-1jvd2tf dt.svelte-1jvd2tf{opacity:0.6}.erz__summary.svelte-1jvd2tf dd.svelte-1jvd2tf{margin:0}.erz__break.svelte-1jvd2tf.svelte-1jvd2tf{word-break:break-all}.erz__muted.svelte-1jvd2tf.svelte-1jvd2tf{opacity:0.6}.erz__warning.svelte-1jvd2tf.svelte-1jvd2tf,.erz__error.svelte-1jvd2tf.svelte-1jvd2tf{margin:12px 0;padding:6px 10px;border-radius:3px}.erz__warning.svelte-1jvd2tf.svelte-1jvd2tf{border-left:3px solid #ffd400;background:rgba(255, 212, 0, 0.12)}.erz__error.svelte-1jvd2tf.svelte-1jvd2tf{border-left:3px solid #ff4d4d;background:rgba(255, 77, 77, 0.12)}.erz__timebase.svelte-1jvd2tf.svelte-1jvd2tf{display:flex;align-items:center;gap:8px;margin-top:16px;opacity:0.7;cursor:pointer}");
}

function get_else_ctx(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*$activeRoute*/ child_ctx[1];
	child_ctx[8] = constants_0.route;
	child_ctx[9] = constants_0.sample;
	child_ctx[10] = constants_0.fileName;
	child_ctx[11] = constants_0.rangeWarning;
	const constants_1 = routeStart(/*route*/ child_ctx[8]);
	child_ctx[12] = constants_1;
	const constants_2 = routeEnd(/*route*/ child_ctx[8]);
	child_ctx[13] = constants_2;
	return child_ctx;
}

// (21:4) {:else}
function create_else_block(ctx) {
	let readout;
	let t0;
	let t1;
	let div;
	let button0;
	let t3;
	let button1;
	let t5;
	let dl;
	let dt0;
	let dd0;
	let t7_value = /*fileName*/ ctx[10] + "";
	let t7;
	let dt1;
	let dd1;
	let t9_value = formatClock(/*startTime*/ ctx[12]) + "";
	let t9;
	let dt2;
	let dd2;
	let t11_value = formatClock(/*endTime*/ ctx[13]) + "";
	let t11;
	let dt3;
	let dd3;
	let t13_value = formatDuration(/*endTime*/ ctx[13] - /*startTime*/ ctx[12]) + "";
	let t13;
	let t14;
	let t15_value = formatDistance(/*route*/ ctx[8].distanceNm) + "";
	let t15;
	let dt4;
	let dd4;
	let t17_value = /*route*/ ctx[8].points.length + "";
	let t17;
	let t18;
	let t19;
	let t20;
	let label;
	let input;
	let input_checked_value;
	let t21;
	let current;
	let mounted;
	let dispose;

	readout = new Readout({
			props: {
				sample: /*sample*/ ctx[9],
				totalNm: /*route*/ ctx[8].distanceNm
			}
		});

	let if_block0 = /*rangeWarning*/ ctx[11] && create_if_block_5(ctx);
	let if_block1 = /*route*/ ctx[8].modelId && create_if_block_4(ctx);
	let if_block2 = /*route*/ ctx[8].marks.length && create_if_block_3(ctx);
	let if_block3 = /*route*/ ctx[8].skippedLines && create_if_block_2(ctx);

	return {
		c() {
			create_component(readout.$$.fragment);
			t0 = space();
			if (if_block0) if_block0.c();
			t1 = space();
			div = element("div");
			button0 = element("button");
			button0.textContent = "Go to route start";
			t3 = space();
			button1 = element("button");
			button1.textContent = "Remove";
			t5 = space();
			dl = element("dl");
			dt0 = element("dt");
			dt0.textContent = "File";
			dd0 = element("dd");
			t7 = text(t7_value);
			dt1 = element("dt");
			dt1.textContent = "Departure";
			dd1 = element("dd");
			t9 = text(t9_value);
			dt2 = element("dt");
			dt2.textContent = "Arrival";
			dd2 = element("dd");
			t11 = text(t11_value);
			dt3 = element("dt");
			dt3.textContent = "Duration";
			dd3 = element("dd");
			t13 = text(t13_value);
			t14 = text(" · ");
			t15 = text(t15_value);
			if (if_block1) if_block1.c();
			dt4 = element("dt");
			dt4.textContent = "Points";
			dd4 = element("dd");
			t17 = text(t17_value);
			t18 = space();
			if (if_block2) if_block2.c();
			t19 = space();
			if (if_block3) if_block3.c();
			t20 = space();
			label = element("label");
			input = element("input");
			t21 = text("\n            File timestamps are UTC");
			attr(button0, "type", "button");
			attr(button0, "class", "button button--variant-orange size-s");
			attr(button1, "type", "button");
			attr(button1, "class", "button size-s");
			attr(div, "class", "erz__actions svelte-1jvd2tf");
			attr(dt0, "class", "svelte-1jvd2tf");
			attr(dd0, "class", "svelte-1jvd2tf");
			attr(dt1, "class", "svelte-1jvd2tf");
			attr(dd1, "class", "svelte-1jvd2tf");
			attr(dt2, "class", "svelte-1jvd2tf");
			attr(dd2, "class", "svelte-1jvd2tf");
			attr(dt3, "class", "svelte-1jvd2tf");
			attr(dd3, "class", "svelte-1jvd2tf");
			attr(dt4, "class", "svelte-1jvd2tf");
			attr(dd4, "class", "svelte-1jvd2tf");
			attr(dl, "class", "erz__summary svelte-1jvd2tf");
			attr(input, "type", "checkbox");
			input.checked = input_checked_value = /*route*/ ctx[8].timeBase === 'utc';
			attr(label, "class", "erz__timebase svelte-1jvd2tf");
		},
		m(target, anchor) {
			mount_component(readout, target, anchor);
			insert(target, t0, anchor);
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t1, anchor);
			insert(target, div, anchor);
			append(div, button0);
			append(div, t3);
			append(div, button1);
			insert(target, t5, anchor);
			insert(target, dl, anchor);
			append(dl, dt0);
			append(dl, dd0);
			append(dd0, t7);
			append(dl, dt1);
			append(dl, dd1);
			append(dd1, t9);
			append(dl, dt2);
			append(dl, dd2);
			append(dd2, t11);
			append(dl, dt3);
			append(dl, dd3);
			append(dd3, t13);
			append(dd3, t14);
			append(dd3, t15);
			if (if_block1) if_block1.m(dl, null);
			append(dl, dt4);
			append(dl, dd4);
			append(dd4, t17);
			append(dd4, t18);
			if (if_block2) if_block2.m(dd4, null);
			append(dd4, t19);
			if (if_block3) if_block3.m(dd4, null);
			insert(target, t20, anchor);
			insert(target, label, anchor);
			append(label, input);
			append(label, t21);
			current = true;

			if (!mounted) {
				dispose = [
					listen(button0, "click", jumpToStart),
					listen(button1, "click", clearRoute),
					listen(input, "change", /*switchTimeBase*/ ctx[5])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			const readout_changes = {};
			if (dirty & /*$activeRoute*/ 2) readout_changes.sample = /*sample*/ ctx[9];
			if (dirty & /*$activeRoute*/ 2) readout_changes.totalNm = /*route*/ ctx[8].distanceNm;
			readout.$set(readout_changes);

			if (/*rangeWarning*/ ctx[11]) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_5(ctx);
					if_block0.c();
					if_block0.m(t1.parentNode, t1);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if ((!current || dirty & /*$activeRoute*/ 2) && t7_value !== (t7_value = /*fileName*/ ctx[10] + "")) set_data(t7, t7_value);
			if ((!current || dirty & /*$activeRoute*/ 2) && t9_value !== (t9_value = formatClock(/*startTime*/ ctx[12]) + "")) set_data(t9, t9_value);
			if ((!current || dirty & /*$activeRoute*/ 2) && t11_value !== (t11_value = formatClock(/*endTime*/ ctx[13]) + "")) set_data(t11, t11_value);
			if ((!current || dirty & /*$activeRoute*/ 2) && t13_value !== (t13_value = formatDuration(/*endTime*/ ctx[13] - /*startTime*/ ctx[12]) + "")) set_data(t13, t13_value);
			if ((!current || dirty & /*$activeRoute*/ 2) && t15_value !== (t15_value = formatDistance(/*route*/ ctx[8].distanceNm) + "")) set_data(t15, t15_value);

			if (/*route*/ ctx[8].modelId) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_4(ctx);
					if_block1.c();
					if_block1.m(dl, dt4);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if ((!current || dirty & /*$activeRoute*/ 2) && t17_value !== (t17_value = /*route*/ ctx[8].points.length + "")) set_data(t17, t17_value);

			if (/*route*/ ctx[8].marks.length) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_3(ctx);
					if_block2.c();
					if_block2.m(dd4, t19);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*route*/ ctx[8].skippedLines) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_2(ctx);
					if_block3.c();
					if_block3.m(dd4, null);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (!current || dirty & /*$activeRoute*/ 2 && input_checked_value !== (input_checked_value = /*route*/ ctx[8].timeBase === 'utc')) {
				input.checked = input_checked_value;
			}
		},
		i(local) {
			if (current) return;
			transition_in(readout.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(readout.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(div);
				detach(t5);
				detach(dl);
				detach(t20);
				detach(label);
			}

			destroy_component(readout, detaching);
			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

// (14:4) {#if !$activeRoute}
function create_if_block_1(ctx) {
	let dropzone;
	let t0;
	let p;
	let current;
	dropzone = new DropZone({ props: { onFile: /*loadFile*/ ctx[4] } });

	return {
		c() {
			create_component(dropzone.$$.fragment);
			t0 = space();
			p = element("p");
			p.textContent = "ERZ is the gzipped export produced by sailing weather-routing software. The route is\n            drawn on the map and the boat follows Windy's timeline, whichever overlay and model you\n            have selected. It stays on the map after you close this panel, until you remove it.";
			attr(p, "class", "erz__lead svelte-1jvd2tf");
		},
		m(target, anchor) {
			mount_component(dropzone, target, anchor);
			insert(target, t0, anchor);
			insert(target, p, anchor);
			current = true;
		},
		p: noop,
		i(local) {
			if (current) return;
			transition_in(dropzone.$$.fragment, local);
			current = true;
		},
		o(local) {
			transition_out(dropzone.$$.fragment, local);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(p);
			}

			destroy_component(dropzone, detaching);
		}
	};
}

// (28:8) {#if rangeWarning}
function create_if_block_5(ctx) {
	let div;
	let t_value = /*rangeWarning*/ ctx[11] + "";
	let t;

	return {
		c() {
			div = element("div");
			t = text(t_value);
			attr(div, "class", "erz__warning svelte-1jvd2tf");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*$activeRoute*/ 2 && t_value !== (t_value = /*rangeWarning*/ ctx[11] + "")) set_data(t, t_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (52:12) {#if route.modelId}
function create_if_block_4(ctx) {
	let dt;
	let dd;
	let t1_value = /*route*/ ctx[8].modelId + "";
	let t1;

	return {
		c() {
			dt = element("dt");
			dt.textContent = "Routing model";
			dd = element("dd");
			t1 = text(t1_value);
			attr(dt, "class", "svelte-1jvd2tf");
			attr(dd, "class", "erz__break svelte-1jvd2tf");
		},
		m(target, anchor) {
			insert(target, dt, anchor);
			insert(target, dd, anchor);
			append(dd, t1);
		},
		p(ctx, dirty) {
			if (dirty & /*$activeRoute*/ 2 && t1_value !== (t1_value = /*route*/ ctx[8].modelId + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(dt);
				detach(dd);
			}
		}
	};
}

// (60:16) {#if route.marks.length}
function create_if_block_3(ctx) {
	let t0;
	let t1_value = /*route*/ ctx[8].marks.length + "";
	let t1;
	let t2;

	return {
		c() {
			t0 = text("· ");
			t1 = text(t1_value);
			t2 = text(" marks");
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, t1, anchor);
			insert(target, t2, anchor);
		},
		p(ctx, dirty) {
			if (dirty & /*$activeRoute*/ 2 && t1_value !== (t1_value = /*route*/ ctx[8].marks.length + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(t1);
				detach(t2);
			}
		}
	};
}

// (61:16) {#if route.skippedLines}
function create_if_block_2(ctx) {
	let span;
	let t0;
	let t1_value = /*route*/ ctx[8].skippedLines + "";
	let t1;
	let t2;

	return {
		c() {
			span = element("span");
			t0 = text("· ");
			t1 = text(t1_value);
			t2 = text(" lines skipped");
			attr(span, "class", "erz__muted svelte-1jvd2tf");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
			append(span, t2);
		},
		p(ctx, dirty) {
			if (dirty & /*$activeRoute*/ 2 && t1_value !== (t1_value = /*route*/ ctx[8].skippedLines + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (73:4) {#if error}
function create_if_block(ctx) {
	let div;
	let t;

	return {
		c() {
			div = element("div");
			t = text(/*error*/ ctx[0]);
			attr(div, "class", "erz__error svelte-1jvd2tf");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t);
		},
		p(ctx, dirty) {
			if (dirty & /*error*/ 1) set_data(t, /*error*/ ctx[0]);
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
	let current_block_type_index;
	let if_block0;
	let t4;
	let current;
	let mounted;
	let dispose;
	const if_block_creators = [create_if_block_1, create_else_block];
	const if_blocks = [];

	function select_block_type(ctx, dirty) {
		if (!/*$activeRoute*/ ctx[1]) return 0;
		return 1;
	}

	function select_block_ctx(ctx, index) {
		if (index === 1) return get_else_ctx(ctx);
		return ctx;
	}

	current_block_type_index = select_block_type(ctx);
	if_block0 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](select_block_ctx(ctx, current_block_type_index));
	let if_block1 = /*error*/ ctx[0] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[2]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[2]}`;
			t3 = space();
			if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(div1, "role", "button");
			attr(div1, "tabindex", "0");
			attr(section, "class", "plugin__content erz");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			if_blocks[current_block_type_index].m(section, null);
			append(section, t4);
			if (if_block1) if_block1.m(section, null);
			current = true;

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*backToMenu*/ ctx[3]),
					listen(div1, "keydown", /*keydown_handler*/ ctx[6])
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			let previous_block_index = current_block_type_index;
			current_block_type_index = select_block_type(ctx);

			if (current_block_type_index === previous_block_index) {
				if_blocks[current_block_type_index].p(select_block_ctx(ctx, current_block_type_index), dirty);
			} else {
				group_outros();

				transition_out(if_blocks[previous_block_index], 1, 1, () => {
					if_blocks[previous_block_index] = null;
				});

				check_outros();
				if_block0 = if_blocks[current_block_type_index];

				if (!if_block0) {
					if_block0 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](select_block_ctx(ctx, current_block_type_index));
					if_block0.c();
				} else {
					if_block0.p(select_block_ctx(ctx, current_block_type_index), dirty);
				}

				transition_in(if_block0, 1);
				if_block0.m(section, t4);
			}

			if (/*error*/ ctx[0]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block(ctx);
					if_block1.c();
					if_block1.m(section, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}
		},
		i(local) {
			if (current) return;
			transition_in(if_block0);
			current = true;
		},
		o(local) {
			transition_out(if_block0);
			current = false;
		},
		d(detaching) {
			if (detaching) {
				detach(div0);
				detach(t1);
				detach(section);
			}

			if_blocks[current_block_type_index].d();
			if (if_block1) if_block1.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function instance($$self, $$props, $$invalidate) {
	let $activeRoute;
	component_subscribe($$self, activeRoute, $$value => $$invalidate(1, $activeRoute = $$value));
	const { title } = config;
	const backToMenu = () => bcast.emit('rqstOpen', 'menu');
	let error = '';
	const reason = e => e instanceof Error ? e.message : String(e);

	const loadFile = async file => {
		$$invalidate(0, error = '');
		let text;
		let parsed;

		try {
			text = await readErzFile(file);
			parsed = parseErz(text, 'utc');
		} catch(e) {
			clearRoute();

			$$invalidate(0, error = e instanceof ErzParseError
			? e.message
			: `Could not read the file: ${reason(e)}`);

			return;
		}

		try {
			loadRoute(parsed, text, file.name);
		} catch(e) {
			clearRoute();
			$$invalidate(0, error = `The route could not be drawn on the map: ${reason(e)}`);
		}
	};

	const switchTimeBase = () => {
		try {
			toggleTimeBase();
		} catch(e) {
			$$invalidate(0, error = reason(e));
		}
	};

	const keydown_handler = event => event.key === 'Enter' && backToMenu();

	return [
		error,
		$activeRoute,
		title,
		backToMenu,
		loadFile,
		switchTimeBase,
		keydown_handler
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
