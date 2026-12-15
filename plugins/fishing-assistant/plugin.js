const __pluginConfig =  {
  "name": "windy-plugin-fishing-assistant",
  "version": "1.1.1",
  "icon": "🎣",
  "title": "Fishing Index",
  "description": "A weather assistant for anglers: calculates the current and future fishing index from Windy data, with pressure trend, wind, temperature, humidity, waves, sea surface temperature, sunrise/sunset and prime-time windows. Supports English & 简体中文.",
  "author": "HarryChen-10086",
  "repository": "https://github.com/HarryChen-10086/windy-plugin-fishing-assistant",
  "desktopUI": "rhpane",
  "desktopWidth": 540,
  "mobileUI": "fullscreen",
  "routerPath": "/fishing-assistant/:lat?/:lon?",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "private": false,
  "built": 1795242573431,
  "builtReadable": "2026-11-21T06:29:33.431Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import { getGPSlocation } from '@windy/geolocation';
const { getGPSlocation } = W.geolocation;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { setUrl, setTitle } from '@windy/location';
const { setUrl, setTitle } = W.location;

// transformCode: import * as reverse from '@windy/reverseName';
const reverse = W.reverseName;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import metrics from '@windy/metrics';
const metrics = W.metrics;

// transformCode: import { normalizeLatLon } from '@windy/utils';
const { normalizeLatLon } = W.utils;

// transformCode: import { getPointForecastData, getCapAlertsSummary } from '@windy/fetch';
const { getPointForecastData, getCapAlertsSummary } = W.fetch;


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
 * @template {keyof SVGElementTagNameMap} K
 * @param {K} name
 * @returns {SVGElement}
 */
function svg_element(name) {
	return document.createElementNS('http://www.w3.org/2000/svg', name);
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
    name: 'windy-plugin-fishing-assistant'};

/**
 * Windy 点预报（node-forecast v3）数据的本地类型声明。
 * 字段与 Windy 客户端返回的数据保持一致，方便本插件类型安全地使用。
 */ /** 插件支持的语言 */ /** 天气状况图标码（与 Windy 客户端 WeatherConditionIcon 枚举一致） */ var WeatherConditionIcon = /*#__PURE__*/ function(WeatherConditionIcon) {
    WeatherConditionIcon[WeatherConditionIcon["Clear"] = 1] = "Clear";
    WeatherConditionIcon[WeatherConditionIcon["MostlyClear"] = 2] = "MostlyClear";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudy"] = 3] = "PartlyCloudy";
    WeatherConditionIcon[WeatherConditionIcon["Overcast"] = 4] = "Overcast";
    WeatherConditionIcon[WeatherConditionIcon["MostlyClearRain"] = 5] = "MostlyClearRain";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudyRain"] = 6] = "PartlyCloudyRain";
    WeatherConditionIcon[WeatherConditionIcon["OvercastRain"] = 7] = "OvercastRain";
    WeatherConditionIcon[WeatherConditionIcon["MostlyClearSnow"] = 8] = "MostlyClearSnow";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudySnow"] = 9] = "PartlyCloudySnow";
    WeatherConditionIcon[WeatherConditionIcon["OvercastSnow"] = 10] = "OvercastSnow";
    WeatherConditionIcon[WeatherConditionIcon["MostlyClearRainWithSnow"] = 11] = "MostlyClearRainWithSnow";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudyRainWithSnow"] = 12] = "PartlyCloudyRainWithSnow";
    WeatherConditionIcon[WeatherConditionIcon["OvercastRainWithSnow"] = 13] = "OvercastRainWithSnow";
    WeatherConditionIcon[WeatherConditionIcon["OvercastThunderstormRain"] = 14] = "OvercastThunderstormRain";
    WeatherConditionIcon[WeatherConditionIcon["OvercastThunderstormSnow"] = 15] = "OvercastThunderstormSnow";
    WeatherConditionIcon[WeatherConditionIcon["OvercastThunderstormRainWithSnow"] = 16] = "OvercastThunderstormRainWithSnow";
    WeatherConditionIcon[WeatherConditionIcon["Fog"] = 17] = "Fog";
    WeatherConditionIcon[WeatherConditionIcon["MostlyClearShowers"] = 18] = "MostlyClearShowers";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudyShowers"] = 19] = "PartlyCloudyShowers";
    WeatherConditionIcon[WeatherConditionIcon["OvercastShowers"] = 20] = "OvercastShowers";
    WeatherConditionIcon[WeatherConditionIcon["PartlyCloudyThunderstormRain"] = 21] = "PartlyCloudyThunderstormRain";
    WeatherConditionIcon[WeatherConditionIcon["ClearFog"] = 22] = "ClearFog";
    WeatherConditionIcon[WeatherConditionIcon["ThunderstormOvercast"] = 23] = "ThunderstormOvercast";
    WeatherConditionIcon[WeatherConditionIcon["ThunderstormPartlyCloudy"] = 24] = "ThunderstormPartlyCloudy";
    return WeatherConditionIcon;
}({});
/** 月相枚举（与 Windy 客户端 MoonPhase 枚举一致） */ var MoonPhase = /*#__PURE__*/ function(MoonPhase) {
    MoonPhase[MoonPhase["NewMoon"] = 1] = "NewMoon";
    MoonPhase[MoonPhase["WaxingCrescent"] = 2] = "WaxingCrescent";
    MoonPhase[MoonPhase["FirstQuarter"] = 3] = "FirstQuarter";
    MoonPhase[MoonPhase["WaxingGibbous"] = 4] = "WaxingGibbous";
    MoonPhase[MoonPhase["FullMoon"] = 5] = "FullMoon";
    MoonPhase[MoonPhase["WaningGibbous"] = 6] = "WaningGibbous";
    MoonPhase[MoonPhase["LastQuarter"] = 7] = "LastQuarter";
    MoonPhase[MoonPhase["WaningCrescent"] = 8] = "WaningCrescent";
    return MoonPhase;
}({});

/** 英文翻译表（默认语言） */ const en = {
    // 工具栏
    model: 'Model',
    locateMe: '📍 Locate me',
    clickHint: 'Click anywhere on the map to change the fishing spot 🗺️',
    switchLang: '中文',
    // 状态
    loading: '⏳ Loading Windy weather data…',
    // 当前钓鱼指数
    currentIndex: 'Current Fishing Index',
    todayBest: "Day's best: {time} ({weekday})",
    forecastTime: 'Forecast',
    timeHint: '🕐 Move the Windy time slider to preview the index at another time.',
    scorePressure: 'Pressure',
    scoreWeather: 'Weather',
    scoreWind: 'Wind',
    scoreTemp: 'Temperature',
    scoreTime: 'Time of day',
    scoreMoon: 'Moon',
    // 月相名称按界面语言取词，括号用半角（英文界面不应出现中文全角括号）
    moonLine: 'Moon ({phase})',
    scoreSafety: 'Safety',
    // 恶劣天气警示
    severeTitle: 'Adverse Conditions',
    severeEndAt: 'Estimated end: {time}',
    severePersist: 'May persist for the forecast period',
    // 当前气象条件
    currentConditions: 'Current Conditions',
    lblTemp: 'Temp',
    lblFeels: 'Feels like',
    lblWind: 'Wind',
    lblDir: 'Direction',
    lblGust: 'Gust',
    lblPressure: 'Pressure',
    lblTrend: 'Trend',
    lblHumidity: 'Humidity',
    lblClouds: 'Clouds',
    lblPrecip: 'Precip',
    // 点预报的降水量是"每个时间步的累计量"（3h 步长即 mm/3h），标签必须带上窗口
    lblPrecipStep: 'Precip ({h}h)',
    lblMoon: 'Moon',
    lblElevation: 'Elevation',
    // 日出日落与黄金时段
    sunTitle: 'Sunrise / Sunset & Prime Time',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    primeMorning: 'Morning prime time',
    primeEvening: 'Evening prime time',
    primeEst: 'Est. index {score} ({level})',
    // 未来几天
    nextHours: 'Next Hours Fishing Index',
    hourlyStep: '{h}h steps',
    nextDays: 'Next Days Fishing Index',
    today: 'Today',
    dayLabel: '{day}',
    dayBest: 'Best {time} · Avg {avg}',
    predictability: 'Predictability {p}%',
    // 海浪与海况
    wavesTitle: 'Waves & Sea State',
    lblWaveHeight: 'Wave height',
    lblPeriod: 'Period',
    lblWaveDir: 'Direction',
    lblSwell1: 'Swell 1',
    lblSeaTemp: 'Sea temp',
    lblWavePower: 'Wave power',
    // 天气预警
    alertsTitle: 'Weather Alerts',
    modelLabel: 'Model:',
    // 地图图层
    layersTitle: 'Quick Map Layers',
    layerWind: 'Wind',
    layerGust: 'Gust',
    layerRain: 'Rain',
    layerTemp: 'Temp',
    layerWaves: 'Waves',
    layerSST: 'SST',
    // 其它
    windSuffix: '',
    footer: 'Data source: Windy point forecast API ({model}, updated {time}). The index is for reference only — always check local conditions. 🎣',
    pluginName: 'Fishing Index',
    // 页面底部的项目地址
    projectLink: 'Project page on GitHub',
    // 状态与错误提示
    stable: 'Stable',
    errNoForecast: "No forecast data for this spot (it may be outside the selected model's coverage)",
    errFetchFailed: 'Failed to fetch weather data',
    errGps: 'Unable to get your GPS position',
    // 失败后重试按钮
    retry: 'Retry'
};
/** 中文翻译表 */ const zh = {
    model: '模型',
    locateMe: '📍 定位到我',
    clickHint: '点击地图任意位置可更换钓点 🗺️',
    switchLang: 'English',
    loading: '⏳ 正在获取 Windy 气象数据…',
    currentIndex: '当前钓鱼指数',
    todayBest: '当日最佳：{time}（{weekday}）',
    forecastTime: '预报时刻',
    timeHint: '🕐 拖动 Windy 时间条可预览其他时刻的指数。',
    scorePressure: '气压趋势',
    scoreWeather: '天气状况',
    scoreWind: '风力',
    scoreTemp: '温度',
    scoreTime: '时段',
    scoreMoon: '月相',
    moonLine: '月相（{phase}）',
    scoreSafety: '安全',
    // 恶劣天气警示
    severeTitle: '恶劣天气提示',
    severeEndAt: '预计结束：{time}',
    severePersist: '预计将持续至预报期末',
    currentConditions: '当前气象条件',
    lblTemp: '气温',
    lblFeels: '体感',
    lblWind: '风力',
    lblDir: '风向',
    lblGust: '阵风',
    lblPressure: '气压',
    lblTrend: '趋势',
    lblHumidity: '湿度',
    lblClouds: '云量',
    lblPrecip: '降水',
    lblPrecipStep: '降水（{h}h）',
    lblMoon: '月相',
    lblElevation: '海拔',
    sunTitle: '日出日落与黄金时段',
    sunrise: '日出',
    sunset: '日落',
    primeMorning: '清晨黄金时段',
    primeEvening: '傍晚黄金时段',
    primeEst: '预计指数 {score}（{level}）',
    nextHours: '未来小时钓鱼指数',
    hourlyStep: '{h}h 步长',
    nextDays: '未来几天钓鱼指数',
    today: '今天',
    dayLabel: '{day}日',
    dayBest: '最佳时段 {time} · 均分 {avg}',
    predictability: '可预报性 {p}%',
    wavesTitle: '海浪与海况',
    lblWaveHeight: '浪高',
    lblPeriod: '周期',
    lblWaveDir: '浪向',
    lblSwell1: '涌浪1',
    lblSeaTemp: '海表温度',
    lblWavePower: '波功率',
    alertsTitle: '天气预警',
    modelLabel: '模型：',
    layersTitle: '地图图层快捷切换',
    layerWind: '风',
    layerGust: '阵风',
    layerRain: '雨',
    layerTemp: '温度',
    layerWaves: '浪',
    layerSST: '海温',
    windSuffix: '风',
    footer: '数据来源：Windy 点预报接口（{model}，更新时间 {time}）。指数仅供参考，请结合当地实况判断。🎣',
    pluginName: '钓鱼指数',
    // 页面底部的项目地址
    projectLink: '项目地址',
    // 状态与错误提示
    stable: '稳定',
    errNoForecast: '未取得该地点的预报数据（可能不在所选模型的覆盖范围内）',
    errFetchFailed: '获取气象数据失败',
    errGps: '无法获取 GPS 位置',
    retry: '重试'
};
/** 全部翻译表 */ const translations = {
    en,
    zh
};
/** 当前语言（模块级，供脚本辅助函数默认使用） */ let currentLang = 'en';
const setLang = (l)=>{
    currentLang = l;
};
/** 纯翻译函数：按语言取词并做 {var} 插值 */ const translate = (key, vars, lang = currentLang)=>{
    let s = translations[lang]?.[key] ?? translations.en[key] ?? key;
    if (vars) {
        for (const [k, v] of Object.entries(vars)){
            s = s.split(`{${k}}`).join(String(v));
        }
    }
    return s;
};
/**
 * 检测用户语言：Windy 的 usedLang / lang 设置优先（简体中文 'zh' → 中文），
 * 其次回退到浏览器语言（zh* → 中文），默认英语。
 */ const detectLang = ()=>{
    try {
        const windyLang = store.get('usedLang') || store.get('lang');
        if (typeof windyLang === 'string') {
            const low = windyLang.toLowerCase();
            if (low === 'zh' || low === 'zh-cn' || low === 'zh-hans' || low === 'zh-cn.utf-8') {
                return 'zh';
            }
        }
    } catch  {
    /* store 未就绪时忽略 */ }
    try {
        const nav = (typeof navigator !== 'undefined' ? navigator.language : '') || '';
        if (nav.toLowerCase().startsWith('zh')) {
            return 'zh';
        }
    } catch  {
    /* 忽略 */ }
    return 'en';
};
/* ---------- 展示类辅助函数（语言相关） ---------- */ const WEATHER_TEXTS = {
    en: {
        [WeatherConditionIcon.Clear]: {
            text: 'Clear',
            emoji: '☀️'
        },
        [WeatherConditionIcon.MostlyClear]: {
            text: 'Mostly clear',
            emoji: '🌤️'
        },
        [WeatherConditionIcon.PartlyCloudy]: {
            text: 'Partly cloudy',
            emoji: '⛅'
        },
        [WeatherConditionIcon.Overcast]: {
            text: 'Overcast',
            emoji: '☁️'
        },
        [WeatherConditionIcon.MostlyClearRain]: {
            text: 'Clear, then rain',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.PartlyCloudyRain]: {
            text: 'Cloudy, rain',
            emoji: '🌧️'
        },
        [WeatherConditionIcon.OvercastRain]: {
            text: 'Overcast, rain',
            emoji: '🌧️'
        },
        [WeatherConditionIcon.MostlyClearSnow]: {
            text: 'Snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.PartlyCloudySnow]: {
            text: 'Snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastSnow]: {
            text: 'Snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.MostlyClearRainWithSnow]: {
            text: 'Rain & snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.PartlyCloudyRainWithSnow]: {
            text: 'Rain & snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastRainWithSnow]: {
            text: 'Rain & snow',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastThunderstormRain]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.OvercastThunderstormSnow]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.OvercastThunderstormRainWithSnow]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.PartlyCloudyThunderstormRain]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.ThunderstormOvercast]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.ThunderstormPartlyCloudy]: {
            text: 'Thunderstorm',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.Fog]: {
            text: 'Fog',
            emoji: '🌫️'
        },
        [WeatherConditionIcon.ClearFog]: {
            text: 'Fog',
            emoji: '🌫️'
        },
        [WeatherConditionIcon.MostlyClearShowers]: {
            text: 'Scattered showers',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.PartlyCloudyShowers]: {
            text: 'Showers',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.OvercastShowers]: {
            text: 'Showers',
            emoji: '🌦️'
        }
    },
    zh: {
        [WeatherConditionIcon.Clear]: {
            text: '晴',
            emoji: '☀️'
        },
        [WeatherConditionIcon.MostlyClear]: {
            text: '大部晴朗',
            emoji: '🌤️'
        },
        [WeatherConditionIcon.PartlyCloudy]: {
            text: '多云',
            emoji: '⛅'
        },
        [WeatherConditionIcon.Overcast]: {
            text: '阴',
            emoji: '☁️'
        },
        [WeatherConditionIcon.MostlyClearRain]: {
            text: '晴转雨',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.PartlyCloudyRain]: {
            text: '多云有雨',
            emoji: '🌧️'
        },
        [WeatherConditionIcon.OvercastRain]: {
            text: '阴雨',
            emoji: '🌧️'
        },
        [WeatherConditionIcon.MostlyClearSnow]: {
            text: '雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.PartlyCloudySnow]: {
            text: '雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastSnow]: {
            text: '雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.MostlyClearRainWithSnow]: {
            text: '雨夹雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.PartlyCloudyRainWithSnow]: {
            text: '雨夹雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastRainWithSnow]: {
            text: '雨夹雪',
            emoji: '🌨️'
        },
        [WeatherConditionIcon.OvercastThunderstormRain]: {
            text: '雷暴',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.OvercastThunderstormSnow]: {
            text: '雷暴',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.OvercastThunderstormRainWithSnow]: {
            text: '雷暴',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.PartlyCloudyThunderstormRain]: {
            text: '雷阵雨',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.ThunderstormOvercast]: {
            text: '雷暴',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.ThunderstormPartlyCloudy]: {
            text: '雷暴',
            emoji: '⛈️'
        },
        [WeatherConditionIcon.Fog]: {
            text: '雾',
            emoji: '🌫️'
        },
        [WeatherConditionIcon.ClearFog]: {
            text: '雾',
            emoji: '🌫️'
        },
        [WeatherConditionIcon.MostlyClearShowers]: {
            text: '阵雨',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.PartlyCloudyShowers]: {
            text: '阵雨',
            emoji: '🌦️'
        },
        [WeatherConditionIcon.OvercastShowers]: {
            text: '阵雨',
            emoji: '🌦️'
        }
    }
};
/** 天气图标 -> 描述 + emoji */ const weatherText = (icon, lang = currentLang)=>WEATHER_TEXTS[lang][icon] ?? {
        text: '—',
        emoji: '❓'
    };
const MOON_TEXTS = {
    en: {
        [MoonPhase.NewMoon]: 'New moon',
        [MoonPhase.WaxingCrescent]: 'Waxing crescent',
        [MoonPhase.FirstQuarter]: 'First quarter',
        [MoonPhase.WaxingGibbous]: 'Waxing gibbous',
        [MoonPhase.FullMoon]: 'Full moon',
        [MoonPhase.WaningGibbous]: 'Waning gibbous',
        [MoonPhase.LastQuarter]: 'Last quarter',
        [MoonPhase.WaningCrescent]: 'Waning crescent'
    },
    zh: {
        [MoonPhase.NewMoon]: '新月',
        [MoonPhase.WaxingCrescent]: '娥眉月',
        [MoonPhase.FirstQuarter]: '上弦月',
        [MoonPhase.WaxingGibbous]: '盈凸月',
        [MoonPhase.FullMoon]: '满月',
        [MoonPhase.WaningGibbous]: '亏凸月',
        [MoonPhase.LastQuarter]: '下弦月',
        [MoonPhase.WaningCrescent]: '残月'
    }
};
/** 月相中文/英文名 */ const moonPhaseText = (phase, lang = currentLang)=>MOON_TEXTS[lang][phase] ?? '—';
const COMPASS = {
    en: [
        'N',
        'NE',
        'E',
        'SE',
        'S',
        'SW',
        'W',
        'NW'
    ],
    zh: [
        '北',
        '东北',
        '东',
        '东南',
        '南',
        '西南',
        '西',
        '西北'
    ]
};
/** 风向（度）-> 方位 */ const dir2compass = (deg, lang = currentLang)=>{
    if (deg === null || deg === undefined || Number.isNaN(deg)) {
        return '--';
    }
    return COMPASS[lang][Math.round((deg % 360 + 360) % 360 / 45) % 8];
};
const WEEKDAYS = {
    en: [
        'Sun',
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri',
        'Sat'
    ],
    zh: [
        '周日',
        '周一',
        '周二',
        '周三',
        '周四',
        '周五',
        '周六'
    ]
};
/** 星期（按当地时间） */ const weekdayName = (ts, offsetHours, lang = currentLang)=>{
    const d = new Date(ts + offsetHours * 3600 * 1000);
    return WEEKDAYS[lang][d.getUTCDay()];
};
/** 指数等级文字（0 极佳/Excellent … 4 很差/Very poor） */ const levelLabel = (level, lang = currentLang)=>{
    const labels = {
        en: [
            'Excellent',
            'Good',
            'Fair',
            'Poor',
            'Very poor'
        ],
        zh: [
            '极佳',
            '良好',
            '一般',
            '较差',
            '很差'
        ]
    };
    return labels[lang][level] ?? '—';
};
/**
 * 预警类型 -> 可读文本。
 * Windy 的 CapAlertType 是单字母代码（T=雷暴、H=高温、W=大风…），
 * 这里同时兼容部分来源直接给出的完整英文名。
 *
 * 注意：type 的 E 是「地震」（Earthquake），而 severity 的 E 是「极端」（Extreme），
 * 同一个字母在两套编码里含义不同，查表时不要串用。
 */ const alertTypeText = (type, lang = currentLang)=>{
    const codeMap = {
        T: {
            en: 'Thunderstorm',
            zh: '雷暴'
        },
        R: {
            en: 'Rain',
            zh: '降雨'
        },
        H: {
            en: 'Heat',
            zh: '高温'
        },
        W: {
            en: 'Wind',
            zh: '大风'
        },
        F: {
            en: 'Flood',
            zh: '洪水'
        },
        L: {
            en: 'Low temperature',
            zh: '低温'
        },
        C: {
            en: 'Coastal event',
            zh: '海岸事件'
        },
        I: {
            en: 'Fire',
            zh: '火险'
        },
        G: {
            en: 'Fog',
            zh: '雾'
        },
        N: {
            en: 'Tornado',
            zh: '龙卷风'
        },
        Q: {
            en: 'Air quality',
            zh: '空气质量'
        },
        S: {
            en: 'Snow / ice',
            zh: '降雪'
        },
        A: {
            en: 'Avalanche',
            zh: '雪崩'
        },
        P: {
            en: 'Hail',
            zh: '冰雹'
        },
        V: {
            en: 'Volcanic ash',
            zh: '火山灰'
        },
        E: {
            en: 'Earthquake',
            zh: '地震'
        },
        M: {
            en: 'Landslide',
            zh: '滑坡'
        },
        '-': {
            en: 'Unknown hazard',
            zh: '未知灾害'
        }
    };
    const code = codeMap[type];
    if (code) {
        return lang === 'en' ? code.en : code.zh;
    }
    // 兼容完整英文名（例如 Thunderstorm、Heat、Wind…）
    const fullMap = {
        Wind: {
            en: 'Wind',
            zh: '大风'
        },
        Rain: {
            en: 'Rain',
            zh: '降雨'
        },
        Thunderstorm: {
            en: 'Thunderstorm',
            zh: '雷暴'
        },
        Snow: {
            en: 'Snow / ice',
            zh: '降雪'
        },
        Fog: {
            en: 'Fog',
            zh: '雾'
        },
        Temperature: {
            en: 'Temperature',
            zh: '温度'
        },
        Heat: {
            en: 'Heat',
            zh: '高温'
        },
        Cold: {
            en: 'Low temperature',
            zh: '低温'
        },
        Flood: {
            en: 'Flood',
            zh: '洪水'
        },
        CoastalEvent: {
            en: 'Coastal event',
            zh: '海岸事件'
        },
        Avalanche: {
            en: 'Avalanche',
            zh: '雪崩'
        },
        Fire: {
            en: 'Fire',
            zh: '火险'
        },
        Tornado: {
            en: 'Tornado',
            zh: '龙卷风'
        },
        Hail: {
            en: 'Hail',
            zh: '冰雹'
        },
        VolcanicAsh: {
            en: 'Volcanic ash',
            zh: '火山灰'
        },
        Earthquake: {
            en: 'Earthquake',
            zh: '地震'
        },
        Landslide: {
            en: 'Landslide',
            zh: '滑坡'
        },
        AirQuality: {
            en: 'Air quality',
            zh: '空气质量'
        },
        SnowIce: {
            en: 'Snow / ice',
            zh: '降雪'
        }
    };
    const full = fullMap[type];
    return full ? lang === 'en' ? full.en : full.zh : type;
};
/**
 * 预警级别 -> 可读文本。
 * Windy 的 CapAlertSeverity 是单字母代码（M=中度、S=严重、E=极端、A=未知）。
 *
 * 注意：此处的 E 是「极端」（Extreme），与 alertTypeText 里 type 的 E（地震 Earthquake）无关，
 * 两套单字母编码互不相通，不要因为字母相同就复用映射。
 */ const alertSeverityText = (sev, lang = currentLang)=>{
    const codeMap = {
        M: {
            en: 'Moderate',
            zh: '中度'
        },
        S: {
            en: 'Severe',
            zh: '严重'
        },
        E: {
            en: 'Extreme',
            zh: '极端'
        },
        A: {
            en: 'Unknown',
            zh: '未知'
        }
    };
    const code = codeMap[sev];
    if (code) {
        return lang === 'en' ? code.en : code.zh;
    }
    // 兼容完整英文名（例如 Moderate、Severe、Extreme、Minor…）
    const fullMap = {
        Minor: {
            en: 'Minor',
            zh: '轻度'
        },
        Moderate: {
            en: 'Moderate',
            zh: '中度'
        },
        Severe: {
            en: 'Severe',
            zh: '严重'
        },
        Extreme: {
            en: 'Extreme',
            zh: '极端'
        },
        Unknown: {
            en: 'Unknown',
            zh: '未知'
        }
    };
    const full = fullMap[sev];
    return full ? lang === 'en' ? full.en : full.zh : sev;
};
/* ---------- 恶劣天气警示 ---------- */ const SEVERE_LABELS = {
    thunder: {
        en: 'Thunderstorm',
        zh: '雷暴'
    },
    rain: {
        en: 'Heavy rain',
        zh: '暴雨'
    },
    snow: {
        en: 'Heavy snow',
        zh: '暴雪'
    },
    wind: {
        en: 'Strong wind',
        zh: '大风'
    },
    waves: {
        en: 'Big waves',
        zh: '大浪'
    },
    temp: {
        en: 'Extreme temperature',
        zh: '极端温度'
    },
    fog: {
        en: 'Dense fog',
        zh: '大雾'
    }
};
const SEVERE_MESSAGES = {
    thunder: {
        en: 'Lightning risk is high — avoid open water and banks.',
        zh: '雷击风险高，请勿在水边或空旷处逗留。'
    },
    rain: {
        en: 'Heavy rainfall may cut fish activity and visibility.',
        zh: '强降水可能降低鱼口，也影响观察与安全。'
    },
    snow: {
        en: 'Heavy snowfall with cold air and low visibility.',
        zh: '降雪大，气温低且能见度差。'
    },
    wind: {
        en: 'Strong wind makes casting and boat handling difficult.',
        zh: '风力大，抛竿与船只操控困难。'
    },
    waves: {
        en: 'Big waves — risky for small boats and shore fishing.',
        zh: '浪高较大，小船或岸边作钓存在风险。'
    },
    temp: {
        en: 'Extreme temperatures stress both fish and anglers.',
        zh: '气温极端，鱼与人都不易适应。'
    },
    fog: {
        en: 'Dense fog with poor visibility.',
        zh: '雾大，能见度低。'
    }
};
const SEVERE_EMOJIS = {
    thunder: '⛈️',
    rain: '🌧️',
    snow: '🌨️',
    wind: '💨',
    waves: '🌊',
    temp: '🌡️',
    fog: '🌫️'
};
/** 恶劣条件标签 */ const severeLabel = (kind, lang = currentLang)=>SEVERE_LABELS[kind][lang];
/** 恶劣条件提示语 */ const severeMsg = (kind, lang = currentLang)=>SEVERE_MESSAGES[kind][lang];
/** 恶劣条件 emoji */ const severeEmoji = (kind)=>SEVERE_EMOJIS[kind] ?? '⚠️';

const HOUR$1 = 3600 * 1000;
const DAY = 24 * HOUR$1;
/**
 * 基准步长（小时）：气压差、降水量、暴雨阈值的打分口径都是按 3 小时累积量标定的。
 *
 * Windy 的点预报既能取 3h 步长（5 天详情），也能取 1h 步长（未来小时），
 * 同一个累计量在不同步长下含义不同（8mm/3h 是中雨，8mm/1h 是暴雨），
 * 因此所有「累计量阈值」都必须先归一到 3h 等效量再比较。
 */ const BASE_STEP_HOURS = 3;
/** 把某个步长的累计量换算成 3h 等效量 */ const toBaseStep = (amount, stepHours)=>amount * (BASE_STEP_HOURS / stepHours);
/** 从时间序列自推实际步长（小时，取相邻差中位数），推不出来时按 3h 处理 */ const stepHoursOf = (ts)=>{
    if (ts.length < 2) {
        return BASE_STEP_HOURS;
    }
    const diffs = ts.slice(1).map((t, i)=>t - ts[i]).filter((d)=>d > 0).sort((a, b)=>a - b);
    if (!diffs.length) {
        return BASE_STEP_HOURS;
    }
    const median = diffs[Math.floor(diffs.length / 2)] / HOUR$1;
    return median > 0 ? median : BASE_STEP_HOURS;
};
/**
 * 指数等级划分（语言无关，只返回等级与颜色）。
 * 等级文字请通过 i18n 的 levelLabel(level, lang) 获取。
 */ const scoreLevel = (score)=>{
    if (score >= 80) {
        return {
            level: 0,
            color: '#2ecc71'
        };
    }
    if (score >= 60) {
        return {
            level: 1,
            color: '#8bc34a'
        };
    }
    if (score >= 40) {
        return {
            level: 2,
            color: '#f1c40f'
        };
    }
    if (score >= 25) {
        return {
            level: 3,
            color: '#e67e22'
        };
    }
    return {
        level: 4,
        color: '#e74c3c'
    };
};
/**
 * 气压趋势得分（0-25）：比较相邻两个时间步的气压差（Pa）。
 *
 * 阈值按 3h 步长标定，`stepHours` 用于把其它步长的压差归一到 3h 等效量，
 * 这样 1h 与 3h 两条数据链路算出来的分数口径一致。
 */ const scorePressure = (pressure, prevPressure, stepHours = BASE_STEP_HOURS)=>{
    if (pressure === null || pressure === undefined || Number.isNaN(pressure)) {
        return 10;
    }
    if (prevPressure === null || prevPressure === undefined || Number.isNaN(prevPressure)) {
        // 无历史数据，仅看绝对值
        const absHpa = pressure / 100; // hPa
        if (absHpa >= 1008 && absHpa <= 1022) {
            return 20;
        }
        if (absHpa >= 1000 && absHpa <= 1030) {
            return 15;
        }
        return 10;
    }
    const diff = toBaseStep(Math.abs(pressure - prevPressure), stepHours); // Pa / 3h 等效
    const abs = pressure / 100; // hPa
    let trend = 0;
    if (diff <= 100) {
        trend = 18;
    } else if (diff <= 200) {
        trend = 15;
    } else if (diff <= 350) {
        trend = 11;
    } else if (diff <= 550) {
        trend = 6;
    } else {
        trend = 2;
    } // 气压骤变
    // 绝对值：中高气压（稳定高压区）额外加分
    let absScore = 0;
    if (abs >= 1008 && abs <= 1022) {
        absScore = 7;
    } else if (abs >= 1000 && abs <= 1030) {
        absScore = 4;
    }
    return Math.min(25, trend + absScore);
};
/** 天气状况得分（0-20）：降水量阈值按 3h 累计量标定，用 stepHours 归一步长 */ const scoreWeather = (icon, precip, stepHours = BASE_STEP_HOURS)=>{
    let base = 10;
    switch(icon){
        case WeatherConditionIcon.Clear:
        case WeatherConditionIcon.MostlyClear:
        case WeatherConditionIcon.PartlyCloudy:
            base = 20;
            break;
        case WeatherConditionIcon.Overcast:
            base = 16;
            break;
        case WeatherConditionIcon.Fog:
        case WeatherConditionIcon.ClearFog:
            base = 10;
            break;
        case WeatherConditionIcon.MostlyClearShowers:
        case WeatherConditionIcon.PartlyCloudyShowers:
        case WeatherConditionIcon.OvercastShowers:
            base = 13;
            break;
        case WeatherConditionIcon.MostlyClearRain:
        case WeatherConditionIcon.PartlyCloudyRain:
        case WeatherConditionIcon.OvercastRain:
            base = 8;
            break;
        case WeatherConditionIcon.MostlyClearSnow:
        case WeatherConditionIcon.PartlyCloudySnow:
        case WeatherConditionIcon.OvercastSnow:
            base = 4;
            break;
        case WeatherConditionIcon.MostlyClearRainWithSnow:
        case WeatherConditionIcon.PartlyCloudyRainWithSnow:
        case WeatherConditionIcon.OvercastRainWithSnow:
            base = 5;
            break;
        case WeatherConditionIcon.OvercastThunderstormRain:
        case WeatherConditionIcon.OvercastThunderstormSnow:
        case WeatherConditionIcon.OvercastThunderstormRainWithSnow:
        case WeatherConditionIcon.PartlyCloudyThunderstormRain:
        case WeatherConditionIcon.ThunderstormOvercast:
        case WeatherConditionIcon.ThunderstormPartlyCloudy:
            base = 2; // 雷暴天气，谨防雷击，钓鱼风险高
            break;
        default:
            base = 10;
    }
    // 降水量过大再扣分（换算成 3h 等效量，避免 1h/3h 口径不一致）
    if (precip !== null && precip !== undefined && !Number.isNaN(precip)) {
        const precip3h = toBaseStep(precip, stepHours);
        if (precip3h > 10) {
            base = Math.min(base, 4);
        } else if (precip3h > 4) {
            base = Math.min(base, 8);
        } else if (precip3h > 1) {
            base = Math.min(base, 13);
        }
    }
    return Math.max(0, Math.min(20, base));
};
/** 风力得分（0-15）：风速单位为 m/s */ const scoreWind = (wind)=>{
    if (wind === null || wind === undefined || Number.isNaN(wind)) {
        return 7;
    }
    const w = Math.abs(wind);
    if (w >= 1.5 && w <= 6) {
        return 15;
    } // 微风拂面，最适宜
    if (w < 1.5 && w > 0.5) {
        return 12;
    }
    if (w <= 0.5) {
        return 9;
    } // 水面太静，鱼口偏差
    if (w > 6 && w <= 9) {
        return 10;
    }
    if (w > 9 && w <= 12) {
        return 5;
    }
    if (w > 12 && w <= 16) {
        return 3;
    }
    return 1; // 大风，抛竿困难且危险
};
/** 温度得分（0-15）：温度为开尔文 */ const scoreTemp = (tempK)=>{
    if (tempK === null || tempK === undefined || Number.isNaN(tempK)) {
        return 7;
    }
    const c = tempK - 273.15;
    if (c >= 10 && c <= 25) {
        return 15;
    }
    if (c >= 5 && c < 10) {
        return 11;
    }
    if (c > 25 && c <= 30) {
        return 11;
    }
    if (c >= 0 && c < 5) {
        return 6;
    }
    if (c > 30 && c <= 35) {
        return 6;
    }
    return 2; // 冰点以下或酷热
};
/** 本地日序号（用固定 UTC 偏移换算，用于把日出/日落平移到目标日期） */ const localDayIndex = (ts, offsetHours)=>Math.floor((ts + offsetHours * HOUR$1) / DAY);
/**
 * 本地日键（Y*10000+M*100+D），按固定 UTC 偏移换算。
 * 供 computeDaily 分组与界面判断"所选时刻属于哪一天"共用，避免两处口径不一致。
 */ const localDayKey = (ts, offsetHours)=>{
    const d = new Date(ts + offsetHours * HOUR$1);
    return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
};
/** 时段得分（0-15）：日出前 2h 至日出后 1.5h、日落前 3h 至日落后 1h 为黄金时段 */ const scoreTimeOfDay = (ts, isDay, celestial)=>{
    if (!celestial) {
        return 8;
    }
    // celestial 只给出"参考日"的日出/日落，这里按本地日差平移，
    // 保证 5 天预报中每一天都用自己的黄金时段参与评分
    const offset = celestial.TZoffset ?? 0;
    const dayShift = localDayIndex(ts, offset) - localDayIndex(celestial.sunriseTs, offset);
    const sunrise = celestial.sunriseTs + dayShift * DAY;
    const sunset = celestial.sunsetTs + dayShift * DAY;
    const morningStart = sunrise - 2 * HOUR$1;
    const morningEnd = sunrise + 1.5 * HOUR$1;
    const eveningStart = sunset - 3 * HOUR$1;
    const eveningEnd = sunset + 1 * HOUR$1;
    if (ts >= morningStart && ts <= morningEnd) {
        return 15;
    }
    if (ts >= eveningStart && ts <= eveningEnd) {
        return 15;
    }
    // 紧邻黄金时段的过渡期
    if (ts >= morningStart - 1 * HOUR$1 && ts <= morningEnd + 1 * HOUR$1) {
        return 12;
    }
    if (ts >= eveningStart - 1 * HOUR$1 && ts <= eveningEnd + 1 * HOUR$1) {
        return 12;
    }
    if (isDay > 0.5) {
        return 9;
    } // 白天其余时间
    return 6; // 深夜
};
/** 月相得分（0-10）：新月/满月前后鱼情较好 */ const scoreMoon = (phase)=>{
    switch(phase){
        case MoonPhase.NewMoon:
        case MoonPhase.FullMoon:
            return 10;
        case MoonPhase.WaxingCrescent:
        case MoonPhase.WaningCrescent:
            return 8; // 接近新月
        case MoonPhase.WaxingGibbous:
        case MoonPhase.WaningGibbous:
            return 6; // 接近满月
        case MoonPhase.FirstQuarter:
        case MoonPhase.LastQuarter:
            return 5;
        default:
            return 5;
    }
};
/** 恶劣天气图标集合 */ const THUNDER_ICONS = [
    14,
    15,
    16,
    21,
    23,
    24
];
const SNOW_ICONS = [
    8,
    9,
    10,
    11,
    12,
    13
];
const FOG_ICONS = [
    17,
    22
];
/** 各恶劣条件对应的安全扣分（负分） */ const SAFETY_PENALTY = {
    thunder: -30,
    wind: -20,
    waves: -20,
    rain: -15,
    snow: -15,
    temp: -10,
    fog: -5
};
/** 判断单个时间步是否存在恶劣条件（降水/降雪阈值按 3h 累计量标定，用 stepHours 归一步长） */ const severeKindsAt = (data, index, waves, wavesIndex, stepHours = BASE_STEP_HOURS)=>{
    const kinds = [];
    const icon = data.icon[index];
    const precip = data.precipAmount[index];
    const snow = data.precipSnowAmount[index];
    const wind = data.wind[index];
    const temp = data.temperature[index];
    if (THUNDER_ICONS.includes(icon)) {
        kinds.push('thunder');
    }
    if (precip !== null && precip !== undefined && !Number.isNaN(precip) && toBaseStep(precip, stepHours) >= 8) {
        kinds.push('rain');
    }
    if (snow !== null && snow !== undefined && !Number.isNaN(snow) && toBaseStep(snow, stepHours) >= 5) {
        kinds.push('snow');
    }
    if (SNOW_ICONS.includes(icon)) {
        kinds.push('snow');
    }
    if (wind !== null && wind !== undefined && !Number.isNaN(wind) && wind >= 10.8) {
        kinds.push('wind');
    }
    if (temp !== null && temp !== undefined && !Number.isNaN(temp)) {
        const c = temp - 273.15;
        if (c <= -15 || c >= 38) {
            kinds.push('temp');
        }
    }
    if (FOG_ICONS.includes(icon)) {
        kinds.push('fog');
    }
    if (waves && wavesIndex !== null) {
        const w = waves.waves[wavesIndex];
        if (w !== null && w !== undefined && !Number.isNaN(w) && w >= 2.5) {
            kinds.push('waves');
        }
    }
    // 去重：同一时间步可能同时命中"降雪量"与"雪图标"，重复项会让安全扣分翻倍
    return [
        ...new Set(kinds)
    ];
};
/** 取评分序列的步长（毫秒，相邻差中位数）；样本不足推不出时返回 0 */ const stepMsOf = (segments)=>{
    if (segments.length < 2) {
        return 0;
    }
    const diffs = segments.slice(1).map((seg, idx)=>seg.ts - segments[idx].ts).filter((d)=>d > 0).sort((a, b)=>a - b);
    if (!diffs.length) {
        return 0;
    }
    return diffs[Math.floor(diffs.length / 2)];
};
/**
 * 计算某恶劣条件预计结束的时间戳（持续到预报期末则为 null）。
 *
 * 返回的是**最后一个该恶劣条件时间步结束的时刻**。原实现直接返回第一个非恶劣步的
 * 时间戳，等于把持续时长多算了一个步长：例如 3h 步长下 09:00 起大风、12:00 转好，
 * 结束时刻应是 12:00（09:00 这一步的结束），旧实现沿用到下一步才停。
 */ const severeEndTs = (segments, kind, startIdx)=>{
    let lastIdx = -1;
    for(let i = startIdx; i < segments.length; i++){
        if (!segments[i].severeKinds.includes(kind)) {
            break;
        }
        lastIdx = i;
    }
    // 起点就没有该恶劣条件，或序列为空
    if (lastIdx === -1) {
        return null;
    }
    // 一直持续到预报期末
    if (lastIdx === segments.length - 1) {
        return null;
    }
    return segments[lastIdx].ts + stepMsOf(segments);
};
/**
 * 在时间戳数组中查找最接近给定时刻的下标；若最近点的偏差超过 maxGapMs 则返回 null。
 *
 * closestIndex 会把越界的查询钳到序列首/末，用在覆盖范围不同的数据源之间
 * （如 5 天大气数据配 3 天浪数据）就会"借用"首尾值，因此需要这个带范围判断的版本。
 */ const closestIndexWithin = (tsArr, ts, maxGapMs)=>{
    if (tsArr.length === 0) {
        return null;
    }
    let best = 0;
    let bestDiff = Infinity;
    tsArr.forEach((t, i)=>{
        const d = Math.abs(t - ts);
        if (d < bestDiff) {
            bestDiff = d;
            best = i;
        }
    });
    // 恰好等于上限仍视为覆盖范围内
    return bestDiff > maxGapMs ? null : best;
};
/** 计算整个时间序列中每个时间步的钓鱼指数（含恶劣条件安全扣分） */ const computeSegments = (data, celestial, waves)=>{
    const n = data.ts.length;
    const result = [];
    // 步长从数据自推：3h（5 天详情）与 1h（未来小时）两条链路共用本函数，
    // 所有累计量阈值都要先归一，否则同一段天气会算出不同分数
    const stepHours = stepHoursOf(data.ts);
    // 海浪数据步长自推（可能被重采样，不能假定与大气数据一致），
    // 容差取 1.5 个浪数据步长：留半格余量，又不至于跨到下一个时间步。
    // 大气数据取 5 天、海浪只取 3 天，若用 closestIndex 则越界查询会一直钳到
    // 浪数据的最后一步，导致第 4-5 天凭空出现"大浪 -20"的扣分。
    const WAVES_MAX_GAP_MS = waves ? 1.5 * stepHoursOf(waves.ts) * HOUR$1 : 0;
    for(let i = 0; i < n; i++){
        const prevPressure = i > 0 ? data.pressure[i - 1] : null;
        const pressure = scorePressure(data.pressure[i], prevPressure, stepHours);
        const weather = scoreWeather(data.icon[i], data.precipAmount[i], stepHours);
        const wind = scoreWind(data.wind[i]);
        const temp = scoreTemp(data.temperature[i]);
        const time = scoreTimeOfDay(data.ts[i], data.isDay[i], celestial);
        const moon = scoreMoon(data.moonPhase[i]);
        const base = pressure + weather + wind + temp + time + moon;
        // 恶劣条件识别与安全扣分
        const wIdx = waves ? closestIndexWithin(waves.ts, data.ts[i], WAVES_MAX_GAP_MS) : null;
        const severeKinds = severeKindsAt(data, i, waves, wIdx, stepHours);
        const penalty = Math.max(-50, severeKinds.reduce((sum, k)=>sum + SAFETY_PENALTY[k], 0));
        result.push({
            ts: data.ts[i],
            hour: data.hour[i],
            total: Math.max(0, Math.round(base + penalty)),
            pressure,
            weather,
            wind,
            temp,
            time,
            moon,
            safety: penalty,
            severeKinds,
            icon: data.icon[i]
        });
    }
    return result;
};
/** 将时间序列聚合为每日钓鱼指数 */ const computeDaily = (data, segments, summary, celestial)=>{
    const offset = celestial?.TZoffset ?? 0;
    // 优先使用 summary（含当日天气与温度），否则按当地时间分组
    const days = [];
    if (summary && summary.length > 0) {
        // summary 的 index/segments 来自远端接口，步长切换或数据截断时可能与本地
        // 评分序列长度对不上。这里逐个夹取区间并跳过空区间/乱序条目，
        // 避免越界时整天被静默丢掉（或抛出异常）。
        let consumedEnd = 0;
        for (const s of summary){
            const start = Math.max(0, Math.min(segments.length, s.index));
            const len = Math.max(0, Math.min(s.segments, segments.length - start));
            // len 为 0 说明整天都落在序列外，无可用评分
            if (len === 0) {
                continue;
            }
            // 起点早于已用游标说明条目重复或乱序，跳过以免同一天被统计两次
            if (start < consumedEnd) {
                continue;
            }
            consumedEnd = start + len;
            const daySegs = segments.slice(start, start + len);
            const best = daySegs.reduce((a, b)=>b.total > a.total ? b : a, daySegs[0]);
            const avg = Math.round(daySegs.reduce((sum, seg)=>sum + seg.total, 0) / daySegs.length);
            days.push({
                day: s.day,
                timestamp: s.timestamp,
                best,
                avg,
                icon: s.icon,
                tempMax: s.tempMax,
                tempMin: s.tempMin,
                predictability: s.predictability ?? null
            });
        }
    } else {
        const groups = new Map();
        segments.forEach((seg)=>{
            const key = localDayKey(seg.ts, offset);
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(seg);
        });
        // 原来用 data.ts.indexOf(seg.ts) 逐段查下标，整段聚合是 O(n²)；
        // 这里一次性建 ts → 下标 映射（保留首个下标，与 indexOf 语义一致）
        const tsIndex = new Map();
        data.ts.forEach((t, idx)=>{
            if (!tsIndex.has(t)) {
                tsIndex.set(t, idx);
            }
        });
        const sortedKeys = [
            ...groups.keys()
        ].sort((a, b)=>a - b);
        for (const key of sortedKeys){
            const daySegs = groups.get(key);
            const best = daySegs.reduce((a, b)=>b.total > a.total ? b : a, daySegs[0]);
            const avg = Math.round(daySegs.reduce((sum, seg)=>sum + seg.total, 0) / daySegs.length);
            // 找到当日对应数据索引，取最高/最低温
            let tempMax = null;
            let tempMin = null;
            for (const seg of daySegs){
                const i = tsIndex.get(seg.ts);
                if (i === undefined) {
                    continue;
                }
                const t = data.temperature[i];
                if (t !== null && t !== undefined && !Number.isNaN(t)) {
                    if (tempMax === null || t > tempMax) {
                        tempMax = t;
                    }
                    if (tempMin === null || t < tempMin) {
                        tempMin = t;
                    }
                }
            }
            days.push({
                day: new Date(best.ts + offset * HOUR$1).getUTCDate(),
                timestamp: best.ts,
                best,
                avg,
                icon: best.icon,
                tempMax,
                tempMin,
                predictability: null
            });
        }
    }
    return days;
};
/** 将时间戳格式化为当地时间 "M/D"（如 8/20） */ const formatLocalDate = (ts, offsetHours)=>{
    const d = new Date(ts + offsetHours * HOUR$1);
    return `${d.getUTCMonth() + 1}/${d.getUTCDate()}`;
};
/** 黄金时段（当前日日出/日落前后），date 为该窗口所在日期 */ const primeWindows = (celestial)=>{
    if (!celestial) {
        return [];
    }
    const offset = celestial.TZoffset ?? 0;
    const sunrise = celestial.sunriseTs;
    const sunset = celestial.sunsetTs;
    return [
        {
            kind: 'morning',
            emoji: '🌅',
            date: formatLocalDate(sunrise, offset),
            start: sunrise - 2 * HOUR$1,
            end: sunrise + 1.5 * HOUR$1
        },
        {
            kind: 'evening',
            emoji: '🌇',
            date: formatLocalDate(sunset, offset),
            start: sunset - 3 * HOUR$1,
            end: sunset + 1 * HOUR$1
        }
    ];
};
/** 由气温与露点计算相对湿度（%） */ const relativeHumidity = (tempK, dewK)=>{
    // Number.isNaN(undefined) 为 false，越界/缺数据时漏判会算出 NaN 并显示成 "NaN%"
    if (!Number.isFinite(tempK) || !Number.isFinite(dewK)) {
        return null;
    }
    const T = tempK - 273.15;
    const Td = dewK - 273.15;
    const e = Math.exp(17.625 * Td / (243.04 + Td));
    const es = Math.exp(17.625 * T / (243.04 + T));
    const rh = 100 * (e / es);
    return Math.max(0, Math.min(100, rh));
};
/** 将时间戳格式化为当地时间 "HH:MM" */ const formatLocalTime = (ts, offsetHours)=>{
    const d = new Date(ts + offsetHours * HOUR$1);
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
};
/** 将时间戳格式化为当地时间 "M/D HH:MM"（如 8/20 20:00） */ const formatLocalDateTime = (ts, offsetHours)=>{
    const d = new Date(ts + offsetHours * HOUR$1);
    const month = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    return `${month}/${day} ${hh}:${mm}`;
};
/** 找到最接近给定时间戳的评分 */ const closestSegment = (segments, ts)=>{
    if (segments.length === 0) {
        return null;
    }
    return segments.reduce((a, b)=>Math.abs(b.ts - ts) < Math.abs(a.ts - ts) ? b : a);
};

/**
 * 「未来小时」窗口的纯函数工具。
 *
 * 单独成文件是为了能被单元测试直接覆盖：这段逻辑原先写在 plugin.svelte 的
 * 响应式语句里，依赖 Date.now()，Svelte 只会跟踪其中的 state（hourlySegments /
 * hourlyStepH），时间流逝本身不会触发重算，面板开久了窗口就停在打开那一刻。
 * 现在把「锚点时刻」作为显式参数传入，由组件用定时器推进，逻辑本身可测。
 *
 * 时间步的含义：点预报的时间戳是该步的**起始**时刻，一个步覆盖
 * [ts, ts + stepMs)。3h 步长时，13:45 属于 12:00 开始的那一步。
 */ const HOUR = 3600 * 1000;
/** 把实际步长规范成正数（0/NaN 视为 1 小时），避免下面出现 0 长度窗口 */ const safeStepHours = (stepHours)=>Number.isFinite(stepHours) && stepHours > 0 ? stepHours : 1;
/**
 * 取「当前所在的步」及其之后的 count 个评分点。
 *
 * 判据是步区间与当前时刻有交集（`ts + stepMs > nowTs`），而不是与步起始时刻
 * 的距离：否则 1h 步长下当前步还能落进来，3h 步长下却会漏掉正在进行的这一步，
 * 界面上「现在」反而从下一个时刻开始。
 */ const pickHourlyWindow = (segments, nowTs, stepHours, count = 12)=>{
    const stepMs = safeStepHours(stepHours) * HOUR;
    return segments.filter((s)=>s.ts + stepMs > nowTs).slice(0, count);
};
/** 某个时间步是否就是「当前」所在的那一步（用于界面高亮） */ const isCurrentStep = (ts, nowTs, stepHours)=>{
    const stepMs = safeStepHours(stepHours) * HOUR;
    return ts <= nowTs && nowTs < ts + stepMs;
};

/**
 * 插件参数（URL hash / 上下文菜单）解析工具。
 *
 * Windy 通过 URL 片段与 `onopen` / `onparamsChanged` 把参数交给插件，
 * 参数可能缺失、可能是字符串、也可能越界，因此统一在这里做校验，
 * 让插件内部只处理合法的 `{ lat, lon }`。
 */ /** 插件参数：钓点经纬度 */ /** URL 参数保留的小数位数（4 位 ≈ 11 m 精度，足够钓点定位，也能避免浮点抖动导致重复加载） */ const PARAM_DECIMALS = 4;
const MIN_LAT = -90;
const MAX_LAT = 90;
const MIN_LON = -180;
const MAX_LON = 180;
/** 把任意值转成有限数字；无法转换（含空串、布尔、对象）时返回 null */ const toFiniteNumber = (value)=>{
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : null;
    }
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (trimmed === '') {
            return null;
        }
        const parsed = Number(trimmed);
        return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
};
/** 按 URL 精度取整 */ const roundTo = (value)=>Number(value.toFixed(PARAM_DECIMALS));
/**
 * 解析并校验插件参数。
 * @param params Windy 传入的参数（未知类型）
 * @returns 合法的经纬度，或 null（参数缺失/非法/越界）
 */ const parseLatLonParams = (params)=>{
    if (params === null || typeof params !== 'object') {
        return null;
    }
    const { lat, lon } = params;
    const latNum = toFiniteNumber(lat);
    const lonNum = toFiniteNumber(lon);
    if (latNum === null || lonNum === null) {
        return null;
    }
    if (latNum < MIN_LAT || latNum > MAX_LAT || lonNum < MIN_LON || lonNum > MAX_LON) {
        return null;
    }
    return {
        lat: latNum,
        lon: lonNum
    };
};
/** 把经纬度归一成写进 URL 的参数（与解析结果可直接比较） */ const toLatLonParams = (lat, lon)=>({
        lat: roundTo(lat),
        lon: roundTo(lon)
    });
/** 两个钓点在 URL 精度下是否算同一个点（避免同一个点反复重载/反复改 URL） */ const isSameSpot = (a, b)=>roundTo(a.lat) === roundTo(b.lat) && roundTo(a.lon) === roundTo(b.lon);

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-hps9cx", ".fa-root.svelte-hps9cx.svelte-hps9cx{padding-bottom:30px}.fa-toolbar.svelte-hps9cx.svelte-hps9cx{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px}.fa-toolbar.svelte-hps9cx .fa-model.svelte-hps9cx{font-size:12px;color:#9aa7b4;display:flex;align-items:center;gap:6px}.fa-toolbar.svelte-hps9cx .fa-model select.svelte-hps9cx{background:#1e2430;color:#e8ecf0;border:1px solid #2f3a48;border-radius:6px;padding:4px 8px;font-size:13px;outline:none}.fa-toolbar.svelte-hps9cx .fa-locate.svelte-hps9cx{margin:0}.fa-toolbar.svelte-hps9cx .fa-lang.svelte-hps9cx{background:#1e2430;color:#e8ecf0;border:1px solid #2f3a48;border-radius:6px;padding:4px 10px;font-size:13px;cursor:pointer}.fa-toolbar.svelte-hps9cx .fa-lang.svelte-hps9cx:hover{border-color:#3d87ff}.fa-toolbar.svelte-hps9cx .fa-hint.svelte-hps9cx{font-size:11px;color:#7f8b99;margin-left:auto}.fa-loading.svelte-hps9cx.svelte-hps9cx{padding:24px;text-align:center;color:#9aa7b4;font-size:14px}.fa-error.svelte-hps9cx.svelte-hps9cx{padding:8px 12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fa-retry.svelte-hps9cx.svelte-hps9cx{margin-left:auto;padding:3px 12px;font-size:12px;font-weight:600;color:#fff;background:rgba(255, 255, 255, 0.16);border:1px solid rgba(255, 255, 255, 0.35);border-radius:999px;cursor:pointer;transition:background 0.15s}.fa-retry.svelte-hps9cx.svelte-hps9cx:hover{background:rgba(255, 255, 255, 0.28)}.fa-warn.svelte-hps9cx.svelte-hps9cx{background:linear-gradient(135deg, #3a1f1f 0%, #46221f 100%);border:1px solid #7a2f28;border-radius:10px;padding:12px 14px;margin-bottom:14px}.fa-warn.svelte-hps9cx .fa-warn-title.svelte-hps9cx{font-size:14px;font-weight:700;color:#ffd27a;margin-bottom:8px}.fa-warn.svelte-hps9cx .fa-warn-item.svelte-hps9cx{display:flex;align-items:flex-start;gap:10px;padding:6px 0;border-top:1px solid rgba(255, 255, 255, 0.08)}.fa-warn.svelte-hps9cx .fa-warn-item.svelte-hps9cx:first-of-type{border-top:none}.fa-warn.svelte-hps9cx .fa-warn-item .fa-warn-emoji.svelte-hps9cx{font-size:20px;line-height:1.3}.fa-warn.svelte-hps9cx .fa-warn-item .fa-warn-body.svelte-hps9cx{flex:1;display:flex;flex-direction:column;gap:2px}.fa-warn.svelte-hps9cx .fa-warn-item .fa-warn-label.svelte-hps9cx{font-size:13px;font-weight:700;color:#ffb4a2}.fa-warn.svelte-hps9cx .fa-warn-item .fa-warn-msg.svelte-hps9cx{font-size:12px;color:#e8d5cf;line-height:1.5}.fa-warn.svelte-hps9cx .fa-warn-item .fa-warn-end.svelte-hps9cx{font-size:12px;color:#ffd27a;font-variant-numeric:tabular-nums}.fa-card.svelte-hps9cx.svelte-hps9cx{background:#171d27;border:1px solid #232b38;border-radius:10px;padding:14px 14px 12px;margin-bottom:14px}.fa-card.svelte-hps9cx .fa-section-title.svelte-hps9cx{font-size:13px;font-weight:600;color:#aeb9c4;letter-spacing:0.5px;margin-bottom:10px}.fa-card.svelte-hps9cx .fa-section-title .fa-time-chip.svelte-hps9cx{display:inline-block;margin-left:6px;font-size:11px;font-weight:500;color:#7ec8ff;background:rgba(62, 135, 255, 0.14);border:1px solid rgba(62, 135, 255, 0.35);border-radius:999px;padding:1px 8px;vertical-align:middle}.fa-card.svelte-hps9cx .fa-section-title .fa-fcst-badge.svelte-hps9cx{display:inline-block;margin-left:6px;font-size:11px;font-weight:500;color:#f1c40f;background:rgba(241, 196, 15, 0.12);border:1px solid rgba(241, 196, 15, 0.35);border-radius:999px;padding:1px 8px;vertical-align:middle}.fa-card.svelte-hps9cx .fa-section-title .fa-step-note.svelte-hps9cx{font-size:11px;font-weight:400;color:#7f8b99;margin-left:6px}.fa-card--hero.svelte-hps9cx.svelte-hps9cx{background:linear-gradient(135deg, #16222e 0%, #1b2a3a 100%);border-color:#2a3b4d}.fa-hero.svelte-hps9cx.svelte-hps9cx{display:flex;align-items:center;gap:18px}.fa-gauge.svelte-hps9cx.svelte-hps9cx{position:relative;width:120px;height:120px;flex-shrink:0}.fa-gauge.svelte-hps9cx .fa-gauge-center.svelte-hps9cx{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.fa-gauge.svelte-hps9cx .fa-score.svelte-hps9cx{font-size:34px;font-weight:700;line-height:1;color:#fff}.fa-gauge.svelte-hps9cx .fa-level.svelte-hps9cx{font-size:13px;font-weight:600;margin-top:4px}.fa-hero-side.svelte-hps9cx.svelte-hps9cx{display:flex;flex-direction:column;gap:6px}.fa-hero-side.svelte-hps9cx .fa-now-weather.svelte-hps9cx{display:flex;align-items:center;gap:8px}.fa-hero-side.svelte-hps9cx .fa-now-weather .fa-emoji.svelte-hps9cx{font-size:28px}.fa-hero-side.svelte-hps9cx .fa-now-weather .fa-now-temp.svelte-hps9cx{font-size:26px;font-weight:600;color:#fff}.fa-hero-side.svelte-hps9cx .fa-now-desc.svelte-hps9cx{font-size:14px;color:#aeb9c4}.fa-hero-side.svelte-hps9cx .fa-now-time.svelte-hps9cx{font-size:12px;color:#7f8b99}.fa-breakdown.svelte-hps9cx.svelte-hps9cx{margin-top:14px;display:flex;flex-direction:column;gap:6px}.fa-breakdown.svelte-hps9cx .fa-bd-row.svelte-hps9cx{display:flex;align-items:center;gap:8px;font-size:12px}.fa-breakdown.svelte-hps9cx .fa-bd-row .fa-bd-name.svelte-hps9cx{width:96px;color:#9aa7b4;flex-shrink:0;text-align:right}.fa-breakdown.svelte-hps9cx .fa-bd-row .fa-bd-bar.svelte-hps9cx{flex:1;height:6px;background:#2a3442;border-radius:3px;overflow:hidden}.fa-breakdown.svelte-hps9cx .fa-bd-row .fa-bd-bar .fa-bd-fill.svelte-hps9cx{height:100%;background:linear-gradient(90deg, #2ecc71, #27ae60);border-radius:3px;transition:width 0.4s ease}.fa-breakdown.svelte-hps9cx .fa-bd-row .fa-bd-val.svelte-hps9cx{width:40px;color:#cfd8e0;flex-shrink:0;text-align:right;font-variant-numeric:tabular-nums}.fa-breakdown.svelte-hps9cx .fa-bd-row--safety .fa-bd-name.svelte-hps9cx{color:#ffb4a2}.fa-breakdown.svelte-hps9cx .fa-bd-row--safety .fa-bd-fill--neg.svelte-hps9cx{background:linear-gradient(90deg, #e74c3c, #c0392b)}.fa-breakdown.svelte-hps9cx .fa-bd-row--safety .fa-bd-val--neg.svelte-hps9cx{color:#e74c3c;font-weight:700}.fa-grid.svelte-hps9cx.svelte-hps9cx{display:grid;grid-template-columns:repeat(3, 1fr);gap:10px}.fa-grid.svelte-hps9cx .fa-item.svelte-hps9cx{display:flex;flex-direction:column;align-items:center;gap:2px;background:#12161d;border-radius:8px;padding:8px 4px}.fa-grid.svelte-hps9cx .fa-item .fa-item-icon.svelte-hps9cx{font-size:16px}.fa-grid.svelte-hps9cx .fa-item .fa-item-label.svelte-hps9cx{font-size:11px;color:#7f8b99}.fa-grid.svelte-hps9cx .fa-item .fa-item-val.svelte-hps9cx{font-size:13px;font-weight:600;color:#e8ecf0;text-align:center;font-variant-numeric:tabular-nums}.fa-sun.svelte-hps9cx.svelte-hps9cx{display:flex;justify-content:space-around;font-size:14px;color:#cfd8e0;margin-bottom:12px}.fa-sun.svelte-hps9cx b.svelte-hps9cx{color:#f7c948}.fa-prime-list.svelte-hps9cx.svelte-hps9cx{display:flex;flex-direction:column;gap:8px}.fa-prime-list.svelte-hps9cx .fa-prime.svelte-hps9cx{display:flex;align-items:center;gap:8px;background:#12161d;border-radius:8px;padding:8px 10px;font-size:13px}.fa-prime-list.svelte-hps9cx .fa-prime .fa-prime-emoji.svelte-hps9cx{font-size:18px}.fa-prime-list.svelte-hps9cx .fa-prime .fa-prime-label.svelte-hps9cx{color:#cfd8e0;font-weight:600}.fa-prime-list.svelte-hps9cx .fa-prime .fa-prime-time.svelte-hps9cx{color:#f7c948;font-variant-numeric:tabular-nums}.fa-prime-list.svelte-hps9cx .fa-prime .fa-prime-score.svelte-hps9cx{margin-left:auto;color:#9aa7b4;font-size:12px}.fa-days.svelte-hps9cx.svelte-hps9cx{display:flex;flex-direction:column;gap:8px}.fa-days.svelte-hps9cx .fa-day.svelte-hps9cx{background:#12161d;border-radius:8px;padding:10px 12px}.fa-days.svelte-hps9cx .fa-day--today.svelte-hps9cx{border:1px solid #2a3b4d}.fa-days.svelte-hps9cx .fa-day .fa-day-head.svelte-hps9cx{display:flex;align-items:center;gap:8px}.fa-days.svelte-hps9cx .fa-day .fa-day-head .fa-day-weekday.svelte-hps9cx{font-weight:700;color:#fff;font-size:14px}.fa-days.svelte-hps9cx .fa-day .fa-day-head .fa-day-date.svelte-hps9cx{color:#7f8b99;font-size:12px}.fa-days.svelte-hps9cx .fa-day .fa-day-head .fa-day-icon.svelte-hps9cx{margin-left:auto;font-size:18px}.fa-days.svelte-hps9cx .fa-day .fa-day-temps.svelte-hps9cx{font-size:12px;color:#9aa7b4;margin:4px 0 8px;font-variant-numeric:tabular-nums}.fa-days.svelte-hps9cx .fa-day .fa-day-score-row.svelte-hps9cx{display:flex;align-items:center;gap:8px}.fa-days.svelte-hps9cx .fa-day .fa-day-score-row .fa-day-bar.svelte-hps9cx{flex:1;height:8px;background:#232b38;border-radius:4px;overflow:hidden}.fa-days.svelte-hps9cx .fa-day .fa-day-score-row .fa-day-bar .fa-day-fill.svelte-hps9cx{height:100%;border-radius:4px;transition:width 0.4s ease}.fa-days.svelte-hps9cx .fa-day .fa-day-score-row .fa-day-score.svelte-hps9cx{font-size:15px;font-weight:700;color:#fff;width:26px;text-align:right;font-variant-numeric:tabular-nums}.fa-days.svelte-hps9cx .fa-day .fa-day-score-row .fa-day-level.svelte-hps9cx{font-size:12px;font-weight:600;width:32px}.fa-days.svelte-hps9cx .fa-day .fa-day-best.svelte-hps9cx{font-size:11px;color:#7f8b99;margin-top:4px;font-variant-numeric:tabular-nums}.fa-days.svelte-hps9cx .fa-day .fa-day-pred.svelte-hps9cx{font-size:11px;color:#5c6b7a;margin-top:2px}.fa-hours.svelte-hps9cx.svelte-hps9cx{display:grid;grid-template-columns:repeat(auto-fill, minmax(56px, 1fr));gap:8px}.fa-hours.svelte-hps9cx .fa-hour.svelte-hps9cx{background:#12161d;border-radius:8px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:4px}.fa-hours.svelte-hps9cx .fa-hour--now.svelte-hps9cx{border:1px solid #2a3b4d}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-time.svelte-hps9cx{font-size:12px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-icon.svelte-hps9cx{font-size:18px;line-height:1}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-score.svelte-hps9cx{font-size:18px;font-weight:700;color:#fff;line-height:1;font-variant-numeric:tabular-nums}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-level.svelte-hps9cx{font-size:10px;line-height:1}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-bar.svelte-hps9cx{width:100%;height:4px;background:#232b38;border-radius:2px;overflow:hidden}.fa-hours.svelte-hps9cx .fa-hour .fa-hour-bar .fa-hour-fill.svelte-hps9cx{height:100%;border-radius:2px;transition:width 0.4s ease}.fa-alert.svelte-hps9cx.svelte-hps9cx{background:#12161d;border-radius:8px;padding:8px 10px;margin-bottom:8px;border-left:3px solid #f1c40f}.fa-alert--sev.svelte-hps9cx.svelte-hps9cx{border-left-color:#e74c3c}.fa-alert.svelte-hps9cx .fa-alert-title.svelte-hps9cx{display:flex;align-items:center;gap:8px;font-size:13px;color:#e8ecf0}.fa-alert.svelte-hps9cx .fa-alert-title .fa-alert-sev.svelte-hps9cx{font-size:11px;color:#f1c40f;border:1px solid #f1c40f;border-radius:4px;padding:0 4px}.fa-alert--sev.svelte-hps9cx .fa-alert .fa-alert-title .fa-alert-sev.svelte-hps9cx{color:#e74c3c;border-color:#e74c3c}.fa-alert.svelte-hps9cx .fa-alert-event.svelte-hps9cx{font-size:12px;color:#9aa7b4;margin-top:2px}.fa-alert.svelte-hps9cx .fa-alert-time.svelte-hps9cx{font-size:11px;color:#7f8b99;margin-top:2px}.fa-layers.svelte-hps9cx.svelte-hps9cx{display:flex;flex-wrap:wrap;gap:8px}.fa-layers.svelte-hps9cx .fa-layer.svelte-hps9cx{background:#12161d;color:#cfd8e0;border:1px solid #2a3442;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}.fa-layers.svelte-hps9cx .fa-layer.svelte-hps9cx:hover{border-color:#3d87ff;color:#fff}.fa-footer.svelte-hps9cx.svelte-hps9cx{font-size:11px;color:#5c6b7a;line-height:1.6;padding:4px 4px 10px}.fa-project.svelte-hps9cx.svelte-hps9cx{padding:6px 4px 10px;text-align:center}.fa-project.svelte-hps9cx .fa-project-link.svelte-hps9cx{font-size:12px;color:#3d87ff;text-decoration:none}.fa-project.svelte-hps9cx .fa-project-link.svelte-hps9cx:hover{text-decoration:underline}.fa-marker{z-index:1000;cursor:move}");
}

function get_if_ctx(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*waveIdx*/ child_ctx[18];
	child_ctx[92] = constants_0;
	return child_ctx;
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[93] = list[i];
	const constants_0 = scoreLevel(/*d*/ child_ctx[93].best.total);
	child_ctx[94] = constants_0;
	const constants_1 = localDayKey(/*d*/ child_ctx[93].timestamp, /*offset*/ child_ctx[89]) === /*todayKey*/ child_ctx[2];
	child_ctx[95] = constants_1;
	return child_ctx;
}

function get_each_context_1(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[98] = list[i];
	const constants_0 = scoreLevel(/*h*/ child_ctx[98].total);
	child_ctx[99] = constants_0;
	return child_ctx;
}

function get_each_context_2(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[102] = list[i];
	return child_ctx;
}

function get_each_context_3(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[105] = list[i];
	return child_ctx;
}

function get_each_context_4(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[108] = list[i];
	return child_ctx;
}

function get_if_ctx_1(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*tzOffsetOf*/ child_ctx[24]();
	child_ctx[89] = constants_0;
	const constants_1 = weatherText(/*nowScore*/ child_ctx[13].icon, /*lang*/ child_ctx[0]);
	child_ctx[90] = constants_1;
	const constants_2 = scoreLevel(/*nowScore*/ child_ctx[13].total);
	child_ctx[91] = constants_2;
	return child_ctx;
}

function get_if_ctx_2(ctx) {
	const child_ctx = ctx.slice();
	const constants_0 = /*loc*/ child_ctx[4];
	child_ctx[111] = constants_0.lat;
	child_ctx[112] = constants_0.lon;
	return child_ctx;
}

// (12:8) {#if reverseName && loc}
function create_if_block_12(ctx) {
	let div;
	let t0;
	let t1;
	let t2_value = normalizeLatLon(/*lat*/ ctx[111]) + "";
	let t2;
	let t3;
	let t4_value = normalizeLatLon(/*lon*/ ctx[112]) + "";
	let t4;

	return {
		c() {
			div = element("div");
			t0 = text(/*reverseName*/ ctx[5]);
			t1 = text(" · ");
			t2 = text(t2_value);
			t3 = text(", ");
			t4 = text(t4_value);
			attr(div, "class", "plugin__title__subtitle");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, t3);
			append(div, t4);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*reverseName*/ 32) set_data(t0, /*reverseName*/ ctx[5]);
			if (dirty[0] & /*loc*/ 16 && t2_value !== (t2_value = normalizeLatLon(/*lat*/ ctx[111]) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*loc*/ 16 && t4_value !== (t4_value = normalizeLatLon(/*lon*/ ctx[112]) + "")) set_data(t4, t4_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (42:4) {#if loading}
function create_if_block_11(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[22]('loading') + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "fa-loading svelte-hps9cx");
			attr(div, "role", "status");
			attr(div, "aria-live", "polite");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t_1_value !== (t_1_value = /*t*/ ctx[22]('loading') + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (46:4) {#if error}
function create_if_block_10(ctx) {
	let div;
	let t0;
	let t1;
	let t2;
	let button;
	let t3_value = /*t*/ ctx[22]('retry') + "";
	let t3;
	let mounted;
	let dispose;

	return {
		c() {
			div = element("div");
			t0 = text("⚠️ ");
			t1 = text(/*error*/ ctx[7]);
			t2 = space();
			button = element("button");
			t3 = text(t3_value);
			attr(button, "class", "fa-retry svelte-hps9cx");
			attr(div, "class", "rounded-box bg-error size-s mt-10 fa-error svelte-hps9cx");
			attr(div, "role", "alert");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
			append(div, button);
			append(button, t3);

			if (!mounted) {
				dispose = listen(button, "click", /*refresh*/ ctx[25]);
				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*error*/ 128) set_data(t1, /*error*/ ctx[7]);
			if (dirty[0] & /*t*/ 4194304 && t3_value !== (t3_value = /*t*/ ctx[22]('retry') + "")) set_data(t3, t3_value);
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

// (53:4) {#if air && nowScore}
function create_if_block(ctx) {
	let t0;
	let div29;
	let div0;
	let t1_value = /*t*/ ctx[22]('currentIndex') + "";
	let t1;
	let t2;
	let span0;
	let t3;
	let t4_value = formatLocalTime(/*nowScore*/ ctx[13].ts, /*offset*/ ctx[89]) + "";
	let t4;
	let t5;
	let t6;
	let div9;
	let div4;
	let svg;
	let circle0;
	let circle1;
	let circle1_stroke_value;
	let circle1_stroke_dasharray_value;
	let t7;
	let div3;
	let div1;
	let t8_value = /*nowScore*/ ctx[13].total + "";
	let t8;
	let t9;
	let div2;
	let t10_value = levelLabel(/*level*/ ctx[91].level, /*lang*/ ctx[0]) + "";
	let t10;
	let t11;
	let div8;
	let div5;
	let span1;
	let t12_value = /*weather*/ ctx[90].emoji + "";
	let t12;
	let t13;
	let span2;
	let t14_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.temperature[/*nowIdx*/ ctx[14]]) + "";
	let t14;
	let t15;
	let div6;
	let t16_value = /*weather*/ ctx[90].text + "";
	let t16;
	let t17;
	let div7;

	let t18_value = /*t*/ ctx[22]('todayBest', {
		time: /*bestToday*/ ctx[15]
		? formatLocalTime(/*bestToday*/ ctx[15].ts, /*offset*/ ctx[89])
		: '--',
		weekday: /*bestToday*/ ctx[15]
		? weekdayName(/*bestToday*/ ctx[15].ts, /*offset*/ ctx[89], /*lang*/ ctx[0])
		: ''
	}) + "";

	let t18;
	let t19;
	let div28;
	let div12;
	let span3;
	let t20_value = /*t*/ ctx[22]('scorePressure') + "";
	let t20;
	let t21;
	let div11;
	let div10;
	let t22;
	let span4;
	let t23_value = /*nowScore*/ ctx[13].pressure + "";
	let t23;
	let t24;
	let t25;
	let div15;
	let span5;
	let t26_value = /*t*/ ctx[22]('scoreWeather') + "";
	let t26;
	let t27;
	let div14;
	let div13;
	let t28;
	let span6;
	let t29_value = /*nowScore*/ ctx[13].weather + "";
	let t29;
	let t30;
	let t31;
	let div18;
	let span7;
	let t32_value = /*t*/ ctx[22]('scoreWind') + "";
	let t32;
	let t33;
	let div17;
	let div16;
	let t34;
	let span8;
	let t35_value = /*nowScore*/ ctx[13].wind + "";
	let t35;
	let t36;
	let t37;
	let div21;
	let span9;
	let t38_value = /*t*/ ctx[22]('scoreTemp') + "";
	let t38;
	let t39;
	let div20;
	let div19;
	let t40;
	let span10;
	let t41_value = /*nowScore*/ ctx[13].temp + "";
	let t41;
	let t42;
	let t43;
	let div24;
	let span11;
	let t44_value = /*t*/ ctx[22]('scoreTime') + "";
	let t44;
	let t45;
	let div23;
	let div22;
	let t46;
	let span12;
	let t47_value = /*nowScore*/ ctx[13].time + "";
	let t47;
	let t48;
	let t49;
	let div27;
	let span13;

	let t50_value = /*t*/ ctx[22]('moonLine', {
		phase: moonPhaseText(/*air*/ ctx[9].data.moonPhase[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0])
	}) + "";

	let t50;
	let t51;
	let div26;
	let div25;
	let t52;
	let span14;
	let t53_value = /*nowScore*/ ctx[13].moon + "";
	let t53;
	let t54;
	let t55;
	let t56;
	let t57;
	let div44;
	let div30;
	let t58_value = /*t*/ ctx[22]('currentConditions') + "";
	let t58;
	let t59;
	let div43;
	let div31;
	let span15;
	let span16;
	let t61_value = /*t*/ ctx[22]('lblTemp') + "";
	let t61;
	let span17;
	let t62_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.temperature[/*nowIdx*/ ctx[14]]) + "";
	let t62;
	let t63;
	let div32;
	let span18;
	let span19;
	let t65_value = /*t*/ ctx[22]('lblFeels') + "";
	let t65;
	let span20;
	let t66_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.feelTemperature[/*nowIdx*/ ctx[14]]) + "";
	let t66;
	let t67;
	let div33;
	let span21;
	let span22;
	let t69_value = /*t*/ ctx[22]('lblWind') + "";
	let t69;
	let span23;
	let t70_value = /*windText*/ ctx[29](/*air*/ ctx[9].data.wind[/*nowIdx*/ ctx[14]]) + "";
	let t70;
	let t71;
	let div34;
	let span24;
	let span25;
	let t73_value = /*t*/ ctx[22]('lblDir') + "";
	let t73;
	let span26;
	let t74_value = dir2compass(/*air*/ ctx[9].data.windDir[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0]) + "";
	let t74;
	let t75_value = /*t*/ ctx[22]('windSuffix') + "";
	let t75;
	let t76;
	let div35;
	let span27;
	let span28;
	let t78_value = /*t*/ ctx[22]('lblGust') + "";
	let t78;
	let span29;
	let t79_value = /*windText*/ ctx[29](/*air*/ ctx[9].data.windGust[/*nowIdx*/ ctx[14]]) + "";
	let t79;
	let t80;
	let div36;
	let span30;
	let span31;
	let t82_value = /*t*/ ctx[22]('lblPressure') + "";
	let t82;
	let span32;
	let t83_value = /*pressureText*/ ctx[30](/*air*/ ctx[9].data.pressure[/*nowIdx*/ ctx[14]]) + "";
	let t83;
	let t84;
	let div37;
	let span33;
	let span34;
	let t86_value = /*t*/ ctx[22]('lblTrend') + "";
	let t86;
	let span35;
	let t87_value = /*pressureTrend*/ ctx[34](/*nowIdx*/ ctx[14], /*lang*/ ctx[0]) + "";
	let t87;
	let t88;
	let div38;
	let span36;
	let span37;
	let t90_value = /*t*/ ctx[22]('lblHumidity') + "";
	let t90;
	let span38;
	let t91_value = /*humidityText*/ ctx[35](/*nowIdx*/ ctx[14]) + "";
	let t91;
	let t92;
	let div39;
	let span39;
	let span40;
	let t94_value = /*t*/ ctx[22]('lblClouds') + "";
	let t94;
	let span41;
	let t95_value = /*cloudText*/ ctx[36](/*nowIdx*/ ctx[14]) + "";
	let t95;
	let t96;
	let div40;
	let span42;
	let span43;
	let t98_value = /*t*/ ctx[22]('lblPrecipStep', { h: /*airStepHours*/ ctx[17] }) + "";
	let t98;
	let span44;
	let t99_value = /*rainText*/ ctx[37](/*nowIdx*/ ctx[14]) + "";
	let t99;
	let t100;
	let div41;
	let span45;
	let span46;
	let t102_value = /*t*/ ctx[22]('lblMoon') + "";
	let t102;
	let span47;
	let t103_value = moonPhaseText(/*air*/ ctx[9].data.moonPhase[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0]) + "";
	let t103;
	let t104;
	let div42;
	let span48;
	let span49;
	let t106_value = /*t*/ ctx[22]('lblElevation') + "";
	let t106;
	let span50;
	let t108;
	let div48;
	let div45;
	let t109_value = /*t*/ ctx[22]('sunTitle') + "";
	let t109;
	let t110;
	let div46;
	let span51;
	let t111;
	let t112_value = /*t*/ ctx[22]('sunrise') + "";
	let t112;
	let t113;
	let b0;
	let t114_value = (/*air*/ ctx[9].celestial?.sunrise ?? '--') + "";
	let t114;
	let t115;
	let span52;
	let t116;
	let t117_value = /*t*/ ctx[22]('sunset') + "";
	let t117;
	let t118;
	let b1;
	let t119_value = (/*air*/ ctx[9].celestial?.sunset ?? '--') + "";
	let t119;
	let t120;
	let div47;
	let t121;
	let t122;
	let div51;
	let div49;
	let t123_value = /*t*/ ctx[22]('nextDays') + "";
	let t123;
	let t124;
	let div50;
	let t125;
	let show_if = /*waves*/ ctx[10] && /*hasWavesData*/ ctx[40](/*waves*/ ctx[10]) && /*waveIdx*/ ctx[18] !== null;
	let t126;
	let div54;
	let div52;
	let t127_value = /*t*/ ctx[22]('layersTitle') + "";
	let t127;
	let t128;
	let div53;
	let button0;
	let t129;
	let t130_value = /*t*/ ctx[22]('layerWind') + "";
	let t130;
	let t131;
	let button1;
	let t132;
	let t133_value = /*t*/ ctx[22]('layerGust') + "";
	let t133;
	let t134;
	let button2;
	let t135;
	let t136_value = /*t*/ ctx[22]('layerRain') + "";
	let t136;
	let t137;
	let button3;
	let t138;
	let t139_value = /*t*/ ctx[22]('layerTemp') + "";
	let t139;
	let t140;
	let button4;
	let t141;
	let t142_value = /*t*/ ctx[22]('layerWaves') + "";
	let t142;
	let t143;
	let button5;
	let t144;
	let t145_value = /*t*/ ctx[22]('layerSST') + "";
	let t145;
	let t146;
	let div55;

	let t147_value = /*t*/ ctx[22]('footer', {
		model: /*air*/ ctx[9].header.model.toUpperCase(),
		time: /*updateText*/ ctx[43]()
	}) + "";

	let t147;
	let mounted;
	let dispose;
	let if_block0 = /*currentSevere*/ ctx[19].length > 0 && create_if_block_8(ctx);
	let if_block1 = !/*isNowTime*/ ctx[16] && create_if_block_7(ctx);
	let if_block2 = /*nowScore*/ ctx[13].safety < 0 && create_if_block_6(ctx);
	let if_block3 = /*alerts*/ ctx[11].length > 0 && create_if_block_5(ctx);
	let each_value_2 = ensure_array_like(/*primes*/ ctx[12]);
	let each_blocks_1 = [];

	for (let i = 0; i < each_value_2.length; i += 1) {
		each_blocks_1[i] = create_each_block_2(get_each_context_2(ctx, each_value_2, i));
	}

	let if_block4 = /*hourly12*/ ctx[21].length > 0 && create_if_block_3(ctx);
	let each_value = ensure_array_like(/*upcomingDays*/ ctx[20]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	let if_block5 = show_if && create_if_block_1(get_if_ctx(ctx));

	return {
		c() {
			if (if_block0) if_block0.c();
			t0 = space();
			div29 = element("div");
			div0 = element("div");
			t1 = text(t1_value);
			t2 = space();
			span0 = element("span");
			t3 = text("🕐 ");
			t4 = text(t4_value);
			t5 = space();
			if (if_block1) if_block1.c();
			t6 = space();
			div9 = element("div");
			div4 = element("div");
			svg = svg_element("svg");
			circle0 = svg_element("circle");
			circle1 = svg_element("circle");
			t7 = space();
			div3 = element("div");
			div1 = element("div");
			t8 = text(t8_value);
			t9 = space();
			div2 = element("div");
			t10 = text(t10_value);
			t11 = space();
			div8 = element("div");
			div5 = element("div");
			span1 = element("span");
			t12 = text(t12_value);
			t13 = space();
			span2 = element("span");
			t14 = text(t14_value);
			t15 = space();
			div6 = element("div");
			t16 = text(t16_value);
			t17 = space();
			div7 = element("div");
			t18 = text(t18_value);
			t19 = space();
			div28 = element("div");
			div12 = element("div");
			span3 = element("span");
			t20 = text(t20_value);
			t21 = space();
			div11 = element("div");
			div10 = element("div");
			t22 = space();
			span4 = element("span");
			t23 = text(t23_value);
			t24 = text("/25");
			t25 = space();
			div15 = element("div");
			span5 = element("span");
			t26 = text(t26_value);
			t27 = space();
			div14 = element("div");
			div13 = element("div");
			t28 = space();
			span6 = element("span");
			t29 = text(t29_value);
			t30 = text("/20");
			t31 = space();
			div18 = element("div");
			span7 = element("span");
			t32 = text(t32_value);
			t33 = space();
			div17 = element("div");
			div16 = element("div");
			t34 = space();
			span8 = element("span");
			t35 = text(t35_value);
			t36 = text("/15");
			t37 = space();
			div21 = element("div");
			span9 = element("span");
			t38 = text(t38_value);
			t39 = space();
			div20 = element("div");
			div19 = element("div");
			t40 = space();
			span10 = element("span");
			t41 = text(t41_value);
			t42 = text("/15");
			t43 = space();
			div24 = element("div");
			span11 = element("span");
			t44 = text(t44_value);
			t45 = space();
			div23 = element("div");
			div22 = element("div");
			t46 = space();
			span12 = element("span");
			t47 = text(t47_value);
			t48 = text("/15");
			t49 = space();
			div27 = element("div");
			span13 = element("span");
			t50 = text(t50_value);
			t51 = space();
			div26 = element("div");
			div25 = element("div");
			t52 = space();
			span14 = element("span");
			t53 = text(t53_value);
			t54 = text("/10");
			t55 = space();
			if (if_block2) if_block2.c();
			t56 = space();
			if (if_block3) if_block3.c();
			t57 = space();
			div44 = element("div");
			div30 = element("div");
			t58 = text(t58_value);
			t59 = space();
			div43 = element("div");
			div31 = element("div");
			span15 = element("span");
			span15.textContent = "🌡️";
			span16 = element("span");
			t61 = text(t61_value);
			span17 = element("span");
			t62 = text(t62_value);
			t63 = space();
			div32 = element("div");
			span18 = element("span");
			span18.textContent = "🤒";
			span19 = element("span");
			t65 = text(t65_value);
			span20 = element("span");
			t66 = text(t66_value);
			t67 = space();
			div33 = element("div");
			span21 = element("span");
			span21.textContent = "💨";
			span22 = element("span");
			t69 = text(t69_value);
			span23 = element("span");
			t70 = text(t70_value);
			t71 = space();
			div34 = element("div");
			span24 = element("span");
			span24.textContent = "🧭";
			span25 = element("span");
			t73 = text(t73_value);
			span26 = element("span");
			t74 = text(t74_value);
			t75 = text(t75_value);
			t76 = space();
			div35 = element("div");
			span27 = element("span");
			span27.textContent = "💨";
			span28 = element("span");
			t78 = text(t78_value);
			span29 = element("span");
			t79 = text(t79_value);
			t80 = space();
			div36 = element("div");
			span30 = element("span");
			span30.textContent = "🌀";
			span31 = element("span");
			t82 = text(t82_value);
			span32 = element("span");
			t83 = text(t83_value);
			t84 = space();
			div37 = element("div");
			span33 = element("span");
			span33.textContent = "📈";
			span34 = element("span");
			t86 = text(t86_value);
			span35 = element("span");
			t87 = text(t87_value);
			t88 = space();
			div38 = element("div");
			span36 = element("span");
			span36.textContent = "💧";
			span37 = element("span");
			t90 = text(t90_value);
			span38 = element("span");
			t91 = text(t91_value);
			t92 = space();
			div39 = element("div");
			span39 = element("span");
			span39.textContent = "☁️";
			span40 = element("span");
			t94 = text(t94_value);
			span41 = element("span");
			t95 = text(t95_value);
			t96 = space();
			div40 = element("div");
			span42 = element("span");
			span42.textContent = "🌧️";
			span43 = element("span");
			t98 = text(t98_value);
			span44 = element("span");
			t99 = text(t99_value);
			t100 = space();
			div41 = element("div");
			span45 = element("span");
			span45.textContent = "🌙";
			span46 = element("span");
			t102 = text(t102_value);
			span47 = element("span");
			t103 = text(t103_value);
			t104 = space();
			div42 = element("div");
			span48 = element("span");
			span48.textContent = "⛰️";
			span49 = element("span");
			t106 = text(t106_value);
			span50 = element("span");
			span50.textContent = `${/*elevationText*/ ctx[38]()}`;
			t108 = space();
			div48 = element("div");
			div45 = element("div");
			t109 = text(t109_value);
			t110 = space();
			div46 = element("div");
			span51 = element("span");
			t111 = text("🌅 ");
			t112 = text(t112_value);
			t113 = space();
			b0 = element("b");
			t114 = text(t114_value);
			t115 = space();
			span52 = element("span");
			t116 = text("🌇 ");
			t117 = text(t117_value);
			t118 = space();
			b1 = element("b");
			t119 = text(t119_value);
			t120 = space();
			div47 = element("div");

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				each_blocks_1[i].c();
			}

			t121 = space();
			if (if_block4) if_block4.c();
			t122 = space();
			div51 = element("div");
			div49 = element("div");
			t123 = text(t123_value);
			t124 = space();
			div50 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t125 = space();
			if (if_block5) if_block5.c();
			t126 = space();
			div54 = element("div");
			div52 = element("div");
			t127 = text(t127_value);
			t128 = space();
			div53 = element("div");
			button0 = element("button");
			t129 = text("💨 ");
			t130 = text(t130_value);
			t131 = space();
			button1 = element("button");
			t132 = text("💨 ");
			t133 = text(t133_value);
			t134 = space();
			button2 = element("button");
			t135 = text("🌧️ ");
			t136 = text(t136_value);
			t137 = space();
			button3 = element("button");
			t138 = text("🌡️ ");
			t139 = text(t139_value);
			t140 = space();
			button4 = element("button");
			t141 = text("🌊 ");
			t142 = text(t142_value);
			t143 = space();
			button5 = element("button");
			t144 = text("🌡️ ");
			t145 = text(t145_value);
			t146 = space();
			div55 = element("div");
			t147 = text(t147_value);
			attr(span0, "class", "fa-time-chip svelte-hps9cx");
			attr(div0, "class", "fa-section-title svelte-hps9cx");
			attr(circle0, "cx", "60");
			attr(circle0, "cy", "60");
			attr(circle0, "r", "52");
			attr(circle0, "fill", "none");
			attr(circle0, "stroke", "rgba(255,255,255,0.12)");
			attr(circle0, "stroke-width", "11");
			attr(circle1, "cx", "60");
			attr(circle1, "cy", "60");
			attr(circle1, "r", "52");
			attr(circle1, "fill", "none");
			attr(circle1, "stroke", circle1_stroke_value = /*level*/ ctx[91].color);
			attr(circle1, "stroke-width", "11");
			attr(circle1, "stroke-linecap", "round");
			attr(circle1, "stroke-dasharray", circle1_stroke_dasharray_value = `${/*nowScore*/ ctx[13].total / 100 * 326.7} 326.7`);
			attr(circle1, "transform", "rotate(-90 60 60)");
			attr(svg, "viewBox", "0 0 120 120");
			attr(svg, "width", "120");
			attr(svg, "height", "120");
			attr(svg, "aria-hidden", "true");
			attr(svg, "focusable", "false");
			attr(div1, "class", "fa-score svelte-hps9cx");
			attr(div2, "class", "fa-level svelte-hps9cx");
			set_style(div2, "color", /*level*/ ctx[91].color);
			attr(div3, "class", "fa-gauge-center svelte-hps9cx");
			attr(div4, "class", "fa-gauge svelte-hps9cx");
			attr(span1, "class", "fa-emoji svelte-hps9cx");
			attr(span2, "class", "fa-now-temp svelte-hps9cx");
			attr(div5, "class", "fa-now-weather svelte-hps9cx");
			attr(div6, "class", "fa-now-desc svelte-hps9cx");
			attr(div7, "class", "fa-now-time svelte-hps9cx");
			attr(div8, "class", "fa-hero-side svelte-hps9cx");
			attr(div9, "class", "fa-hero svelte-hps9cx");
			attr(span3, "class", "fa-bd-name svelte-hps9cx");
			attr(div10, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div10, "width", /*nowScore*/ ctx[13].pressure / 25 * 100 + "%");
			attr(div11, "class", "fa-bd-bar svelte-hps9cx");
			attr(span4, "class", "fa-bd-val svelte-hps9cx");
			attr(div12, "class", "fa-bd-row svelte-hps9cx");
			attr(span5, "class", "fa-bd-name svelte-hps9cx");
			attr(div13, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div13, "width", /*nowScore*/ ctx[13].weather / 20 * 100 + "%");
			attr(div14, "class", "fa-bd-bar svelte-hps9cx");
			attr(span6, "class", "fa-bd-val svelte-hps9cx");
			attr(div15, "class", "fa-bd-row svelte-hps9cx");
			attr(span7, "class", "fa-bd-name svelte-hps9cx");
			attr(div16, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div16, "width", /*nowScore*/ ctx[13].wind / 15 * 100 + "%");
			attr(div17, "class", "fa-bd-bar svelte-hps9cx");
			attr(span8, "class", "fa-bd-val svelte-hps9cx");
			attr(div18, "class", "fa-bd-row svelte-hps9cx");
			attr(span9, "class", "fa-bd-name svelte-hps9cx");
			attr(div19, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div19, "width", /*nowScore*/ ctx[13].temp / 15 * 100 + "%");
			attr(div20, "class", "fa-bd-bar svelte-hps9cx");
			attr(span10, "class", "fa-bd-val svelte-hps9cx");
			attr(div21, "class", "fa-bd-row svelte-hps9cx");
			attr(span11, "class", "fa-bd-name svelte-hps9cx");
			attr(div22, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div22, "width", /*nowScore*/ ctx[13].time / 15 * 100 + "%");
			attr(div23, "class", "fa-bd-bar svelte-hps9cx");
			attr(span12, "class", "fa-bd-val svelte-hps9cx");
			attr(div24, "class", "fa-bd-row svelte-hps9cx");
			attr(span13, "class", "fa-bd-name svelte-hps9cx");
			attr(div25, "class", "fa-bd-fill svelte-hps9cx");
			set_style(div25, "width", /*nowScore*/ ctx[13].moon / 10 * 100 + "%");
			attr(div26, "class", "fa-bd-bar svelte-hps9cx");
			attr(span14, "class", "fa-bd-val svelte-hps9cx");
			attr(div27, "class", "fa-bd-row svelte-hps9cx");
			attr(div28, "class", "fa-breakdown svelte-hps9cx");
			attr(div29, "class", "fa-card fa-card--hero svelte-hps9cx");
			attr(div30, "class", "fa-section-title svelte-hps9cx");
			attr(span15, "class", "fa-item-icon svelte-hps9cx");
			attr(span16, "class", "fa-item-label svelte-hps9cx");
			attr(span17, "class", "fa-item-val svelte-hps9cx");
			attr(div31, "class", "fa-item svelte-hps9cx");
			attr(span18, "class", "fa-item-icon svelte-hps9cx");
			attr(span19, "class", "fa-item-label svelte-hps9cx");
			attr(span20, "class", "fa-item-val svelte-hps9cx");
			attr(div32, "class", "fa-item svelte-hps9cx");
			attr(span21, "class", "fa-item-icon svelte-hps9cx");
			attr(span22, "class", "fa-item-label svelte-hps9cx");
			attr(span23, "class", "fa-item-val svelte-hps9cx");
			attr(div33, "class", "fa-item svelte-hps9cx");
			attr(span24, "class", "fa-item-icon svelte-hps9cx");
			attr(span25, "class", "fa-item-label svelte-hps9cx");
			attr(span26, "class", "fa-item-val svelte-hps9cx");
			attr(div34, "class", "fa-item svelte-hps9cx");
			attr(span27, "class", "fa-item-icon svelte-hps9cx");
			attr(span28, "class", "fa-item-label svelte-hps9cx");
			attr(span29, "class", "fa-item-val svelte-hps9cx");
			attr(div35, "class", "fa-item svelte-hps9cx");
			attr(span30, "class", "fa-item-icon svelte-hps9cx");
			attr(span31, "class", "fa-item-label svelte-hps9cx");
			attr(span32, "class", "fa-item-val svelte-hps9cx");
			attr(div36, "class", "fa-item svelte-hps9cx");
			attr(span33, "class", "fa-item-icon svelte-hps9cx");
			attr(span34, "class", "fa-item-label svelte-hps9cx");
			attr(span35, "class", "fa-item-val svelte-hps9cx");
			attr(div37, "class", "fa-item svelte-hps9cx");
			attr(span36, "class", "fa-item-icon svelte-hps9cx");
			attr(span37, "class", "fa-item-label svelte-hps9cx");
			attr(span38, "class", "fa-item-val svelte-hps9cx");
			attr(div38, "class", "fa-item svelte-hps9cx");
			attr(span39, "class", "fa-item-icon svelte-hps9cx");
			attr(span40, "class", "fa-item-label svelte-hps9cx");
			attr(span41, "class", "fa-item-val svelte-hps9cx");
			attr(div39, "class", "fa-item svelte-hps9cx");
			attr(span42, "class", "fa-item-icon svelte-hps9cx");
			attr(span43, "class", "fa-item-label svelte-hps9cx");
			attr(span44, "class", "fa-item-val svelte-hps9cx");
			attr(div40, "class", "fa-item svelte-hps9cx");
			attr(span45, "class", "fa-item-icon svelte-hps9cx");
			attr(span46, "class", "fa-item-label svelte-hps9cx");
			attr(span47, "class", "fa-item-val svelte-hps9cx");
			attr(div41, "class", "fa-item svelte-hps9cx");
			attr(span48, "class", "fa-item-icon svelte-hps9cx");
			attr(span49, "class", "fa-item-label svelte-hps9cx");
			attr(span50, "class", "fa-item-val svelte-hps9cx");
			attr(div42, "class", "fa-item svelte-hps9cx");
			attr(div43, "class", "fa-grid svelte-hps9cx");
			attr(div44, "class", "fa-card svelte-hps9cx");
			attr(div45, "class", "fa-section-title svelte-hps9cx");
			attr(b0, "class", "svelte-hps9cx");
			attr(b1, "class", "svelte-hps9cx");
			attr(div46, "class", "fa-sun svelte-hps9cx");
			attr(div47, "class", "fa-prime-list svelte-hps9cx");
			attr(div48, "class", "fa-card svelte-hps9cx");
			attr(div49, "class", "fa-section-title svelte-hps9cx");
			attr(div50, "class", "fa-days svelte-hps9cx");
			attr(div51, "class", "fa-card svelte-hps9cx");
			attr(div52, "class", "fa-section-title svelte-hps9cx");
			attr(button0, "class", "fa-layer svelte-hps9cx");
			attr(button1, "class", "fa-layer svelte-hps9cx");
			attr(button2, "class", "fa-layer svelte-hps9cx");
			attr(button3, "class", "fa-layer svelte-hps9cx");
			attr(button4, "class", "fa-layer svelte-hps9cx");
			attr(button5, "class", "fa-layer svelte-hps9cx");
			attr(div53, "class", "fa-layers svelte-hps9cx");
			attr(div54, "class", "fa-card svelte-hps9cx");
			attr(div55, "class", "fa-footer svelte-hps9cx");
		},
		m(target, anchor) {
			if (if_block0) if_block0.m(target, anchor);
			insert(target, t0, anchor);
			insert(target, div29, anchor);
			append(div29, div0);
			append(div0, t1);
			append(div0, t2);
			append(div0, span0);
			append(span0, t3);
			append(span0, t4);
			append(div0, t5);
			if (if_block1) if_block1.m(div0, null);
			append(div29, t6);
			append(div29, div9);
			append(div9, div4);
			append(div4, svg);
			append(svg, circle0);
			append(svg, circle1);
			append(div4, t7);
			append(div4, div3);
			append(div3, div1);
			append(div1, t8);
			append(div3, t9);
			append(div3, div2);
			append(div2, t10);
			append(div9, t11);
			append(div9, div8);
			append(div8, div5);
			append(div5, span1);
			append(span1, t12);
			append(div5, t13);
			append(div5, span2);
			append(span2, t14);
			append(div8, t15);
			append(div8, div6);
			append(div6, t16);
			append(div8, t17);
			append(div8, div7);
			append(div7, t18);
			append(div29, t19);
			append(div29, div28);
			append(div28, div12);
			append(div12, span3);
			append(span3, t20);
			append(div12, t21);
			append(div12, div11);
			append(div11, div10);
			append(div12, t22);
			append(div12, span4);
			append(span4, t23);
			append(span4, t24);
			append(div28, t25);
			append(div28, div15);
			append(div15, span5);
			append(span5, t26);
			append(div15, t27);
			append(div15, div14);
			append(div14, div13);
			append(div15, t28);
			append(div15, span6);
			append(span6, t29);
			append(span6, t30);
			append(div28, t31);
			append(div28, div18);
			append(div18, span7);
			append(span7, t32);
			append(div18, t33);
			append(div18, div17);
			append(div17, div16);
			append(div18, t34);
			append(div18, span8);
			append(span8, t35);
			append(span8, t36);
			append(div28, t37);
			append(div28, div21);
			append(div21, span9);
			append(span9, t38);
			append(div21, t39);
			append(div21, div20);
			append(div20, div19);
			append(div21, t40);
			append(div21, span10);
			append(span10, t41);
			append(span10, t42);
			append(div28, t43);
			append(div28, div24);
			append(div24, span11);
			append(span11, t44);
			append(div24, t45);
			append(div24, div23);
			append(div23, div22);
			append(div24, t46);
			append(div24, span12);
			append(span12, t47);
			append(span12, t48);
			append(div28, t49);
			append(div28, div27);
			append(div27, span13);
			append(span13, t50);
			append(div27, t51);
			append(div27, div26);
			append(div26, div25);
			append(div27, t52);
			append(div27, span14);
			append(span14, t53);
			append(span14, t54);
			append(div28, t55);
			if (if_block2) if_block2.m(div28, null);
			insert(target, t56, anchor);
			if (if_block3) if_block3.m(target, anchor);
			insert(target, t57, anchor);
			insert(target, div44, anchor);
			append(div44, div30);
			append(div30, t58);
			append(div44, t59);
			append(div44, div43);
			append(div43, div31);
			append(div31, span15);
			append(div31, span16);
			append(span16, t61);
			append(div31, span17);
			append(span17, t62);
			append(div43, t63);
			append(div43, div32);
			append(div32, span18);
			append(div32, span19);
			append(span19, t65);
			append(div32, span20);
			append(span20, t66);
			append(div43, t67);
			append(div43, div33);
			append(div33, span21);
			append(div33, span22);
			append(span22, t69);
			append(div33, span23);
			append(span23, t70);
			append(div43, t71);
			append(div43, div34);
			append(div34, span24);
			append(div34, span25);
			append(span25, t73);
			append(div34, span26);
			append(span26, t74);
			append(span26, t75);
			append(div43, t76);
			append(div43, div35);
			append(div35, span27);
			append(div35, span28);
			append(span28, t78);
			append(div35, span29);
			append(span29, t79);
			append(div43, t80);
			append(div43, div36);
			append(div36, span30);
			append(div36, span31);
			append(span31, t82);
			append(div36, span32);
			append(span32, t83);
			append(div43, t84);
			append(div43, div37);
			append(div37, span33);
			append(div37, span34);
			append(span34, t86);
			append(div37, span35);
			append(span35, t87);
			append(div43, t88);
			append(div43, div38);
			append(div38, span36);
			append(div38, span37);
			append(span37, t90);
			append(div38, span38);
			append(span38, t91);
			append(div43, t92);
			append(div43, div39);
			append(div39, span39);
			append(div39, span40);
			append(span40, t94);
			append(div39, span41);
			append(span41, t95);
			append(div43, t96);
			append(div43, div40);
			append(div40, span42);
			append(div40, span43);
			append(span43, t98);
			append(div40, span44);
			append(span44, t99);
			append(div43, t100);
			append(div43, div41);
			append(div41, span45);
			append(div41, span46);
			append(span46, t102);
			append(div41, span47);
			append(span47, t103);
			append(div43, t104);
			append(div43, div42);
			append(div42, span48);
			append(div42, span49);
			append(span49, t106);
			append(div42, span50);
			insert(target, t108, anchor);
			insert(target, div48, anchor);
			append(div48, div45);
			append(div45, t109);
			append(div48, t110);
			append(div48, div46);
			append(div46, span51);
			append(span51, t111);
			append(span51, t112);
			append(span51, t113);
			append(span51, b0);
			append(b0, t114);
			append(div46, t115);
			append(div46, span52);
			append(span52, t116);
			append(span52, t117);
			append(span52, t118);
			append(span52, b1);
			append(b1, t119);
			append(div48, t120);
			append(div48, div47);

			for (let i = 0; i < each_blocks_1.length; i += 1) {
				if (each_blocks_1[i]) {
					each_blocks_1[i].m(div47, null);
				}
			}

			insert(target, t121, anchor);
			if (if_block4) if_block4.m(target, anchor);
			insert(target, t122, anchor);
			insert(target, div51, anchor);
			append(div51, div49);
			append(div49, t123);
			append(div51, t124);
			append(div51, div50);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div50, null);
				}
			}

			insert(target, t125, anchor);
			if (if_block5) if_block5.m(target, anchor);
			insert(target, t126, anchor);
			insert(target, div54, anchor);
			append(div54, div52);
			append(div52, t127);
			append(div54, t128);
			append(div54, div53);
			append(div53, button0);
			append(button0, t129);
			append(button0, t130);
			append(div53, t131);
			append(div53, button1);
			append(button1, t132);
			append(button1, t133);
			append(div53, t134);
			append(div53, button2);
			append(button2, t135);
			append(button2, t136);
			append(div53, t137);
			append(div53, button3);
			append(button3, t138);
			append(button3, t139);
			append(div53, t140);
			append(div53, button4);
			append(button4, t141);
			append(button4, t142);
			append(div53, t143);
			append(div53, button5);
			append(button5, t144);
			append(button5, t145);
			insert(target, t146, anchor);
			insert(target, div55, anchor);
			append(div55, t147);

			if (!mounted) {
				dispose = [
					listen(button0, "click", /*click_handler_1*/ ctx[52]),
					listen(button1, "click", /*click_handler_2*/ ctx[53]),
					listen(button2, "click", /*click_handler_3*/ ctx[54]),
					listen(button3, "click", /*click_handler_4*/ ctx[55]),
					listen(button4, "click", /*click_handler_5*/ ctx[56]),
					listen(button5, "click", /*click_handler_6*/ ctx[57])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (/*currentSevere*/ ctx[19].length > 0) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_8(ctx);
					if_block0.c();
					if_block0.m(t0.parentNode, t0);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t1_value !== (t1_value = /*t*/ ctx[22]('currentIndex') + "")) set_data(t1, t1_value);
			if (dirty[0] & /*nowScore*/ 8192 && t4_value !== (t4_value = formatLocalTime(/*nowScore*/ ctx[13].ts, /*offset*/ ctx[89]) + "")) set_data(t4, t4_value);

			if (!/*isNowTime*/ ctx[16]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_7(ctx);
					if_block1.c();
					if_block1.m(div0, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*nowScore*/ 8192 && circle1_stroke_value !== (circle1_stroke_value = /*level*/ ctx[91].color)) {
				attr(circle1, "stroke", circle1_stroke_value);
			}

			if (dirty[0] & /*nowScore*/ 8192 && circle1_stroke_dasharray_value !== (circle1_stroke_dasharray_value = `${/*nowScore*/ ctx[13].total / 100 * 326.7} 326.7`)) {
				attr(circle1, "stroke-dasharray", circle1_stroke_dasharray_value);
			}

			if (dirty[0] & /*nowScore*/ 8192 && t8_value !== (t8_value = /*nowScore*/ ctx[13].total + "")) set_data(t8, t8_value);
			if (dirty[0] & /*nowScore, lang*/ 8193 && t10_value !== (t10_value = levelLabel(/*level*/ ctx[91].level, /*lang*/ ctx[0]) + "")) set_data(t10, t10_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div2, "color", /*level*/ ctx[91].color);
			}

			if (dirty[0] & /*nowScore, lang*/ 8193 && t12_value !== (t12_value = /*weather*/ ctx[90].emoji + "")) set_data(t12, t12_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t14_value !== (t14_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.temperature[/*nowIdx*/ ctx[14]]) + "")) set_data(t14, t14_value);
			if (dirty[0] & /*nowScore, lang*/ 8193 && t16_value !== (t16_value = /*weather*/ ctx[90].text + "")) set_data(t16, t16_value);

			if (dirty[0] & /*t, bestToday, lang*/ 4227073 && t18_value !== (t18_value = /*t*/ ctx[22]('todayBest', {
				time: /*bestToday*/ ctx[15]
				? formatLocalTime(/*bestToday*/ ctx[15].ts, /*offset*/ ctx[89])
				: '--',
				weekday: /*bestToday*/ ctx[15]
				? weekdayName(/*bestToday*/ ctx[15].ts, /*offset*/ ctx[89], /*lang*/ ctx[0])
				: ''
			}) + "")) set_data(t18, t18_value);

			if (dirty[0] & /*t*/ 4194304 && t20_value !== (t20_value = /*t*/ ctx[22]('scorePressure') + "")) set_data(t20, t20_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div10, "width", /*nowScore*/ ctx[13].pressure / 25 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t23_value !== (t23_value = /*nowScore*/ ctx[13].pressure + "")) set_data(t23, t23_value);
			if (dirty[0] & /*t*/ 4194304 && t26_value !== (t26_value = /*t*/ ctx[22]('scoreWeather') + "")) set_data(t26, t26_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div13, "width", /*nowScore*/ ctx[13].weather / 20 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t29_value !== (t29_value = /*nowScore*/ ctx[13].weather + "")) set_data(t29, t29_value);
			if (dirty[0] & /*t*/ 4194304 && t32_value !== (t32_value = /*t*/ ctx[22]('scoreWind') + "")) set_data(t32, t32_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div16, "width", /*nowScore*/ ctx[13].wind / 15 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t35_value !== (t35_value = /*nowScore*/ ctx[13].wind + "")) set_data(t35, t35_value);
			if (dirty[0] & /*t*/ 4194304 && t38_value !== (t38_value = /*t*/ ctx[22]('scoreTemp') + "")) set_data(t38, t38_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div19, "width", /*nowScore*/ ctx[13].temp / 15 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t41_value !== (t41_value = /*nowScore*/ ctx[13].temp + "")) set_data(t41, t41_value);
			if (dirty[0] & /*t*/ 4194304 && t44_value !== (t44_value = /*t*/ ctx[22]('scoreTime') + "")) set_data(t44, t44_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div22, "width", /*nowScore*/ ctx[13].time / 15 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t47_value !== (t47_value = /*nowScore*/ ctx[13].time + "")) set_data(t47, t47_value);

			if (dirty[0] & /*t, air, nowIdx, lang*/ 4211201 && t50_value !== (t50_value = /*t*/ ctx[22]('moonLine', {
				phase: moonPhaseText(/*air*/ ctx[9].data.moonPhase[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0])
			}) + "")) set_data(t50, t50_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div25, "width", /*nowScore*/ ctx[13].moon / 10 * 100 + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t53_value !== (t53_value = /*nowScore*/ ctx[13].moon + "")) set_data(t53, t53_value);

			if (/*nowScore*/ ctx[13].safety < 0) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_6(ctx);
					if_block2.c();
					if_block2.m(div28, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*alerts*/ ctx[11].length > 0) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_5(ctx);
					if_block3.c();
					if_block3.m(t57.parentNode, t57);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t58_value !== (t58_value = /*t*/ ctx[22]('currentConditions') + "")) set_data(t58, t58_value);
			if (dirty[0] & /*t*/ 4194304 && t61_value !== (t61_value = /*t*/ ctx[22]('lblTemp') + "")) set_data(t61, t61_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t62_value !== (t62_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.temperature[/*nowIdx*/ ctx[14]]) + "")) set_data(t62, t62_value);
			if (dirty[0] & /*t*/ 4194304 && t65_value !== (t65_value = /*t*/ ctx[22]('lblFeels') + "")) set_data(t65, t65_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t66_value !== (t66_value = /*tempText*/ ctx[28](/*air*/ ctx[9].data.feelTemperature[/*nowIdx*/ ctx[14]]) + "")) set_data(t66, t66_value);
			if (dirty[0] & /*t*/ 4194304 && t69_value !== (t69_value = /*t*/ ctx[22]('lblWind') + "")) set_data(t69, t69_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t70_value !== (t70_value = /*windText*/ ctx[29](/*air*/ ctx[9].data.wind[/*nowIdx*/ ctx[14]]) + "")) set_data(t70, t70_value);
			if (dirty[0] & /*t*/ 4194304 && t73_value !== (t73_value = /*t*/ ctx[22]('lblDir') + "")) set_data(t73, t73_value);
			if (dirty[0] & /*air, nowIdx, lang*/ 16897 && t74_value !== (t74_value = dir2compass(/*air*/ ctx[9].data.windDir[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0]) + "")) set_data(t74, t74_value);
			if (dirty[0] & /*t*/ 4194304 && t75_value !== (t75_value = /*t*/ ctx[22]('windSuffix') + "")) set_data(t75, t75_value);
			if (dirty[0] & /*t*/ 4194304 && t78_value !== (t78_value = /*t*/ ctx[22]('lblGust') + "")) set_data(t78, t78_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t79_value !== (t79_value = /*windText*/ ctx[29](/*air*/ ctx[9].data.windGust[/*nowIdx*/ ctx[14]]) + "")) set_data(t79, t79_value);
			if (dirty[0] & /*t*/ 4194304 && t82_value !== (t82_value = /*t*/ ctx[22]('lblPressure') + "")) set_data(t82, t82_value);
			if (dirty[0] & /*air, nowIdx*/ 16896 && t83_value !== (t83_value = /*pressureText*/ ctx[30](/*air*/ ctx[9].data.pressure[/*nowIdx*/ ctx[14]]) + "")) set_data(t83, t83_value);
			if (dirty[0] & /*t*/ 4194304 && t86_value !== (t86_value = /*t*/ ctx[22]('lblTrend') + "")) set_data(t86, t86_value);
			if (dirty[0] & /*nowIdx, lang*/ 16385 && t87_value !== (t87_value = /*pressureTrend*/ ctx[34](/*nowIdx*/ ctx[14], /*lang*/ ctx[0]) + "")) set_data(t87, t87_value);
			if (dirty[0] & /*t*/ 4194304 && t90_value !== (t90_value = /*t*/ ctx[22]('lblHumidity') + "")) set_data(t90, t90_value);
			if (dirty[0] & /*nowIdx*/ 16384 && t91_value !== (t91_value = /*humidityText*/ ctx[35](/*nowIdx*/ ctx[14]) + "")) set_data(t91, t91_value);
			if (dirty[0] & /*t*/ 4194304 && t94_value !== (t94_value = /*t*/ ctx[22]('lblClouds') + "")) set_data(t94, t94_value);
			if (dirty[0] & /*nowIdx*/ 16384 && t95_value !== (t95_value = /*cloudText*/ ctx[36](/*nowIdx*/ ctx[14]) + "")) set_data(t95, t95_value);
			if (dirty[0] & /*t, airStepHours*/ 4325376 && t98_value !== (t98_value = /*t*/ ctx[22]('lblPrecipStep', { h: /*airStepHours*/ ctx[17] }) + "")) set_data(t98, t98_value);
			if (dirty[0] & /*nowIdx*/ 16384 && t99_value !== (t99_value = /*rainText*/ ctx[37](/*nowIdx*/ ctx[14]) + "")) set_data(t99, t99_value);
			if (dirty[0] & /*t*/ 4194304 && t102_value !== (t102_value = /*t*/ ctx[22]('lblMoon') + "")) set_data(t102, t102_value);
			if (dirty[0] & /*air, nowIdx, lang*/ 16897 && t103_value !== (t103_value = moonPhaseText(/*air*/ ctx[9].data.moonPhase[/*nowIdx*/ ctx[14]], /*lang*/ ctx[0]) + "")) set_data(t103, t103_value);
			if (dirty[0] & /*t*/ 4194304 && t106_value !== (t106_value = /*t*/ ctx[22]('lblElevation') + "")) set_data(t106, t106_value);
			if (dirty[0] & /*t*/ 4194304 && t109_value !== (t109_value = /*t*/ ctx[22]('sunTitle') + "")) set_data(t109, t109_value);
			if (dirty[0] & /*t*/ 4194304 && t112_value !== (t112_value = /*t*/ ctx[22]('sunrise') + "")) set_data(t112, t112_value);
			if (dirty[0] & /*air*/ 512 && t114_value !== (t114_value = (/*air*/ ctx[9].celestial?.sunrise ?? '--') + "")) set_data(t114, t114_value);
			if (dirty[0] & /*t*/ 4194304 && t117_value !== (t117_value = /*t*/ ctx[22]('sunset') + "")) set_data(t117, t117_value);
			if (dirty[0] & /*air*/ 512 && t119_value !== (t119_value = (/*air*/ ctx[9].celestial?.sunset ?? '--') + "")) set_data(t119, t119_value);

			if (dirty[0] & /*primes, lang, tzOffsetOf, t*/ 20975617 | dirty[1] & /*primeScoreText*/ 256) {
				each_value_2 = ensure_array_like(/*primes*/ ctx[12]);
				let i;

				for (i = 0; i < each_value_2.length; i += 1) {
					const child_ctx = get_each_context_2(ctx, each_value_2, i);

					if (each_blocks_1[i]) {
						each_blocks_1[i].p(child_ctx, dirty);
					} else {
						each_blocks_1[i] = create_each_block_2(child_ctx);
						each_blocks_1[i].c();
						each_blocks_1[i].m(div47, null);
					}
				}

				for (; i < each_blocks_1.length; i += 1) {
					each_blocks_1[i].d(1);
				}

				each_blocks_1.length = each_value_2.length;
			}

			if (/*hourly12*/ ctx[21].length > 0) {
				if (if_block4) {
					if_block4.p(ctx, dirty);
				} else {
					if_block4 = create_if_block_3(ctx);
					if_block4.c();
					if_block4.m(t122.parentNode, t122);
				}
			} else if (if_block4) {
				if_block4.d(1);
				if_block4 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t123_value !== (t123_value = /*t*/ ctx[22]('nextDays') + "")) set_data(t123, t123_value);

			if (dirty[0] & /*upcomingDays, tzOffsetOf, todayKey, t, lang, tempText*/ 290455557) {
				each_value = ensure_array_like(/*upcomingDays*/ ctx[20]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div50, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*waves, waveIdx*/ 263168) show_if = /*waves*/ ctx[10] && /*hasWavesData*/ ctx[40](/*waves*/ ctx[10]) && /*waveIdx*/ ctx[18] !== null;

			if (show_if) {
				if (if_block5) {
					if_block5.p(get_if_ctx(ctx), dirty);
				} else {
					if_block5 = create_if_block_1(get_if_ctx(ctx));
					if_block5.c();
					if_block5.m(t126.parentNode, t126);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t127_value !== (t127_value = /*t*/ ctx[22]('layersTitle') + "")) set_data(t127, t127_value);
			if (dirty[0] & /*t*/ 4194304 && t130_value !== (t130_value = /*t*/ ctx[22]('layerWind') + "")) set_data(t130, t130_value);
			if (dirty[0] & /*t*/ 4194304 && t133_value !== (t133_value = /*t*/ ctx[22]('layerGust') + "")) set_data(t133, t133_value);
			if (dirty[0] & /*t*/ 4194304 && t136_value !== (t136_value = /*t*/ ctx[22]('layerRain') + "")) set_data(t136, t136_value);
			if (dirty[0] & /*t*/ 4194304 && t139_value !== (t139_value = /*t*/ ctx[22]('layerTemp') + "")) set_data(t139, t139_value);
			if (dirty[0] & /*t*/ 4194304 && t142_value !== (t142_value = /*t*/ ctx[22]('layerWaves') + "")) set_data(t142, t142_value);
			if (dirty[0] & /*t*/ 4194304 && t145_value !== (t145_value = /*t*/ ctx[22]('layerSST') + "")) set_data(t145, t145_value);

			if (dirty[0] & /*t, air*/ 4194816 && t147_value !== (t147_value = /*t*/ ctx[22]('footer', {
				model: /*air*/ ctx[9].header.model.toUpperCase(),
				time: /*updateText*/ ctx[43]()
			}) + "")) set_data(t147, t147_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(div29);
				detach(t56);
				detach(t57);
				detach(div44);
				detach(t108);
				detach(div48);
				detach(t121);
				detach(t122);
				detach(div51);
				detach(t125);
				detach(t126);
				detach(div54);
				detach(t146);
				detach(div55);
			}

			if (if_block0) if_block0.d(detaching);
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d(detaching);
			destroy_each(each_blocks_1, detaching);
			if (if_block4) if_block4.d(detaching);
			destroy_each(each_blocks, detaching);
			if (if_block5) if_block5.d(detaching);
			mounted = false;
			run_all(dispose);
		}
	};
}

// (59:8) {#if currentSevere.length > 0}
function create_if_block_8(ctx) {
	let div1;
	let div0;
	let t0;
	let t1_value = /*t*/ ctx[22]('severeTitle') + "";
	let t1;
	let t2;
	let t3;
	let if_block = !/*isNowTime*/ ctx[16] && create_if_block_9(ctx);
	let each_value_4 = ensure_array_like(/*currentSevere*/ ctx[19]);
	let each_blocks = [];

	for (let i = 0; i < each_value_4.length; i += 1) {
		each_blocks[i] = create_each_block_4(get_each_context_4(ctx, each_value_4, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = text("⚠️ ");
			t1 = text(t1_value);
			t2 = space();
			if (if_block) if_block.c();
			t3 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "fa-warn-title svelte-hps9cx");
			attr(div1, "class", "fa-warn svelte-hps9cx");
			attr(div1, "role", "alert");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, t0);
			append(div0, t1);
			append(div0, t2);
			if (if_block) if_block.m(div0, null);
			append(div1, t3);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t1_value !== (t1_value = /*t*/ ctx[22]('severeTitle') + "")) set_data(t1, t1_value);

			if (!/*isNowTime*/ ctx[16]) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_9(ctx);
					if_block.c();
					if_block.m(div0, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*currentSevere, t, tzOffsetOf, lang*/ 21495809) {
				each_value_4 = ensure_array_like(/*currentSevere*/ ctx[19]);
				let i;

				for (i = 0; i < each_value_4.length; i += 1) {
					const child_ctx = get_each_context_4(ctx, each_value_4, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_4(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value_4.length;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div1);
			}

			if (if_block) if_block.d();
			destroy_each(each_blocks, detaching);
		}
	};
}

// (63:20) {#if !isNowTime}
function create_if_block_9(ctx) {
	let span;
	let t_1_value = /*t*/ ctx[22]('forecastTime') + "";
	let t_1;

	return {
		c() {
			span = element("span");
			t_1 = text(t_1_value);
			attr(span, "class", "fa-fcst-badge");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t_1_value !== (t_1_value = /*t*/ ctx[22]('forecastTime') + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (67:16) {#each currentSevere as c}
function create_each_block_4(ctx) {
	let div4;
	let span;
	let t0_value = severeEmoji(/*c*/ ctx[108].kind) + "";
	let t0;
	let t1;
	let div3;
	let div0;
	let t2_value = severeLabel(/*c*/ ctx[108].kind, /*lang*/ ctx[0]) + "";
	let t2;
	let t3;
	let div1;
	let t4_value = severeMsg(/*c*/ ctx[108].kind, /*lang*/ ctx[0]) + "";
	let t4;
	let t5;
	let div2;

	let t6_value = (/*c*/ ctx[108].end !== null
	? /*t*/ ctx[22]('severeEndAt', {
			time: formatLocalDateTime(/*c*/ ctx[108].end, /*offset*/ ctx[89])
		})
	: /*t*/ ctx[22]('severePersist')) + "";

	let t6;
	let t7;

	return {
		c() {
			div4 = element("div");
			span = element("span");
			t0 = text(t0_value);
			t1 = space();
			div3 = element("div");
			div0 = element("div");
			t2 = text(t2_value);
			t3 = space();
			div1 = element("div");
			t4 = text(t4_value);
			t5 = space();
			div2 = element("div");
			t6 = text(t6_value);
			t7 = space();
			attr(span, "class", "fa-warn-emoji svelte-hps9cx");
			attr(div0, "class", "fa-warn-label svelte-hps9cx");
			attr(div1, "class", "fa-warn-msg svelte-hps9cx");
			attr(div2, "class", "fa-warn-end svelte-hps9cx");
			attr(div3, "class", "fa-warn-body svelte-hps9cx");
			attr(div4, "class", "fa-warn-item svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div4, anchor);
			append(div4, span);
			append(span, t0);
			append(div4, t1);
			append(div4, div3);
			append(div3, div0);
			append(div0, t2);
			append(div3, t3);
			append(div3, div1);
			append(div1, t4);
			append(div3, t5);
			append(div3, div2);
			append(div2, t6);
			append(div4, t7);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*currentSevere*/ 524288 && t0_value !== (t0_value = severeEmoji(/*c*/ ctx[108].kind) + "")) set_data(t0, t0_value);
			if (dirty[0] & /*currentSevere, lang*/ 524289 && t2_value !== (t2_value = severeLabel(/*c*/ ctx[108].kind, /*lang*/ ctx[0]) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*currentSevere, lang*/ 524289 && t4_value !== (t4_value = severeMsg(/*c*/ ctx[108].kind, /*lang*/ ctx[0]) + "")) set_data(t4, t4_value);

			if (dirty[0] & /*currentSevere, t*/ 4718592 && t6_value !== (t6_value = (/*c*/ ctx[108].end !== null
			? /*t*/ ctx[22]('severeEndAt', {
					time: formatLocalDateTime(/*c*/ ctx[108].end, /*offset*/ ctx[89])
				})
			: /*t*/ ctx[22]('severePersist')) + "")) set_data(t6, t6_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div4);
			}
		}
	};
}

// (89:16) {#if !isNowTime}
function create_if_block_7(ctx) {
	let span;
	let t_1_value = /*t*/ ctx[22]('forecastTime') + "";
	let t_1;

	return {
		c() {
			span = element("span");
			t_1 = text(t_1_value);
			attr(span, "class", "fa-fcst-badge svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t_1_value !== (t_1_value = /*t*/ ctx[22]('forecastTime') + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (161:16) {#if nowScore.safety < 0}
function create_if_block_6(ctx) {
	let div2;
	let span0;
	let t0_value = /*t*/ ctx[22]('scoreSafety') + "";
	let t0;
	let t1;
	let div1;
	let div0;
	let t2;
	let span1;
	let t3_value = /*nowScore*/ ctx[13].safety + "";
	let t3;

	return {
		c() {
			div2 = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			div0 = element("div");
			t2 = space();
			span1 = element("span");
			t3 = text(t3_value);
			attr(span0, "class", "fa-bd-name svelte-hps9cx");
			attr(div0, "class", "fa-bd-fill fa-bd-fill--neg svelte-hps9cx");
			set_style(div0, "width", Math.min(100, Math.abs(/*nowScore*/ ctx[13].safety) / 40 * 100) + "%");
			attr(div1, "class", "fa-bd-bar svelte-hps9cx");
			attr(span1, "class", "fa-bd-val fa-bd-val--neg svelte-hps9cx");
			attr(div2, "class", "fa-bd-row fa-bd-row--safety svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, span0);
			append(span0, t0);
			append(div2, t1);
			append(div2, div1);
			append(div1, div0);
			append(div2, t2);
			append(div2, span1);
			append(span1, t3);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t0_value !== (t0_value = /*t*/ ctx[22]('scoreSafety') + "")) set_data(t0, t0_value);

			if (dirty[0] & /*nowScore*/ 8192) {
				set_style(div0, "width", Math.min(100, Math.abs(/*nowScore*/ ctx[13].safety) / 40 * 100) + "%");
			}

			if (dirty[0] & /*nowScore*/ 8192 && t3_value !== (t3_value = /*nowScore*/ ctx[13].safety + "")) set_data(t3, t3_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (172:8) {#if alerts.length > 0}
function create_if_block_5(ctx) {
	let div1;
	let div0;
	let t0;
	let t1_value = /*t*/ ctx[22]('alertsTitle') + "";
	let t1;
	let t2;
	let each_value_3 = ensure_array_like(/*alerts*/ ctx[11]);
	let each_blocks = [];

	for (let i = 0; i < each_value_3.length; i += 1) {
		each_blocks[i] = create_each_block_3(get_each_context_3(ctx, each_value_3, i));
	}

	return {
		c() {
			div1 = element("div");
			div0 = element("div");
			t0 = text("⚠️ ");
			t1 = text(t1_value);
			t2 = space();

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "fa-section-title svelte-hps9cx");
			attr(div1, "class", "fa-card svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div1, anchor);
			append(div1, div0);
			append(div0, t0);
			append(div0, t1);
			append(div1, t2);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t1_value !== (t1_value = /*t*/ ctx[22]('alertsTitle') + "")) set_data(t1, t1_value);

			if (dirty[0] & /*alerts, air, t, lang*/ 4196865 | dirty[1] & /*alertSeverityClass, alertTimeText*/ 24576) {
				each_value_3 = ensure_array_like(/*alerts*/ ctx[11]);
				let i;

				for (i = 0; i < each_value_3.length; i += 1) {
					const child_ctx = get_each_context_3(ctx, each_value_3, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_3(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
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
				detach(div1);
			}

			destroy_each(each_blocks, detaching);
		}
	};
}

// (175:16) {#each alerts as a}
function create_each_block_3(ctx) {
	let div3;
	let div0;
	let b;
	let t0_value = alertTypeText(/*a*/ ctx[105].type, /*lang*/ ctx[0]) + "";
	let t0;
	let t1;
	let span;
	let t2_value = alertSeverityText(/*a*/ ctx[105].severity, /*lang*/ ctx[0]) + "";
	let t2;
	let t3;
	let div1;
	let t4_value = (/*a*/ ctx[105].event || /*a*/ ctx[105].headline || '') + "";
	let t4;
	let t5;
	let div2;
	let t6_value = /*alertTimeText*/ ctx[45](/*a*/ ctx[105]) + "";
	let t6;
	let t7;
	let t8_value = /*t*/ ctx[22]('modelLabel') + "";
	let t8;
	let t9;
	let t10_value = /*air*/ ctx[9].header.model.toUpperCase() + "";
	let t10;
	let t11;

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			b = element("b");
			t0 = text(t0_value);
			t1 = space();
			span = element("span");
			t2 = text(t2_value);
			t3 = space();
			div1 = element("div");
			t4 = text(t4_value);
			t5 = space();
			div2 = element("div");
			t6 = text(t6_value);
			t7 = text(" · ");
			t8 = text(t8_value);
			t9 = space();
			t10 = text(t10_value);
			t11 = space();
			attr(span, "class", "fa-alert-sev svelte-hps9cx");
			attr(div0, "class", "fa-alert-title svelte-hps9cx");
			attr(div1, "class", "fa-alert-event svelte-hps9cx");
			attr(div2, "class", "fa-alert-time svelte-hps9cx");
			attr(div3, "class", "fa-alert svelte-hps9cx");
			toggle_class(div3, "fa-alert--sev", /*alertSeverityClass*/ ctx[44](/*a*/ ctx[105].severity));
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div0, b);
			append(b, t0);
			append(div0, t1);
			append(div0, span);
			append(span, t2);
			append(div3, t3);
			append(div3, div1);
			append(div1, t4);
			append(div3, t5);
			append(div3, div2);
			append(div2, t6);
			append(div2, t7);
			append(div2, t8);
			append(div2, t9);
			append(div2, t10);
			append(div3, t11);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*alerts, lang*/ 2049 && t0_value !== (t0_value = alertTypeText(/*a*/ ctx[105].type, /*lang*/ ctx[0]) + "")) set_data(t0, t0_value);
			if (dirty[0] & /*alerts, lang*/ 2049 && t2_value !== (t2_value = alertSeverityText(/*a*/ ctx[105].severity, /*lang*/ ctx[0]) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*alerts*/ 2048 && t4_value !== (t4_value = (/*a*/ ctx[105].event || /*a*/ ctx[105].headline || '') + "")) set_data(t4, t4_value);
			if (dirty[0] & /*alerts*/ 2048 && t6_value !== (t6_value = /*alertTimeText*/ ctx[45](/*a*/ ctx[105]) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*t*/ 4194304 && t8_value !== (t8_value = /*t*/ ctx[22]('modelLabel') + "")) set_data(t8, t8_value);
			if (dirty[0] & /*air*/ 512 && t10_value !== (t10_value = /*air*/ ctx[9].header.model.toUpperCase() + "")) set_data(t10, t10_value);

			if (dirty[0] & /*alerts*/ 2048 | dirty[1] & /*alertSeverityClass*/ 8192) {
				toggle_class(div3, "fa-alert--sev", /*alertSeverityClass*/ ctx[44](/*a*/ ctx[105].severity));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
			}
		}
	};
}

// (217:16) {#each primes as p}
function create_each_block_2(ctx) {
	let div;
	let span0;
	let t0_value = /*p*/ ctx[102].emoji + "";
	let t0;
	let t1;
	let span1;

	let t2_value = /*t*/ ctx[22](/*p*/ ctx[102].kind === 'morning'
	? 'primeMorning'
	: 'primeEvening') + "";

	let t2;
	let t3;
	let span2;
	let t4_value = /*p*/ ctx[102].date + "";
	let t4;
	let t5;
	let t6_value = formatLocalTime(/*p*/ ctx[102].start, /*offset*/ ctx[89]) + "";
	let t6;
	let t7;
	let t8_value = formatLocalTime(/*p*/ ctx[102].end, /*offset*/ ctx[89]) + "";
	let t8;
	let t9;
	let span3;
	let t10_value = /*primeScoreText*/ ctx[39](/*p*/ ctx[102], /*lang*/ ctx[0]) + "";
	let t10;
	let t11;

	return {
		c() {
			div = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span2 = element("span");
			t4 = text(t4_value);
			t5 = space();
			t6 = text(t6_value);
			t7 = text(" – ");
			t8 = text(t8_value);
			t9 = space();
			span3 = element("span");
			t10 = text(t10_value);
			t11 = space();
			attr(span0, "class", "fa-prime-emoji svelte-hps9cx");
			attr(span1, "class", "fa-prime-label svelte-hps9cx");
			attr(span2, "class", "fa-prime-time svelte-hps9cx");
			attr(span3, "class", "fa-prime-score svelte-hps9cx");
			attr(div, "class", "fa-prime svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, span0);
			append(span0, t0);
			append(div, t1);
			append(div, span1);
			append(span1, t2);
			append(div, t3);
			append(div, span2);
			append(span2, t4);
			append(span2, t5);
			append(span2, t6);
			append(span2, t7);
			append(span2, t8);
			append(div, t9);
			append(div, span3);
			append(span3, t10);
			append(div, t11);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*primes*/ 4096 && t0_value !== (t0_value = /*p*/ ctx[102].emoji + "")) set_data(t0, t0_value);

			if (dirty[0] & /*t, primes*/ 4198400 && t2_value !== (t2_value = /*t*/ ctx[22](/*p*/ ctx[102].kind === 'morning'
			? 'primeMorning'
			: 'primeEvening') + "")) set_data(t2, t2_value);

			if (dirty[0] & /*primes*/ 4096 && t4_value !== (t4_value = /*p*/ ctx[102].date + "")) set_data(t4, t4_value);
			if (dirty[0] & /*primes*/ 4096 && t6_value !== (t6_value = formatLocalTime(/*p*/ ctx[102].start, /*offset*/ ctx[89]) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*primes*/ 4096 && t8_value !== (t8_value = formatLocalTime(/*p*/ ctx[102].end, /*offset*/ ctx[89]) + "")) set_data(t8, t8_value);
			if (dirty[0] & /*primes, lang*/ 4097 && t10_value !== (t10_value = /*primeScoreText*/ ctx[39](/*p*/ ctx[102], /*lang*/ ctx[0]) + "")) set_data(t10, t10_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (229:8) {#if hourly12.length > 0}
function create_if_block_3(ctx) {
	let div2;
	let div0;
	let t0_value = /*t*/ ctx[22]('nextHours') + "";
	let t0;
	let t1;
	let t2;
	let div1;
	let if_block = /*hourlyStepH*/ ctx[3] > 1 && create_if_block_4(ctx);
	let each_value_1 = ensure_array_like(/*hourly12*/ ctx[21]);
	let each_blocks = [];

	for (let i = 0; i < each_value_1.length; i += 1) {
		each_blocks[i] = create_each_block_1(get_each_context_1(ctx, each_value_1, i));
	}

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			if (if_block) if_block.c();
			t2 = space();
			div1 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			attr(div0, "class", "fa-section-title svelte-hps9cx");
			attr(div1, "class", "fa-hours svelte-hps9cx");
			attr(div2, "class", "fa-card svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div0, t0);
			append(div0, t1);
			if (if_block) if_block.m(div0, null);
			append(div2, t2);
			append(div2, div1);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div1, null);
				}
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t0_value !== (t0_value = /*t*/ ctx[22]('nextHours') + "")) set_data(t0, t0_value);

			if (/*hourlyStepH*/ ctx[3] > 1) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_4(ctx);
					if_block.c();
					if_block.m(div0, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*hourly12, nowTs, hourlyStepH, lang, tzOffsetOf*/ 18874379) {
				each_value_1 = ensure_array_like(/*hourly12*/ ctx[21]);
				let i;

				for (i = 0; i < each_value_1.length; i += 1) {
					const child_ctx = get_each_context_1(ctx, each_value_1, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block_1(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div1, null);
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
				detach(div2);
			}

			if (if_block) if_block.d();
			destroy_each(each_blocks, detaching);
		}
	};
}

// (233:20) {#if hourlyStepH > 1}
function create_if_block_4(ctx) {
	let span;
	let t0;
	let t1_value = /*t*/ ctx[22]('hourlyStep', { h: /*hourlyStepH*/ ctx[3] }) + "";
	let t1;
	let t2;

	return {
		c() {
			span = element("span");
			t0 = text("(");
			t1 = text(t1_value);
			t2 = text(")");
			attr(span, "class", "fa-step-note svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, span, anchor);
			append(span, t0);
			append(span, t1);
			append(span, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t, hourlyStepH*/ 4194312 && t1_value !== (t1_value = /*t*/ ctx[22]('hourlyStep', { h: /*hourlyStepH*/ ctx[3] }) + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(span);
			}
		}
	};
}

// (238:20) {#each hourly12 as h}
function create_each_block_1(ctx) {
	let div6;
	let div0;
	let t0_value = formatLocalTime(/*h*/ ctx[98].ts, /*offset*/ ctx[89]) + "";
	let t0;
	let t1;
	let div1;
	let t2_value = weatherText(/*h*/ ctx[98].icon, /*lang*/ ctx[0]).emoji + "";
	let t2;
	let t3;
	let div2;
	let t4_value = /*h*/ ctx[98].total + "";
	let t4;
	let t5;
	let div3;
	let t6_value = levelLabel(/*hl*/ ctx[99].level, /*lang*/ ctx[0]) + "";
	let t6;
	let t7;
	let div5;
	let div4;
	let t8;

	return {
		c() {
			div6 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div1 = element("div");
			t2 = text(t2_value);
			t3 = space();
			div2 = element("div");
			t4 = text(t4_value);
			t5 = space();
			div3 = element("div");
			t6 = text(t6_value);
			t7 = space();
			div5 = element("div");
			div4 = element("div");
			t8 = space();
			attr(div0, "class", "fa-hour-time svelte-hps9cx");
			attr(div1, "class", "fa-hour-icon svelte-hps9cx");
			attr(div2, "class", "fa-hour-score svelte-hps9cx");
			attr(div3, "class", "fa-hour-level svelte-hps9cx");
			set_style(div3, "color", /*hl*/ ctx[99].color);
			attr(div4, "class", "fa-hour-fill svelte-hps9cx");
			set_style(div4, "width", /*h*/ ctx[98].total + "%");
			set_style(div4, "background", /*hl*/ ctx[99].color);
			attr(div5, "class", "fa-hour-bar svelte-hps9cx");
			attr(div6, "class", "fa-hour svelte-hps9cx");
			toggle_class(div6, "fa-hour--now", isCurrentStep(/*h*/ ctx[98].ts, /*nowTs*/ ctx[1], /*hourlyStepH*/ ctx[3]));
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div0);
			append(div0, t0);
			append(div6, t1);
			append(div6, div1);
			append(div1, t2);
			append(div6, t3);
			append(div6, div2);
			append(div2, t4);
			append(div6, t5);
			append(div6, div3);
			append(div3, t6);
			append(div6, t7);
			append(div6, div5);
			append(div5, div4);
			append(div6, t8);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*hourly12*/ 2097152 && t0_value !== (t0_value = formatLocalTime(/*h*/ ctx[98].ts, /*offset*/ ctx[89]) + "")) set_data(t0, t0_value);
			if (dirty[0] & /*hourly12, lang*/ 2097153 && t2_value !== (t2_value = weatherText(/*h*/ ctx[98].icon, /*lang*/ ctx[0]).emoji + "")) set_data(t2, t2_value);
			if (dirty[0] & /*hourly12*/ 2097152 && t4_value !== (t4_value = /*h*/ ctx[98].total + "")) set_data(t4, t4_value);
			if (dirty[0] & /*hourly12, lang*/ 2097153 && t6_value !== (t6_value = levelLabel(/*hl*/ ctx[99].level, /*lang*/ ctx[0]) + "")) set_data(t6, t6_value);

			if (dirty[0] & /*hourly12*/ 2097152) {
				set_style(div3, "color", /*hl*/ ctx[99].color);
			}

			if (dirty[0] & /*hourly12*/ 2097152) {
				set_style(div4, "width", /*h*/ ctx[98].total + "%");
			}

			if (dirty[0] & /*hourly12*/ 2097152) {
				set_style(div4, "background", /*hl*/ ctx[99].color);
			}

			if (dirty[0] & /*hourly12, nowTs, hourlyStepH*/ 2097162) {
				toggle_class(div6, "fa-hour--now", isCurrentStep(/*h*/ ctx[98].ts, /*nowTs*/ ctx[1], /*hourlyStepH*/ ctx[3]));
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div6);
			}
		}
	};
}

// (278:24) {#if d.predictability !== null}
function create_if_block_2(ctx) {
	let div;
	let t_1_value = /*t*/ ctx[22]('predictability', { p: /*d*/ ctx[93].predictability }) + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "fa-day-pred svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t, upcomingDays*/ 5242880 && t_1_value !== (t_1_value = /*t*/ ctx[22]('predictability', { p: /*d*/ ctx[93].predictability }) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (258:16) {#each upcomingDays as d}
function create_each_block(ctx) {
	let div6;
	let div0;
	let span0;

	let t0_value = (/*isToday*/ ctx[95]
	? /*t*/ ctx[22]('today')
	: weekdayName(/*d*/ ctx[93].timestamp, /*offset*/ ctx[89], /*lang*/ ctx[0])) + "";

	let t0;
	let t1;
	let span1;
	let t2_value = /*t*/ ctx[22]('dayLabel', { day: /*d*/ ctx[93].day }) + "";
	let t2;
	let t3;
	let span2;
	let t4_value = weatherText(/*d*/ ctx[93].icon, /*lang*/ ctx[0]).emoji + "";
	let t4;
	let t5;
	let div1;
	let t6_value = /*tempText*/ ctx[28](/*d*/ ctx[93].tempMax) + "";
	let t6;
	let t7;
	let t8_value = /*tempText*/ ctx[28](/*d*/ ctx[93].tempMin) + "";
	let t8;
	let t9;
	let div4;
	let div3;
	let div2;
	let t10;
	let span3;
	let t11_value = /*d*/ ctx[93].best.total + "";
	let t11;
	let t12;
	let span4;
	let t13_value = levelLabel(/*dl*/ ctx[94].level, /*lang*/ ctx[0]) + "";
	let t13;
	let t14;
	let div5;

	let t15_value = /*t*/ ctx[22]('dayBest', {
		time: formatLocalTime(/*d*/ ctx[93].best.ts, /*offset*/ ctx[89]),
		avg: /*d*/ ctx[93].avg
	}) + "";

	let t15;
	let t16;
	let t17;
	let if_block = /*d*/ ctx[93].predictability !== null && create_if_block_2(ctx);

	return {
		c() {
			div6 = element("div");
			div0 = element("div");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			t3 = space();
			span2 = element("span");
			t4 = text(t4_value);
			t5 = space();
			div1 = element("div");
			t6 = text(t6_value);
			t7 = text(" / ");
			t8 = text(t8_value);
			t9 = space();
			div4 = element("div");
			div3 = element("div");
			div2 = element("div");
			t10 = space();
			span3 = element("span");
			t11 = text(t11_value);
			t12 = space();
			span4 = element("span");
			t13 = text(t13_value);
			t14 = space();
			div5 = element("div");
			t15 = text(t15_value);
			t16 = space();
			if (if_block) if_block.c();
			t17 = space();
			attr(span0, "class", "fa-day-weekday svelte-hps9cx");
			attr(span1, "class", "fa-day-date svelte-hps9cx");
			attr(span2, "class", "fa-day-icon svelte-hps9cx");
			attr(div0, "class", "fa-day-head svelte-hps9cx");
			attr(div1, "class", "fa-day-temps svelte-hps9cx");
			attr(div2, "class", "fa-day-fill svelte-hps9cx");
			set_style(div2, "width", /*d*/ ctx[93].best.total + "%");
			set_style(div2, "background", /*dl*/ ctx[94].color);
			attr(div3, "class", "fa-day-bar svelte-hps9cx");
			attr(span3, "class", "fa-day-score svelte-hps9cx");
			attr(span4, "class", "fa-day-level svelte-hps9cx");
			set_style(span4, "color", /*dl*/ ctx[94].color);
			attr(div4, "class", "fa-day-score-row svelte-hps9cx");
			attr(div5, "class", "fa-day-best svelte-hps9cx");
			attr(div6, "class", "fa-day svelte-hps9cx");
			toggle_class(div6, "fa-day--today", /*isToday*/ ctx[95]);
		},
		m(target, anchor) {
			insert(target, div6, anchor);
			append(div6, div0);
			append(div0, span0);
			append(span0, t0);
			append(div0, t1);
			append(div0, span1);
			append(span1, t2);
			append(div0, t3);
			append(div0, span2);
			append(span2, t4);
			append(div6, t5);
			append(div6, div1);
			append(div1, t6);
			append(div1, t7);
			append(div1, t8);
			append(div6, t9);
			append(div6, div4);
			append(div4, div3);
			append(div3, div2);
			append(div4, t10);
			append(div4, span3);
			append(span3, t11);
			append(div4, t12);
			append(div4, span4);
			append(span4, t13);
			append(div6, t14);
			append(div6, div5);
			append(div5, t15);
			append(div6, t16);
			if (if_block) if_block.m(div6, null);
			append(div6, t17);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*upcomingDays, todayKey, t, lang*/ 5242885 && t0_value !== (t0_value = (/*isToday*/ ctx[95]
			? /*t*/ ctx[22]('today')
			: weekdayName(/*d*/ ctx[93].timestamp, /*offset*/ ctx[89], /*lang*/ ctx[0])) + "")) set_data(t0, t0_value);

			if (dirty[0] & /*t, upcomingDays*/ 5242880 && t2_value !== (t2_value = /*t*/ ctx[22]('dayLabel', { day: /*d*/ ctx[93].day }) + "")) set_data(t2, t2_value);
			if (dirty[0] & /*upcomingDays, lang*/ 1048577 && t4_value !== (t4_value = weatherText(/*d*/ ctx[93].icon, /*lang*/ ctx[0]).emoji + "")) set_data(t4, t4_value);
			if (dirty[0] & /*upcomingDays*/ 1048576 && t6_value !== (t6_value = /*tempText*/ ctx[28](/*d*/ ctx[93].tempMax) + "")) set_data(t6, t6_value);
			if (dirty[0] & /*upcomingDays*/ 1048576 && t8_value !== (t8_value = /*tempText*/ ctx[28](/*d*/ ctx[93].tempMin) + "")) set_data(t8, t8_value);

			if (dirty[0] & /*upcomingDays*/ 1048576) {
				set_style(div2, "width", /*d*/ ctx[93].best.total + "%");
			}

			if (dirty[0] & /*upcomingDays*/ 1048576) {
				set_style(div2, "background", /*dl*/ ctx[94].color);
			}

			if (dirty[0] & /*upcomingDays*/ 1048576 && t11_value !== (t11_value = /*d*/ ctx[93].best.total + "")) set_data(t11, t11_value);
			if (dirty[0] & /*upcomingDays, lang*/ 1048577 && t13_value !== (t13_value = levelLabel(/*dl*/ ctx[94].level, /*lang*/ ctx[0]) + "")) set_data(t13, t13_value);

			if (dirty[0] & /*upcomingDays*/ 1048576) {
				set_style(span4, "color", /*dl*/ ctx[94].color);
			}

			if (dirty[0] & /*t, upcomingDays*/ 5242880 && t15_value !== (t15_value = /*t*/ ctx[22]('dayBest', {
				time: formatLocalTime(/*d*/ ctx[93].best.ts, /*offset*/ ctx[89]),
				avg: /*d*/ ctx[93].avg
			}) + "")) set_data(t15, t15_value);

			if (/*d*/ ctx[93].predictability !== null) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_2(ctx);
					if_block.c();
					if_block.m(div6, t17);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}

			if (dirty[0] & /*upcomingDays, tzOffsetOf, todayKey*/ 17825796) {
				toggle_class(div6, "fa-day--today", /*isToday*/ ctx[95]);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div6);
			}

			if (if_block) if_block.d();
		}
	};
}

// (287:8) {#if waves && hasWavesData(waves) && waveIdx !== null}
function create_if_block_1(ctx) {
	let div8;
	let div0;
	let t0_value = /*t*/ ctx[22]('wavesTitle') + "";
	let t0;
	let t1;
	let div7;
	let div1;
	let span0;
	let span1;
	let t3_value = /*t*/ ctx[22]('lblWaveHeight') + "";
	let t3;
	let span2;
	let t4_value = /*wavesText*/ ctx[31](/*waves*/ ctx[10].data.waves[/*wIdx*/ ctx[92]]) + "";
	let t4;
	let t5;
	let div2;
	let span3;
	let span4;
	let t7_value = /*t*/ ctx[22]('lblPeriod') + "";
	let t7;
	let span5;
	let t8_value = /*periodText*/ ctx[32](/*waves*/ ctx[10].data.wavesPeriod[/*wIdx*/ ctx[92]]) + "";
	let t8;
	let t9;
	let div3;
	let span6;
	let span7;
	let t11_value = /*t*/ ctx[22]('lblWaveDir') + "";
	let t11;
	let span8;
	let t12_value = dir2compass(/*waves*/ ctx[10].data.wavesDir[/*wIdx*/ ctx[92]], /*lang*/ ctx[0]) + "";
	let t12;
	let t13;
	let div4;
	let span9;
	let span10;
	let t15_value = /*t*/ ctx[22]('lblSwell1') + "";
	let t15;
	let span11;
	let t16_value = /*wavesSwell1Text*/ ctx[41](/*wIdx*/ ctx[92], /*lang*/ ctx[0]) + "";
	let t16;
	let t17;
	let div5;
	let span12;
	let span13;
	let t19_value = /*t*/ ctx[22]('lblSeaTemp') + "";
	let t19;
	let span14;
	let t21;
	let div6;
	let span15;
	let span16;
	let t23_value = /*t*/ ctx[22]('lblWavePower') + "";
	let t23;
	let span17;
	let t24_value = /*wavePowerText*/ ctx[33](/*waves*/ ctx[10].data.wavesPower[/*wIdx*/ ctx[92]]) + "";
	let t24;

	return {
		c() {
			div8 = element("div");
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			div7 = element("div");
			div1 = element("div");
			span0 = element("span");
			span0.textContent = "🌊";
			span1 = element("span");
			t3 = text(t3_value);
			span2 = element("span");
			t4 = text(t4_value);
			t5 = space();
			div2 = element("div");
			span3 = element("span");
			span3.textContent = "🔄";
			span4 = element("span");
			t7 = text(t7_value);
			span5 = element("span");
			t8 = text(t8_value);
			t9 = space();
			div3 = element("div");
			span6 = element("span");
			span6.textContent = "🧭";
			span7 = element("span");
			t11 = text(t11_value);
			span8 = element("span");
			t12 = text(t12_value);
			t13 = space();
			div4 = element("div");
			span9 = element("span");
			span9.textContent = "🌊";
			span10 = element("span");
			t15 = text(t15_value);
			span11 = element("span");
			t16 = text(t16_value);
			t17 = space();
			div5 = element("div");
			span12 = element("span");
			span12.textContent = "🌡️";
			span13 = element("span");
			t19 = text(t19_value);
			span14 = element("span");
			span14.textContent = `${/*sstText*/ ctx[42]()}`;
			t21 = space();
			div6 = element("div");
			span15 = element("span");
			span15.textContent = "⚡";
			span16 = element("span");
			t23 = text(t23_value);
			span17 = element("span");
			t24 = text(t24_value);
			attr(div0, "class", "fa-section-title svelte-hps9cx");
			attr(span0, "class", "fa-item-icon svelte-hps9cx");
			attr(span1, "class", "fa-item-label svelte-hps9cx");
			attr(span2, "class", "fa-item-val svelte-hps9cx");
			attr(div1, "class", "fa-item svelte-hps9cx");
			attr(span3, "class", "fa-item-icon svelte-hps9cx");
			attr(span4, "class", "fa-item-label svelte-hps9cx");
			attr(span5, "class", "fa-item-val svelte-hps9cx");
			attr(div2, "class", "fa-item svelte-hps9cx");
			attr(span6, "class", "fa-item-icon svelte-hps9cx");
			attr(span7, "class", "fa-item-label svelte-hps9cx");
			attr(span8, "class", "fa-item-val svelte-hps9cx");
			attr(div3, "class", "fa-item svelte-hps9cx");
			attr(span9, "class", "fa-item-icon svelte-hps9cx");
			attr(span10, "class", "fa-item-label svelte-hps9cx");
			attr(span11, "class", "fa-item-val svelte-hps9cx");
			attr(div4, "class", "fa-item svelte-hps9cx");
			attr(span12, "class", "fa-item-icon svelte-hps9cx");
			attr(span13, "class", "fa-item-label svelte-hps9cx");
			attr(span14, "class", "fa-item-val svelte-hps9cx");
			attr(div5, "class", "fa-item svelte-hps9cx");
			attr(span15, "class", "fa-item-icon svelte-hps9cx");
			attr(span16, "class", "fa-item-label svelte-hps9cx");
			attr(span17, "class", "fa-item-val svelte-hps9cx");
			attr(div6, "class", "fa-item svelte-hps9cx");
			attr(div7, "class", "fa-grid svelte-hps9cx");
			attr(div8, "class", "fa-card svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div8, anchor);
			append(div8, div0);
			append(div0, t0);
			append(div8, t1);
			append(div8, div7);
			append(div7, div1);
			append(div1, span0);
			append(div1, span1);
			append(span1, t3);
			append(div1, span2);
			append(span2, t4);
			append(div7, t5);
			append(div7, div2);
			append(div2, span3);
			append(div2, span4);
			append(span4, t7);
			append(div2, span5);
			append(span5, t8);
			append(div7, t9);
			append(div7, div3);
			append(div3, span6);
			append(div3, span7);
			append(span7, t11);
			append(div3, span8);
			append(span8, t12);
			append(div7, t13);
			append(div7, div4);
			append(div4, span9);
			append(div4, span10);
			append(span10, t15);
			append(div4, span11);
			append(span11, t16);
			append(div7, t17);
			append(div7, div5);
			append(div5, span12);
			append(div5, span13);
			append(span13, t19);
			append(div5, span14);
			append(div7, t21);
			append(div7, div6);
			append(div6, span15);
			append(div6, span16);
			append(span16, t23);
			append(div6, span17);
			append(span17, t24);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t0_value !== (t0_value = /*t*/ ctx[22]('wavesTitle') + "")) set_data(t0, t0_value);
			if (dirty[0] & /*t*/ 4194304 && t3_value !== (t3_value = /*t*/ ctx[22]('lblWaveHeight') + "")) set_data(t3, t3_value);
			if (dirty[0] & /*waves, waveIdx*/ 263168 && t4_value !== (t4_value = /*wavesText*/ ctx[31](/*waves*/ ctx[10].data.waves[/*wIdx*/ ctx[92]]) + "")) set_data(t4, t4_value);
			if (dirty[0] & /*t*/ 4194304 && t7_value !== (t7_value = /*t*/ ctx[22]('lblPeriod') + "")) set_data(t7, t7_value);
			if (dirty[0] & /*waves, waveIdx*/ 263168 && t8_value !== (t8_value = /*periodText*/ ctx[32](/*waves*/ ctx[10].data.wavesPeriod[/*wIdx*/ ctx[92]]) + "")) set_data(t8, t8_value);
			if (dirty[0] & /*t*/ 4194304 && t11_value !== (t11_value = /*t*/ ctx[22]('lblWaveDir') + "")) set_data(t11, t11_value);
			if (dirty[0] & /*waves, waveIdx, lang*/ 263169 && t12_value !== (t12_value = dir2compass(/*waves*/ ctx[10].data.wavesDir[/*wIdx*/ ctx[92]], /*lang*/ ctx[0]) + "")) set_data(t12, t12_value);
			if (dirty[0] & /*t*/ 4194304 && t15_value !== (t15_value = /*t*/ ctx[22]('lblSwell1') + "")) set_data(t15, t15_value);
			if (dirty[0] & /*waveIdx, lang*/ 262145 && t16_value !== (t16_value = /*wavesSwell1Text*/ ctx[41](/*wIdx*/ ctx[92], /*lang*/ ctx[0]) + "")) set_data(t16, t16_value);
			if (dirty[0] & /*t*/ 4194304 && t19_value !== (t19_value = /*t*/ ctx[22]('lblSeaTemp') + "")) set_data(t19, t19_value);
			if (dirty[0] & /*t*/ 4194304 && t23_value !== (t23_value = /*t*/ ctx[22]('lblWavePower') + "")) set_data(t23, t23_value);
			if (dirty[0] & /*waves, waveIdx*/ 263168 && t24_value !== (t24_value = /*wavePowerText*/ ctx[33](/*waves*/ ctx[10].data.wavesPower[/*wIdx*/ ctx[92]]) + "")) set_data(t24, t24_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div8);
			}
		}
	};
}

function create_fragment(ctx) {
	let div0;
	let t0_value = /*t*/ ctx[22]('pluginName') + "";
	let t0;
	let t1;
	let section;
	let div1;
	let t2_value = /*t*/ ctx[22]('pluginName') + "";
	let t2;
	let t3;
	let t4;
	let div4;
	let label;
	let t5_value = /*t*/ ctx[22]('model') + "";
	let t5;
	let t6;
	let select;
	let option0;
	let option1;
	let option2;
	let t10;
	let button0;
	let t11_value = /*t*/ ctx[22]('locateMe') + "";
	let t11;
	let t12;
	let button1;
	let t13;
	let t14_value = /*t*/ ctx[22]('switchLang') + "";
	let t14;
	let t15;
	let div2;
	let t16_value = /*t*/ ctx[22]('clickHint') + "";
	let t16;
	let t17;
	let div3;
	let t18_value = /*t*/ ctx[22]('timeHint') + "";
	let t18;
	let t19;
	let t20;
	let t21;
	let t22;
	let div5;
	let a_1;
	let t23_value = /*t*/ ctx[22]('projectLink') + "";
	let t23;
	let mounted;
	let dispose;
	let if_block0 = /*reverseName*/ ctx[5] && /*loc*/ ctx[4] && create_if_block_12(get_if_ctx_2(ctx));
	let if_block1 = /*loading*/ ctx[6] && create_if_block_11(ctx);
	let if_block2 = /*error*/ ctx[7] && create_if_block_10(ctx);
	let if_block3 = /*air*/ ctx[9] && /*nowScore*/ ctx[13] && create_if_block(get_if_ctx_1(ctx));

	return {
		c() {
			div0 = element("div");
			t0 = text(t0_value);
			t1 = space();
			section = element("section");
			div1 = element("div");
			t2 = text(t2_value);
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			div4 = element("div");
			label = element("label");
			t5 = text(t5_value);
			t6 = space();
			select = element("select");
			option0 = element("option");
			option0.textContent = "ECMWF";
			option1 = element("option");
			option1.textContent = "GFS";
			option2 = element("option");
			option2.textContent = "ICON";
			t10 = space();
			button0 = element("button");
			t11 = text(t11_value);
			t12 = space();
			button1 = element("button");
			t13 = text("🌐 ");
			t14 = text(t14_value);
			t15 = space();
			div2 = element("div");
			t16 = text(t16_value);
			t17 = space();
			div3 = element("div");
			t18 = text(t18_value);
			t19 = space();
			if (if_block1) if_block1.c();
			t20 = space();
			if (if_block2) if_block2.c();
			t21 = space();
			if (if_block3) if_block3.c();
			t22 = space();
			div5 = element("div");
			a_1 = element("a");
			t23 = text(t23_value);
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			option0.__value = "ecmwf";
			set_input_value(option0, option0.__value);
			option1.__value = "gfs";
			set_input_value(option1, option1.__value);
			option2.__value = "icon";
			set_input_value(option2, option2.__value);
			attr(select, "class", "svelte-hps9cx");
			if (/*selectedModel*/ ctx[8] === void 0) add_render_callback(() => /*select_change_handler*/ ctx[50].call(select));
			attr(label, "class", "fa-model svelte-hps9cx");
			attr(button0, "class", "button button--variant-orange fa-locate svelte-hps9cx");
			attr(button1, "class", "fa-lang svelte-hps9cx");
			attr(button1, "title", "Switch language / 切换语言");
			attr(div2, "class", "fa-hint svelte-hps9cx");
			attr(div3, "class", "fa-hint svelte-hps9cx");
			attr(div4, "class", "fa-toolbar svelte-hps9cx");
			attr(a_1, "class", "fa-project-link svelte-hps9cx");
			attr(a_1, "href", "https://github.com/HarryChen-10086/windy-plugin-fishing-assistant");
			attr(a_1, "target", "_blank");
			attr(a_1, "rel", "noreferrer");
			attr(div5, "class", "fa-project svelte-hps9cx");
			attr(section, "class", "plugin__content fa-root svelte-hps9cx");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			append(div0, t0);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(div1, t2);
			append(div1, t3);
			if (if_block0) if_block0.m(div1, null);
			append(section, t4);
			append(section, div4);
			append(div4, label);
			append(label, t5);
			append(label, t6);
			append(label, select);
			append(select, option0);
			append(select, option1);
			append(select, option2);
			select_option(select, /*selectedModel*/ ctx[8], true);
			append(div4, t10);
			append(div4, button0);
			append(button0, t11);
			append(div4, t12);
			append(div4, button1);
			append(button1, t13);
			append(button1, t14);
			append(div4, t15);
			append(div4, div2);
			append(div2, t16);
			append(div4, t17);
			append(div4, div3);
			append(div3, t18);
			append(section, t19);
			if (if_block1) if_block1.m(section, null);
			append(section, t20);
			if (if_block2) if_block2.m(section, null);
			append(section, t21);
			if (if_block3) if_block3.m(section, null);
			append(section, t22);
			append(section, div5);
			append(div5, a_1);
			append(a_1, t23);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[49]),
					listen(select, "change", /*select_change_handler*/ ctx[50]),
					listen(select, "change", /*change_handler*/ ctx[51]),
					listen(button0, "click", /*locateMe*/ ctx[26]),
					listen(button1, "click", /*toggleLang*/ ctx[23])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (dirty[0] & /*t*/ 4194304 && t0_value !== (t0_value = /*t*/ ctx[22]('pluginName') + "")) set_data(t0, t0_value);
			if (dirty[0] & /*t*/ 4194304 && t2_value !== (t2_value = /*t*/ ctx[22]('pluginName') + "")) set_data(t2, t2_value);

			if (/*reverseName*/ ctx[5] && /*loc*/ ctx[4]) {
				if (if_block0) {
					if_block0.p(get_if_ctx_2(ctx), dirty);
				} else {
					if_block0 = create_if_block_12(get_if_ctx_2(ctx));
					if_block0.c();
					if_block0.m(div1, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t5_value !== (t5_value = /*t*/ ctx[22]('model') + "")) set_data(t5, t5_value);

			if (dirty[0] & /*selectedModel*/ 256) {
				select_option(select, /*selectedModel*/ ctx[8]);
			}

			if (dirty[0] & /*t*/ 4194304 && t11_value !== (t11_value = /*t*/ ctx[22]('locateMe') + "")) set_data(t11, t11_value);
			if (dirty[0] & /*t*/ 4194304 && t14_value !== (t14_value = /*t*/ ctx[22]('switchLang') + "")) set_data(t14, t14_value);
			if (dirty[0] & /*t*/ 4194304 && t16_value !== (t16_value = /*t*/ ctx[22]('clickHint') + "")) set_data(t16, t16_value);
			if (dirty[0] & /*t*/ 4194304 && t18_value !== (t18_value = /*t*/ ctx[22]('timeHint') + "")) set_data(t18, t18_value);

			if (/*loading*/ ctx[6]) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_11(ctx);
					if_block1.c();
					if_block1.m(section, t20);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (/*error*/ ctx[7]) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_10(ctx);
					if_block2.c();
					if_block2.m(section, t21);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (/*air*/ ctx[9] && /*nowScore*/ ctx[13]) {
				if (if_block3) {
					if_block3.p(get_if_ctx_1(ctx), dirty);
				} else {
					if_block3 = create_if_block(get_if_ctx_1(ctx));
					if_block3.c();
					if_block3.m(section, t22);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}

			if (dirty[0] & /*t*/ 4194304 && t23_value !== (t23_value = /*t*/ ctx[22]('projectLink') + "")) set_data(t23, t23_value);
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
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

const LANG_KEY = 'windy-fishing-assistant-lang';

function instance($$self, $$props, $$invalidate) {
	let t;
	let hourlyStepH;
	let hourly12;
	let todayKey;
	let upcomingDays;
	const { name } = config;
	const HOUR = 3600 * 1000;
	const MINUTE = 60 * 1000;

	const INCLUDE = {
		header: true,
		celestial: true,
		meteogram: true,
		summary: true
	};

	const WAVES_INCLUDE = {
		header: true,
		celestial: true,
		summary: true
	};

	const HOURLY_INCLUDE = { header: true, celestial: true };
	let lang = 'en';

	const loadSavedLang = () => {
		try {
			const v = localStorage.getItem(LANG_KEY);
			return v === 'en' || v === 'zh' ? v : null;
		} catch {
			return null;
		}
	};

	const saveLang = l => {
		try {
			localStorage.setItem(LANG_KEY, l);
		} catch {
			
		}
	};

	const toggleLang = () => {
		$$invalidate(0, lang = lang === 'en' ? 'zh' : 'en');
		setLang(lang);
		saveLang(lang);

		if (loc) {
			applyTitle();
		}
	};

	let loc = null;
	let reverseName = '';
	let loading = false;
	let error = '';
	let selectedModel = 'ecmwf';
	let air = null;
	let waves = null;
	let alerts = [];
	let segments = [];
	let daily = [];
	let primes = [];
	let nowScore = null;
	let nowIdx = 0;
	let bestToday = null;
	let hourlySegments = [];
	let nowTs = Date.now();
	let selectedTime = Date.now();
	let isNowTime = true;
	let timeListenerId = 0;
	let tickTimerId = null;
	let metricListenerId = 0;
	let airStepHours = 3;
	let waveIdx = null;
	let waveStepHours = 3;
	let hourlyData = null;
	let currentSevere = [];
	let marker = null;
	let scListenerId = 0;
	let requestSeq = 0;
	let reverseSeq = 0;

	const wavesModelOf = model => {
		if (model === 'gfs') {
			return 'gfsWaves';
		}

		if (model === 'icon') {
			return 'iconEuWaves';
		}

		return 'ecmwfWaves';
	};

	const hideMarker = () => {
		if (marker) {
			marker.remove();
			marker = null;
		}
	};

	const showMarker = (lat, lon) => {
		hideMarker();

		const icon = new L.DivIcon({
				className: 'icon-dot fa-marker',
				html: '<div class="pulsating-icon repeat"></div>',
				iconSize: [10, 10],
				iconAnchor: [5, 5]
			});

		marker = L.marker([lat, lon], { draggable: true, icon }).addTo(map);

		marker.on('dragend', ev => {
			const { lat: la, lng } = ev.target.getLatLng();
			setLocation({ lat: la, lon: lng });
		});
	};

	const applyTitle = () => {
		const place = reverseName ? ` · ${reverseName}` : '';
		setTitle(`🎣 ${translate('pluginName', undefined, lang)}${place}`);
	};

	const setLocation = (latLon, syncUrl = true) => {
		const next = toLatLonParams(latLon.lat, latLon.lon);
		const changed = !loc || !isSameSpot(loc, next);
		$$invalidate(4, loc = next);

		if (!changed && air) {
			showMarker(latLon.lat, latLon.lon);
			return;
		}

		if (changed && syncUrl) {
			setUrl(name, next);
		}

		$$invalidate(5, reverseName = '');
		hideMarker();
		showMarker(latLon.lat, latLon.lon);
		const myRevSeq = ++reverseSeq;

		reverse.get(loc).then(({ name: n }) => {
			if (myRevSeq !== reverseSeq) {
				return;
			}

			$$invalidate(5, reverseName = n);
			applyTitle();
		}).catch(() => {
			if (myRevSeq !== reverseSeq) {
				return;
			}

			$$invalidate(5, reverseName = '');
			applyTitle();
		});

		loadData(latLon.lat, latLon.lon);
	};

	const hourlyStepOf = segs => {
		if (segs.length < 2) {
			return 0;
		}

		const diffs = segs.slice(1).map((s, i) => s.ts - segs[i].ts);
		const sorted = [...diffs].sort((a, b) => a - b);
		return Math.round(sorted[Math.floor(sorted.length / 2)] / HOUR);
	};

	const tzOffsetOf = () => air?.celestial?.TZoffset ?? air?.header.utcOffset ?? 0;

	const waveIndexOf = ts => {
		if (!waves?.data?.ts) {
			return null;
		}

		const maxGap = Math.max(waveStepHours, 1) * 1.5 * HOUR;
		return closestIndexWithin(waves.data.ts, ts, maxGap);
	};

	const applySelectedTime = () => {
		if (!air || segments.length === 0) {
			return;
		}

		$$invalidate(13, nowScore = closestSegment(segments, selectedTime));
		$$invalidate(16, isNowTime = !!nowScore && closestSegment(segments, nowTs)?.ts === nowScore.ts);
		const nowSegIdx = nowScore ? segments.indexOf(nowScore) : -1;

		$$invalidate(14, nowIdx = nowScore
		? Math.max(0, air.data.ts.indexOf(nowScore.ts))
		: 0);

		$$invalidate(19, currentSevere = nowSegIdx >= 0
		? segments[nowSegIdx].severeKinds.map(kind => ({
				kind,
				end: severeEndTs(segments, kind, nowSegIdx)
			}))
		: []);

		const offset = tzOffsetOf();
		const selectedDay = localDayKey(selectedTime, offset);
		const stepMs = Math.max(airStepHours, 1) * HOUR;
		let daySegs = segments.filter(seg => localDayKey(seg.ts, offset) === selectedDay);

		if (selectedDay === localDayKey(nowTs, offset)) {
			daySegs = daySegs.filter(seg => seg.ts + stepMs > nowTs);
		}

		$$invalidate(15, bestToday = daySegs.length
		? daySegs.reduce((a, b) => b.total > a.total ? b : a, daySegs[0])
		: null);

		$$invalidate(18, waveIdx = nowScore ? waveIndexOf(nowScore.ts) : null);
	};

	const resetData = () => {
		$$invalidate(9, air = null);
		$$invalidate(10, waves = null);
		$$invalidate(11, alerts = []);
		segments = [];
		$$invalidate(47, daily = []);
		$$invalidate(12, primes = []);
		$$invalidate(13, nowScore = null);
		$$invalidate(14, nowIdx = 0);
		$$invalidate(15, bestToday = null);
		$$invalidate(48, hourlySegments = []);
		$$invalidate(19, currentSevere = []);
		$$invalidate(18, waveIdx = null);
		hourlyData = null;
	};

	const recompute = () => {
		if (!air) {
			return;
		}

		$$invalidate(17, airStepHours = stepHoursOf(air.data.ts));

		waveStepHours = (waves?.data?.ts)
		? stepHoursOf(waves.data.ts)
		: airStepHours;

		segments = computeSegments(air.data, air.celestial, waves?.data ?? null);
		$$invalidate(12, primes = primeWindows(air.celestial));
		$$invalidate(47, daily = computeDaily(air.data, segments, air.summary, air.celestial));

		if (hourlyData) {
			$$invalidate(48, hourlySegments = computeSegments(hourlyData.data, hourlyData.celestial, waves?.data ?? null));
		}

		applySelectedTime();
	};

	const loadData = async (lat, lon) => {
		const mySeq = ++requestSeq;
		$$invalidate(6, loading = true);
		$$invalidate(7, error = '');
		resetData();
		const stale = () => mySeq !== requestSeq;

		const airTask = getPointForecastData(
			selectedModel,
			{
				lat,
				lon,
				days: 5,
				step: 3,
				source: 'detail'
			},
			INCLUDE
		).then(res => {
			if (stale()) {
				return;
			}

			const payload = res.data;

			if (!payload || !payload.data) {
				throw new Error(translate('errNoForecast', undefined, lang));
			}

			$$invalidate(9, air = payload);
			recompute();
		}).catch(reason => {
			if (stale()) {
				return;
			}

			console.error('Fishing assistant error:', reason);
			resetData();
			$$invalidate(7, error = translate('errFetchFailed', undefined, lang));
		}).finally(() => {
			if (!stale()) {
				$$invalidate(6, loading = false);
			}
		});

		const wavesTask = getPointForecastData(
			wavesModelOf(selectedModel),
			{
				lat,
				lon,
				days: 3,
				step: 3,
				source: 'detail'
			},
			WAVES_INCLUDE
		).then(res => {
			if (stale()) {
				return;
			}

			const payload = res.data;

			if (payload?.data) {
				$$invalidate(10, waves = payload);

				if (air) {
					recompute();
				}
			}
		}).catch(() => {
			
		});

		const alertsTask = getCapAlertsSummary({ lat, lon }, 'detail').then(res => {
			if (stale()) {
				return;
			}

			$$invalidate(11, alerts = res.data ?? []);
		}).catch(() => {
			
		});

		const hourlyTask = getPointForecastData(
			selectedModel,
			{
				lat,
				lon,
				days: 2,
				step: 1,
				source: 'detail'
			},
			HOURLY_INCLUDE
		).then(res => {
			if (stale()) {
				return;
			}

			const payload = res.data;

			if (!payload?.data) {
				return;
			}

			hourlyData = {
				data: payload.data,
				celestial: payload.celestial
			};

			if (air) {
				recompute();
			}
		}).catch(() => {
			
		});

		await Promise.all([airTask, wavesTask, alertsTask, hourlyTask]);
	};

	const refresh = () => {
		if (loc) {
			loadData(loc.lat, loc.lon);
		}
	};

	const refreshView = () => {
		if (air) {
			$$invalidate(9, air = { ...air });
		}

		if (waves) {
			$$invalidate(10, waves = { ...waves });
		}

		$$invalidate(1, nowTs = Date.now());
	};

	const locateMe = () => {
		getGPSlocation().then(geo => {
			const zoom = Math.max(8, map.getZoom());
			map.setView([geo.lat, geo.lon], zoom, { animate: true });
			setLocation({ lat: geo.lat, lon: geo.lon });
		}).catch(e => {
			console.error(e);
			$$invalidate(7, error = translate('errGps', undefined, lang));
		});
	};

	const setOverlay = ovl => {
		void Promise.resolve(store.set('overlay', ovl)).catch(() => {
			
		});
	};

	const tempText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.temp.convertValue(x);

	const windText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.wind.convertValue(x);

	const pressureText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.pressure.convertValue(x);

	const wavesText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.waves.convertValue(x);

	const periodText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.period.convertValue(x);

	const wavePowerText = x => x === null || x === undefined || Number.isNaN(x)
	? '--'
	: metrics.wavePower.convertValue(x);

	const pressureTrend = (idx, langSel) => {
		if (!air) {
			return '--';
		}

		const p = air.data.pressure[idx];
		const pp = idx > 0 ? air.data.pressure[idx - 1] : null;

		if (p === null || p === undefined || Number.isNaN(p)) {
			return '--';
		}

		if (pp === null || pp === undefined || Number.isNaN(pp)) {
			return '--';
		}

		const delta = p - pp;

		if (Math.abs(delta) < 30) {
			return translate('stable', undefined, langSel);
		}

		const magnitude = metrics.pressure.convertValue(Math.abs(delta));
		return delta > 0 ? `↑ +${magnitude}` : `↓ ${magnitude}`;
	};

	const humidityText = idx => {
		if (!air?.meteogram) {
			return '--';
		}

		const rh = relativeHumidity(air.data.temperature[idx], air.meteogram.dewPoint[idx]);
		return rh === null ? '--' : `${Math.round(rh)}%`;
	};

	const cloudText = idx => {
		if (!air?.meteogram) {
			return '--';
		}

		const c = air.meteogram['cloud-surface']?.[idx];

		return c === null || c === undefined || Number.isNaN(c)
		? '--'
		: `${Math.round(c)}%`;
	};

	const rainText = idx => {
		if (!air) {
			return '--';
		}

		const p = air.data.precipAmount[idx];

		if (p === null || p === undefined || Number.isNaN(p)) {
			return '--';
		}

		return metrics.rain.convertValue(p);
	};

	const elevationText = () => {
		if (!air) {
			return '--';
		}

		const elev = air.header.elevation;

		if (elev === null || elev === undefined || Number.isNaN(elev)) {
			return '--';
		}

		return metrics.elevation.convertValue(elev);
	};

	const primeScoreText = (p, langSel) => {
		if (!segments.length) {
			return '';
		}

		let inWin = segments.filter(s => s.ts >= p.start && s.ts <= p.end);

		if (!inWin.length) {
			const nearest = closestSegment(segments, (p.start + p.end) / 2);

			if (!nearest) {
				return '';
			}

			inWin = [nearest];
		}

		const best = inWin.reduce((a, b) => b.total > a.total ? b : a, inWin[0]);

		return translate(
			'primeEst',
			{
				score: best.total,
				level: levelLabel(scoreLevel(best.total).level, langSel)
			},
			langSel
		);
	};

	const hasWavesData = w => !!w.data && Array.isArray(w.data.waves) && w.data.waves.some(v => v !== null && !Number.isNaN(v));

	const wavesSwell1Text = (idx, langSel) => {
		if (!waves) {
			return '--';
		}

		const h = waves.data.swell1?.[idx];

		if (h === null || h === undefined || Number.isNaN(h)) {
			return '--';
		}

		const per = waves.data.swell1Period?.[idx];
		const dir = waves.data.swell1Dir?.[idx];

		const perText = per != null && !Number.isNaN(per)
		? ` / ${periodText(per)}`
		: '';

		const dirText = dir != null && !Number.isNaN(dir)
		? ` ${dir2compass(dir, langSel)}`
		: '';

		return `${wavesText(h)}${perText}${dirText}`;
	};

	const sstText = () => {
		if (air?.header.sst !== undefined && air.header.sst !== null && !Number.isNaN(air.header.sst)) {
			return tempText(air.header.sst);
		}

		return '--';
	};

	const updateText = () => {
		if (!air?.header.update) {
			return '--';
		}

		const d = new Date(air.header.update);
		return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`;
	};

	const alertSeverityClass = sev => sev === 'S' || sev === 'E' || sev === 'Severe' || sev === 'Extreme';

	const alertTimeText = a => {
		if (!air) {
			return '';
		}

		const offset = tzOffsetOf();
		return `${formatLocalDateTime(a.start, offset)} – ${formatLocalDateTime(a.end, offset)}`;
	};

	const onopen = params => {
		const target = parseLatLonParams(params);

		if (target) {
			const zoom = Math.max(8, map.getZoom());
			map.setView([target.lat, target.lon], zoom, { animate: true });
			setLocation(target, false);
		} else {
			const c = map.getCenter();
			setLocation({ lat: c.lat, lon: c.lng }, false);
		}
	};

	onMount(() => {
		$$invalidate(0, lang = loadSavedLang() ?? detectLang());
		setLang(lang);

		scListenerId = singleclick.on(name, ev => {
			setLocation(ev);
		});

		try {
			const ts = store.get('timestamp');

			if (typeof ts === 'number' && !Number.isNaN(ts)) {
				selectedTime = ts;
			}
		} catch {
			
		}

		timeListenerId = store.on('timestamp', ts => {
			selectedTime = ts;
			applySelectedTime();
		});

		tickTimerId = setInterval(
			() => {
				$$invalidate(1, nowTs = Date.now());

				if (air) {
					applySelectedTime();
				}
			},
			MINUTE
		);

		metricListenerId = bcast.on('metricChanged', () => {
			refreshView();
		});
	});

	onDestroy(() => {
		singleclick.off(scListenerId);
		store.off(timeListenerId);
		bcast.off(metricListenerId);

		if (tickTimerId !== null) {
			clearInterval(tickTimerId);
			tickTimerId = null;
		}

		hideMarker();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');

	function select_change_handler() {
		selectedModel = select_value(this);
		$$invalidate(8, selectedModel);
	}

	const change_handler = () => refresh();
	const click_handler_1 = () => setOverlay('wind');
	const click_handler_2 = () => setOverlay('gust');
	const click_handler_3 = () => setOverlay('rain');
	const click_handler_4 = () => setOverlay('temp');
	const click_handler_5 = () => setOverlay('waves');
	const click_handler_6 = () => setOverlay('sst');

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*lang*/ 1) {
			$$invalidate(22, t = (key, vars) => translate(key, vars, lang));
		}

		if ($$self.$$.dirty[1] & /*hourlySegments*/ 131072) {
			$$invalidate(3, hourlyStepH = hourlySegments.length >= 2
			? hourlyStepOf(hourlySegments)
			: 1);
		}

		if ($$self.$$.dirty[0] & /*nowTs, hourlyStepH*/ 10 | $$self.$$.dirty[1] & /*hourlySegments*/ 131072) {
			$$invalidate(21, hourly12 = pickHourlyWindow(hourlySegments, nowTs, hourlyStepH, 12));
		}

		if ($$self.$$.dirty[0] & /*nowTs*/ 2) {
			$$invalidate(2, todayKey = localDayKey(nowTs, tzOffsetOf()));
		}

		if ($$self.$$.dirty[0] & /*todayKey*/ 4 | $$self.$$.dirty[1] & /*daily*/ 65536) {
			$$invalidate(20, upcomingDays = daily.filter(d => localDayKey(d.timestamp, tzOffsetOf()) >= todayKey).slice(0, 5));
		}
	};

	return [
		lang,
		nowTs,
		todayKey,
		hourlyStepH,
		loc,
		reverseName,
		loading,
		error,
		selectedModel,
		air,
		waves,
		alerts,
		primes,
		nowScore,
		nowIdx,
		bestToday,
		isNowTime,
		airStepHours,
		waveIdx,
		currentSevere,
		upcomingDays,
		hourly12,
		t,
		toggleLang,
		tzOffsetOf,
		refresh,
		locateMe,
		setOverlay,
		tempText,
		windText,
		pressureText,
		wavesText,
		periodText,
		wavePowerText,
		pressureTrend,
		humidityText,
		cloudText,
		rainText,
		elevationText,
		primeScoreText,
		hasWavesData,
		wavesSwell1Text,
		sstText,
		updateText,
		alertSeverityClass,
		alertTimeText,
		onopen,
		daily,
		hourlySegments,
		click_handler,
		select_change_handler,
		change_handler,
		click_handler_1,
		click_handler_2,
		click_handler_3,
		click_handler_4,
		click_handler_5,
		click_handler_6
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 46 }, add_css, [-1, -1, -1, -1]);
	}

	get onopen() {
		return this.$$.ctx[46];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
