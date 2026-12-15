const __pluginConfig =  {
  "name": "windy-plugin-gpsfromcomv2",
  "version": "0.1.1",
  "icon": "🛰️",
  "title": "GNSS from COM",
  "description": "GNSS Position from COM port.",
  "author": "Yann Kerherve (ENSM)",
  "repository": "https://github.com/YannKerherve/Windy-plugin-GPS-from-COM-V2",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "routerPath": "/gpsfromcomv2",
  "built": 1749361483070,
  "builtReadable": "2025-06-08T05:44:43.070Z",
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

/* src/plugin.svelte generated by Svelte v4.2.19 */

function create_if_block(ctx) {
	let p0;
	let t1;
	let p1;
	let t2;
	let t3_value = /*gpsState*/ ctx[0].lat.toFixed(5) + "";
	let t3;
	let t4;
	let t5;
	let p2;
	let t6;
	let t7_value = /*gpsState*/ ctx[0].lon.toFixed(5) + "";
	let t7;
	let t8;
	let t9;
	let p3;
	let t10;
	let t11_value = (/*gpsState*/ ctx[0].sog ?? 'N/A') + "";
	let t11;
	let t12;
	let t13;
	let p4;
	let t14;
	let t15_value = (/*gpsState*/ ctx[0].cog ?? 'N/A') + "";
	let t15;
	let t16;
	let t17;
	let div0;
	let t19;
	let div1;
	let mounted;
	let dispose;

	return {
		c() {
			p0 = element("p");
			p0.textContent = "GPS Data:";
			t1 = space();
			p1 = element("p");
			t2 = text("Latitude: ");
			t3 = text(t3_value);
			t4 = text("°");
			t5 = space();
			p2 = element("p");
			t6 = text("Longitude: ");
			t7 = text(t7_value);
			t8 = text("°");
			t9 = space();
			p3 = element("p");
			t10 = text("Sog: ");
			t11 = text(t11_value);
			t12 = text(" knt");
			t13 = space();
			p4 = element("p");
			t14 = text("Cog: ");
			t15 = text(t15_value);
			t16 = text("°");
			t17 = space();
			div0 = element("div");
			div0.textContent = "Refocus ship";
			t19 = space();
			div1 = element("div");
			div1.textContent = "Follow ship";
			attr(div0, "class", "button");
			attr(div1, "class", "button");
		},
		m(target, anchor) {
			insert(target, p0, anchor);
			insert(target, t1, anchor);
			insert(target, p1, anchor);
			append(p1, t2);
			append(p1, t3);
			append(p1, t4);
			insert(target, t5, anchor);
			insert(target, p2, anchor);
			append(p2, t6);
			append(p2, t7);
			append(p2, t8);
			insert(target, t9, anchor);
			insert(target, p3, anchor);
			append(p3, t10);
			append(p3, t11);
			append(p3, t12);
			insert(target, t13, anchor);
			insert(target, p4, anchor);
			append(p4, t14);
			append(p4, t15);
			append(p4, t16);
			insert(target, t17, anchor);
			insert(target, div0, anchor);
			insert(target, t19, anchor);
			insert(target, div1, anchor);

			if (!mounted) {
				dispose = [
					listen(div0, "click", function () {
						if (is_function(/*centerMap*/ ctx[3](/*windyMap*/ ctx[1]))) /*centerMap*/ ctx[3](/*windyMap*/ ctx[1]).apply(this, arguments);
					}),
					listen(div1, "click", /*followship*/ ctx[4])
				];

				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty & /*gpsState*/ 1 && t3_value !== (t3_value = /*gpsState*/ ctx[0].lat.toFixed(5) + "")) set_data(t3, t3_value);
			if (dirty & /*gpsState*/ 1 && t7_value !== (t7_value = /*gpsState*/ ctx[0].lon.toFixed(5) + "")) set_data(t7, t7_value);
			if (dirty & /*gpsState*/ 1 && t11_value !== (t11_value = (/*gpsState*/ ctx[0].sog ?? 'N/A') + "")) set_data(t11, t11_value);
			if (dirty & /*gpsState*/ 1 && t15_value !== (t15_value = (/*gpsState*/ ctx[0].cog ?? 'N/A') + "")) set_data(t15, t15_value);
		},
		d(detaching) {
			if (detaching) {
				detach(p0);
				detach(t1);
				detach(p1);
				detach(t5);
				detach(p2);
				detach(t9);
				detach(p3);
				detach(t13);
				detach(p4);
				detach(t17);
				detach(div0);
				detach(t19);
				detach(div1);
			}

			mounted = false;
			run_all(dispose);
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t1;
	let link;
	let t2;
	let section;
	let div1;
	let t4;
	let p0;
	let t7;
	let p1;
	let t9;
	let p2;
	let label;
	let t11;
	let select;
	let option0;
	let option1;
	let option2;
	let option3;
	let option4;
	let option5;
	let option6;
	let t19;
	let div2;
	let t21;
	let div3;
	let t23;
	let t24;
	let div4;
	let mounted;
	let dispose;
	let if_block = /*gpsState*/ ctx[0].lat && /*gpsState*/ ctx[0].lon && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${title}`;
			t1 = space();
			link = element("link");
			t2 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${title}`;
			t4 = space();
			p0 = element("p");
			p0.innerHTML = `A plugin by <a href="https://github.com/YannKerherve">Yann Kerhervé</a>`;
			t7 = space();
			p1 = element("p");
			p1.innerHTML = `<center>🛳️</center>`;
			t9 = space();
			p2 = element("p");
			label = element("label");
			label.textContent = "Baud Rate:";
			t11 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = "115200";
			option1 = element("option");
			option1.textContent = "74880";
			option2 = element("option");
			option2.textContent = "57600";
			option3 = element("option");
			option3.textContent = "38400";
			option4 = element("option");
			option4.textContent = "19200";
			option5 = element("option");
			option5.textContent = "9600";
			option6 = element("option");
			option6.textContent = "4800";
			t19 = space();
			div2 = element("div");
			div2.textContent = "Connect to GPS";
			t21 = space();
			div3 = element("div");
			div3.textContent = "Disconnect";
			t23 = space();
			if (if_block) if_block.c();
			t24 = space();
			div4 = element("div");
			attr(div0, "class", "plugin__mobile-header");
			attr(link, "rel", "stylesheet");
			attr(link, "href", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(label, "for", "baudrate");
			option0.__value = "115200";
			set_input_value(option0, option0.__value);
			option1.__value = "74880";
			set_input_value(option1, option1.__value);
			option2.__value = "57600";
			set_input_value(option2, option2.__value);
			option3.__value = "38400";
			set_input_value(option3, option3.__value);
			option4.__value = "19200";
			set_input_value(option4, option4.__value);
			option5.__value = "9600";
			set_input_value(option5, option5.__value);
			option6.__value = "4800";
			set_input_value(option6, option6.__value);
			attr(select, "name", "baurate");
			attr(select, "id", "baudrate");
			attr(div2, "class", "button");
			attr(div3, "class", "button");
			attr(section, "class", "plugin__content");
			attr(div4, "id", "windy");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, link, anchor);
			insert(target, t2, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t4);
			append(section, p0);
			append(section, t7);
			append(section, p1);
			append(section, t9);
			append(section, p2);
			append(p2, label);
			append(p2, t11);
			append(p2, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			append(select, option3);
			append(select, option4);
			append(select, option5);
			append(select, option6);
			append(section, t19);
			append(section, div2);
			append(section, t21);
			append(section, div3);
			append(section, t23);
			if (if_block) if_block.m(section, null);
			insert(target, t24, anchor);
			insert(target, div4, anchor);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[5]),
					listen(div2, "click", /*connectSerial*/ ctx[2]),
					listen(div3, "click", deco)
				];

				mounted = true;
			}
		},
		p(ctx, [dirty]) {
			if (/*gpsState*/ ctx[0].lat && /*gpsState*/ ctx[0].lon) {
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
				detach(div0);
				detach(t1);
				detach(link);
				detach(t2);
				detach(section);
				detach(t24);
				detach(div4);
			}

			if (if_block) if_block.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

const title = 'GPS Position Plugin';

async function deco() {
	history.go(0);
}

function parseLat(val, dir) {
	const d = parseInt(val.slice(0, 2), 10);
	const m = parseFloat(val.slice(2));
	let lat = d + m / 60;
	if (dir === 'S') lat *= -1;
	return lat;
}

function parseLon(val, dir) {
	const d = parseInt(val.slice(0, 3), 10);
	const m = parseFloat(val.slice(3));
	let lon = d + m / 60;
	if (dir === 'W') lon *= -1;
	return lon;
}

function computeCOG(lat1, lon1, lat2, lon2) {
	const toRad = deg => deg * Math.PI / 180;
	const toDeg = rad => rad * 180 / Math.PI;
	const dLon = toRad(lon2 - lon1);
	const φ1 = toRad(lat1);
	const φ2 = toRad(lat2);
	const y = Math.sin(dLon) * Math.cos(φ2);
	const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dLon);
	let brng = Math.atan2(y, x);
	brng = toDeg(brng);
	return (brng + 360) % 360;
}

function instance($$self, $$props, $$invalidate) {
	let port = null;
	let lineBuffer = '';
	let lastLat = null;
	let lastLon = null;
	let follow = 0;

	let gpsState = {
		lat: null,
		lon: null,
		cog: null,
		sog: null,
		courseVector: null,
		trace: [],
		following: false
	};

	let windyMap;
	let tracePolyline = null;

	async function connectSerial() {

		try {
			port = await navigator.serial.requestPort();
			const baudSelect = document.getElementById('baudrate');
			const baudRate = baudSelect.value;
			await port.open({ baudRate: parseInt(baudRate) });
			const decoder = new TextDecoderStream();
			const inputDone = port.readable.pipeTo(decoder.writable);
			const inputStream = decoder.readable;
			const reader = inputStream.getReader();
			lineBuffer = '';

			while (true) {
				const { value, done } = await reader.read();
				if (done) break;
				lineBuffer += value;
				let newlineIndex;

				while ((newlineIndex = lineBuffer.indexOf('\n')) >= 0) {
					const line = lineBuffer.slice(0, newlineIndex).trim();
					lineBuffer = lineBuffer.slice(newlineIndex + 1);

					if (line.startsWith('$')) {
						console.log('Trame complète :', line);
						parseNMEASentence(line);
						drawTrace(windyMap);
						drawBoatMarker(windyMap);
						updateMapPosition(windyMap);

						if (follow == 1) {
							centerMap(windyMap);
						}
					}
				}
			}
		} catch(err) {
			`Erreur de connexion: ${err.message || err}`;
			console.error('Erreur de connexion au port COM:', err);
		} finally {
			cleanup();
		}
	}

	async function cleanup() {

		if (port) {
			try {
				await port.close();
			} catch(err) {
				console.warn('Erreur lors de la fermeture du port:', err);
			}
		}
	}

	function centerMap(map) {
		map.setView([gpsState.lat, gpsState.lon]);
	}

	function parseNMEASentence(sentence) {
		const parts = sentence.split(',');

		if (sentence.startsWith('$GPRMC') || sentence.startsWith('$GNRMC')) {
			if (parts[2] === 'A') {
				$$invalidate(0, gpsState.lat = parseLat(parts[3], parts[4]), gpsState);
				$$invalidate(0, gpsState.lon = parseLon(parts[5], parts[6]), gpsState);
				$$invalidate(0, gpsState.sog = parseFloat(parts[7]), gpsState);
				$$invalidate(0, gpsState.cog = parseFloat(parts[8]), gpsState);
			}
		} else if (sentence.startsWith('$GPGLL')) {
			$$invalidate(0, gpsState.lat = parseLat(parts[1], parts[2]), gpsState);
			$$invalidate(0, gpsState.lon = parseLon(parts[3], parts[4]), gpsState);
		} else if (sentence.startsWith('$GPGGA')) {
			$$invalidate(0, gpsState.lat = parseLat(parts[2], parts[3]), gpsState);
			$$invalidate(0, gpsState.lon = parseLon(parts[4], parts[5]), gpsState);
		} else if (sentence.startsWith('$GPVTG')) {
			$$invalidate(0, gpsState.cog = parseFloat(parts[3]), gpsState);
			$$invalidate(0, gpsState.sog = parseFloat(parts[7]), gpsState);
		}

		if (gpsState.lat && gpsState.lon) {
			if (!gpsState.cog || isNaN(gpsState.cog)) {
				if (lastLat !== null && lastLon !== null) {
					$$invalidate(0, gpsState.cog = computeCOG(lastLat, lastLon, gpsState.lat, gpsState.lon), gpsState);
				}
			}

			lastLat = gpsState.lat;
			lastLon = gpsState.lon;
		}
	}

	let boatMarker = null;

	function drawBoatMarker(map) {
		if (!gpsState.lat || !gpsState.lon || isNaN(gpsState.cog)) return;
		const position = L.latLng(gpsState.lat, gpsState.lon);
		const course = gpsState.cog;

		const icon = L.divIcon({
			className: '',
			html: `
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 100 100" style="transform: rotate(${course}deg);">
                <polygon points="50,0 90,100 50,80 10,100" fill="red" stroke="black" stroke-width="3"/>
            </svg>
        `,
			iconSize: [40, 40],
			iconAnchor: [20, 20]
		});

		if (!boatMarker) {
			boatMarker = L.marker(position, { icon }).addTo(map);
		} else {
			boatMarker.setLatLng(position);
			boatMarker.setIcon(icon);
		}
	}

	function followship() {
		if (follow == 1) {
			follow = 0;
		} else {
			follow = 1;
		}
	}

	function drawTrace(map) {
		if (!gpsState.lat || !gpsState.lon) return;
		const newPoint = [gpsState.lat, gpsState.lon];
		gpsState.trace.push(newPoint);

		if (!tracePolyline) {
			tracePolyline = L.polyline(gpsState.trace, { color: 'blue' }).addTo(map);
		} else {
			tracePolyline.setLatLngs(gpsState.trace);
		}
	}

	function updateMapPosition(map) {
		if (gpsState.following && gpsState.lat && gpsState.lon) {
			map.panTo([gpsState.lat, gpsState.lon]);
		}
	}

	function createButtons(map) {
		const recenterBtn = L.control({ position: 'topleft' });

		recenterBtn.onAdd = function () {
			const btn = L.DomUtil.create('button', 'recenter-btn');
			btn.innerText = 'Recenter';

			btn.onclick = () => {
				if (gpsState.lat && gpsState.lon) {
					map.setView([gpsState.lat, gpsState.lon]);
				}
			};

			return btn;
		};

		recenterBtn.addTo(map);
		const followBtn = L.control({ position: 'topleft' });

		followBtn.onAdd = function () {
			const btn = L.DomUtil.create('button', 'follow-btn');
			btn.innerText = 'Follow Boat';

			btn.onclick = () => {
				$$invalidate(0, gpsState.following = !gpsState.following, gpsState);
				btn.innerText = gpsState.following ? 'Unfollow Boat' : 'Follow Boat';
			};

			return btn;
		};

		followBtn.addTo(map);
	}

	onMount(() => {
		window.addEventListener('beforeunload', cleanup);
		$$invalidate(1, windyMap = map);
		createButtons(windyMap);
	});

	onDestroy(() => {
		cleanup();
		window.removeEventListener('beforeunload', cleanup);
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	return [gpsState, windyMap, connectSerial, centerMap, followship, click_handler];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, {});
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
