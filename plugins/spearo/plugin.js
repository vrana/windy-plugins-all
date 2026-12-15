const __pluginConfig =  {
  "name": "windy-plugin-spearo",
  "version": "0.1.6",
  "icon": "🤿",
  "title": "spearo — water visibility & no-take zones",
  "description": "Water visibility forecast for spearfishing and freediving, wave/wind safety verdict and no-take zone polygons. Data by spearo.app.",
  "author": "spearo.app",
  "repository": "https://github.com/drdrdrdr69/spearo-windy-plugin",
  "homepage": "https://spearo.app",
  "desktopUI": "rhpane",
  "mobileUI": "fullscreen",
  "addToContextmenu": true,
  "listenToSingleclick": true,
  "routerPath": "/spearo/:lat?/:lon?",
  "private": false,
  "built": 1790092704119,
  "builtReadable": "2026-09-22T15:58:24.119Z",
  "screenshot": "screenshot.jpg"
};

// transformCode: import bcast from '@windy/broadcast';
const bcast = W.broadcast;

// transformCode: import store from '@windy/store';
const store = W.store;

// transformCode: import { map } from '@windy/map';
const { map } = W.map;

// transformCode: import { singleclick } from '@windy/singleclick';
const { singleclick } = W.singleclick;

// transformCode: import { setUrl } from '@windy/location';
const { setUrl } = W.location;

// transformCode: import { getMyLatestPos } from '@windy/geolocation';
const { getMyLatestPos } = W.geolocation;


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
    name: 'windy-plugin-spearo',
    title: 'spearo — water visibility & no-take zones'};

const DEFAULT_LOCALE = 'en';
const SITE_ORIGIN = 'https://spearo.app';
/** Хосты, которым можно доверять ссылку «прогноз на spearo» (nearest.url). */ const SPEARO_HOSTS = [
    'spearo.app',
    'www.spearo.app'
];
const UTM = {
    utm_source: 'windy',
    utm_medium: 'plugin',
    utm_campaign: 'windy-plugin'
};
// ── Ссылки на магазины приложений ────────────────────────────────────────────
// Семантика атрибуции повторяет сайт, чтобы установка из плагина попала в те же
// отчёты, что и установки с сайта:
//   Play  — `referrer=utm_source=<src>&utm_medium=web&utm_campaign=store_badge`
//           (значение кодируется ЦЕЛИКОМ, внутренние "=" и "&" переживают вложение);
//   Apple — `?ct=<src>` (кампания без provider token всё равно именует ссылку;
//           `mt` не шлём — Apple отвечает на него редиректом).
// Источник для ручной кампании на сайте — префикс `utm-` + слаг: Windy → `utm-windy`.
/** Идентификатор Android-приложения (applicationId). */ const PLAY_PACKAGE = 'app.spearo';
/** Публичный листинг Play (без меток — метки навешивает playStoreUrl). */ const PLAY_LISTING_URL = `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`;
/** Публичный листинг App Store. */ const APP_STORE_LISTING_URL = 'https://apps.apple.com/app/id6787949200';
/** Токен источника для установок из плагина Windy. */ const STORE_SOURCE = 'utm-windy';
/** Кампания бейджа — та же, что у бейджей сайта. */ const STORE_CAMPAIGN = 'store_badge';
/** Канал: плагин — веб-поверхность. */ const STORE_MEDIUM = 'web';
/** Сырой referrer для Play (`k=v&k=v`, кодируется вызывающим целиком). */ function playReferrerValue(source = STORE_SOURCE) {
    return `utm_source=${source}&utm_medium=${STORE_MEDIUM}&utm_campaign=${STORE_CAMPAIGN}`;
}
/** Ссылка на Play с referrer-атрибуцией. Только https, иначе null. */ function playStoreUrl(source = STORE_SOURCE) {
    const separator = PLAY_LISTING_URL.includes('?') ? '&' : '?';
    return sanitizeUrl(`${PLAY_LISTING_URL}${separator}referrer=${encodeURIComponent(playReferrerValue(source))}`);
}
/** Ссылка на App Store с кампанией `ct`. Только https, иначе null. */ function appStoreUrl(source = STORE_SOURCE) {
    try {
        const url = new URL(APP_STORE_LISTING_URL);
        url.searchParams.set('ct', source);
        return sanitizeUrl(url.toString());
    } catch  {
        return null;
    }
}
/**
 * Локаль пользователя.
 *
 * Приоритет: язык, выбранный в самом Windy (`store.get('usedLang')` — его передаёт
 * plugin.svelte), затем navigator.language / navigator.languages, затем en.
 * Язык интерфейса Windy — осознанный выбор пользователя, он важнее настроек браузера.
 */ function detectLocale(windyLang) {
    const fromWindy = aliasLocale(windyLang);
    if (fromWindy) {
        return fromWindy;
    }
    if (typeof navigator === 'undefined') return DEFAULT_LOCALE;
    const candidates = [
        navigator.language,
        ...navigator.languages ?? []
    ];
    for (const candidate of candidates){
        const locale = aliasLocale(candidate);
        if (locale) {
            return locale;
        }
    }
    return DEFAULT_LOCALE;
}
/**
 * Как toLocale, но НЕ сваливает незнакомый язык в en: 'de-DE' → null.
 * Нужен, чтобы перебирать список кандидатов и брать первый поддерживаемый.
 */ function aliasLocale(tag) {
    if (!tag) return null;
    const s = tag.toLowerCase().trim();
    if (s.startsWith('pt')) return 'pt';
    if (s.startsWith('en')) return 'en';
    if (s.startsWith('ru')) return 'ru';
    if (s.startsWith('es')) return 'es';
    if (s.startsWith('it')) return 'it';
    if (s.startsWith('el') || s.startsWith('gr')) return 'el';
    if (s.startsWith('fr')) return 'fr';
    if (s.startsWith('tr')) return 'tr';
    if (s.startsWith('hr')) return 'hr';
    return null;
}
/**
 * Проверка URL, пришедшего ИЗ ДАННЫХ (nearest.url, actUrl, attribution.url).
 *
 * Пропускаем только абсолютные https: (и http:, если явно разрешено) — всё остальное
 * (`javascript:`, `data:`, `blob:`, `vbscript:`, относительные пути) отбрасываем в null,
 * чтобы скомпрометированный/ошибочный ответ API не превратился в XSS-ссылку в панели.
 */ function sanitizeUrl(raw, options = {}) {
    if (typeof raw !== 'string' || raw.trim() === '') {
        return null;
    }
    let url;
    try {
        url = new URL(raw.trim());
    } catch  {
        return null; // относительный или битый URL — не доверяем
    }
    const protocolOk = url.protocol === 'https:' || options.allowHttp === true && url.protocol === 'http:';
    if (!protocolOk) {
        return null;
    }
    if (options.hosts && !options.hosts.some((host)=>host.toLowerCase() === url.hostname.toLowerCase())) {
        return null;
    }
    return url.toString();
}
/** Дописать utm-метки к любому исходящему URL (существующие utm не перетираем). */ function withUtm(rawUrl) {
    try {
        const url = new URL(rawUrl, SITE_ORIGIN);
        for (const [key, value] of Object.entries(UTM)){
            if (!url.searchParams.has(key)) {
                url.searchParams.set(key, value);
            }
        }
        return url.toString();
    } catch  {
        return rawUrl;
    }
}
/**
 * Та же ссылка, но с ЯВНОЙ кампанией: у отдельных мест в панели своя метка, иначе
 * они сольются в одну строку отчёта. Кампания перезаписывается (в nearest.url она
 * уже стоит), source/medium остаются плагинными.
 */ function withCampaign(rawUrl, campaign) {
    try {
        const url = new URL(rawUrl, SITE_ORIGIN);
        url.searchParams.set('utm_source', UTM.utm_source);
        url.searchParams.set('utm_medium', UTM.utm_medium);
        url.searchParams.set('utm_campaign', campaign);
        return url.toString();
    } catch  {
        return rawUrl;
    }
}
/** Кампания тизера «ещё дни на spearo». */ const DAYS_TEASER_CAMPAIGN = 'windy-plugin-days';
/**
 * Ссылка на прогноз spearo: https://spearo.app/{locale}/{city}?utm_…
 * Без известного города — на локализованную главную (там сработает гео-редирект).
 */ function spearoForecastUrl(citySlug, locale = detectLocale()) {
    const path = citySlug ? `/${locale}/${encodeURIComponent(citySlug)}` : `/${locale}`;
    return withUtm(`${SITE_ORIGIN}${path}`);
}

/**
 * Сколько дней показываем в плагине. Решение владельца: панель — это три дня и
 * повод открыть spearo, где лежит полная неделя (контракт допускает days ≤ 7).
 */ const DAYS_REQUESTED = 3;
/** Полный горизонт сайта — столько дней ждёт пользователя на spearo.app. */ const FULL_HORIZON_DAYS = 7;
/** Потолок горизонта по контракту. */ const MAX_DAYS = 7;
function clampDayOffset(offset) {
    if (!Number.isFinite(offset)) return 0;
    return Math.min(Math.max(Math.trunc(offset), 0), MAX_DAYS - 1);
}
/** Время жизни кеша ответов conditions. */ const CONDITIONS_TTL_MS = 15 * 60 * 1000;
// ── Конфигурация ──────────────────────────────────────────────────────────────
/**
 * ПРОД: база — компайл-тайм константа. Подменить её из URL страницы нельзя,
 * иначе любой, кто пришлёт ссылку на Windy с `?spearoBase=…`, увёл бы запросы
 * плагина (и координаты пользователя) на чужой сервер.
 */ const DEFAULT_BASE_URL = 'https://spearo.app';
const DEFAULT_TIMEOUT_MS = 8000;
/** Кап сервера на число полигонов в ответе. */ const ZONES_FEATURE_CAP = 400;
const KTS_PER_MS = 1.94384;
/** Прочитать query-параметр страницы Windy (плагин живёт внутри windy.com). */ function queryParam(name) {
    try {
        const search = typeof window === 'undefined' ? '' : window.location.search || '';
        const hash = typeof window === 'undefined' ? '' : window.location.hash || '';
        const fromSearch = new URLSearchParams(search).get(name);
        if (fromSearch !== null) {
            return fromSearch;
        }
        const qIndex = hash.indexOf('?');
        if (qIndex >= 0) {
            return new URLSearchParams(hash.slice(qIndex + 1)).get(name);
        }
    } catch  {
    /* нестандартное окружение — молча игнорируем */ }
    return null;
}
/**
 * Базовый URL API.
 *
 * В прод-сборке — всегда константа `https://spearo.app`.
 * `?spearoBase=…` и setBaseUrl() работают ТОЛЬКО в dev-сборке (`npm start`).
 */ function getBaseUrl() {
    {
        return DEFAULT_BASE_URL;
    }
}
/** Режим мока: `?mock=1` в URL или принудительно через setMockMode(). */ function isMockMode() {
    const raw = queryParam('mock');
    return raw === '1' || raw === 'true';
}
// ── HTTP ──────────────────────────────────────────────────────────────────────
/**
 * Таймаут запроса — ОТДЕЛЬНЫЙ класс ошибки.
 * Отмена пользователем (закрыли панель, ушли с точки) — это не ошибка и не
 * состояние UI; таймаут — это «данные недоступны». Различать обязательно
 * (docs/INVARIANTS.md → «Клиентский кэш плагина»).
 */ class TimeoutError extends Error {
    constructor(message = 'request timed out'){
        super(message);
        this.name = 'TimeoutError';
    }
}
/** Пользовательская отмена (AbortError), не таймаут. */ function isAbortError(e) {
    return e?.name === 'AbortError';
}
function isTimeoutError(e) {
    return e instanceof TimeoutError || e?.name === 'TimeoutError';
}
function parseRetryAfter(raw) {
    if (!raw) return null;
    const seconds = Number(raw);
    if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds);
    const date = Date.parse(raw);
    if (Number.isFinite(date)) {
        return Math.max(0, Math.round((date - Date.now()) / 1000));
    }
    return null;
}
/**
 * GET + разбор JSON. НЕ бросает на HTTP-ошибке: тело 4xx/5xx тоже разбирается
 * (сервер кладёт туда `{ok:false,error}`), решение принимает вызывающий.
 * Бросает только на сетевой ошибке / таймауте / abort.
 */ async function requestJson(url, options = {}) {
    const { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = options;
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(()=>{
        timedOut = true;
        controller.abort();
    }, timeoutMs);
    const onOuterAbort = ()=>controller.abort();
    if (signal) {
        if (signal.aborted) {
            controller.abort();
        } else {
            signal.addEventListener('abort', onOuterAbort);
        }
    }
    try {
        let response;
        try {
            response = await fetch(url, {
                signal: controller.signal,
                credentials: 'omit',
                headers: {
                    accept: 'application/json'
                }
            });
        } catch (e) {
            // Наш же таймаут прилетает как AbortError — переименовываем, чтобы UI
            // не спутал его с отменой по воле пользователя.
            if (timedOut && isAbortError(e)) {
                throw new TimeoutError();
            }
            throw e;
        }
        let body = null;
        try {
            body = await response.json();
        } catch (e) {
            // Чтение тела тоже можно отменить/оборвать по таймауту. Такой обрыв — НЕ
            // «пустое тело»: иначе мы закэшировали бы null как честный ok:true ответ.
            if (timedOut && isAbortError(e)) {
                throw new TimeoutError();
            }
            if (isAbortError(e) || isTimeoutError(e)) {
                throw e;
            }
            body = null; // пустое или не-JSON тело — не повод падать
        }
        const retryHeader = typeof response.headers?.get === 'function' ? response.headers.get('Retry-After') : null;
        return {
            status: response.status,
            body,
            retryAfterS: parseRetryAfter(retryHeader)
        };
    } finally{
        clearTimeout(timer);
        if (signal) {
            signal.removeEventListener('abort', onOuterAbort);
        }
    }
}
// ── Хелперы нормализации ──────────────────────────────────────────────────────
function num(...candidates) {
    for (const candidate of candidates){
        if (typeof candidate === 'number' && Number.isFinite(candidate)) {
            return candidate;
        }
        if (typeof candidate === 'string' && candidate.trim() !== '') {
            const parsed = Number(candidate);
            if (Number.isFinite(parsed)) {
                return parsed;
            }
        }
    }
    return null;
}
function str(...candidates) {
    for (const candidate of candidates){
        if (typeof candidate === 'string' && candidate.trim() !== '') {
            return candidate;
        }
    }
    return null;
}
function obj(value) {
    return value && typeof value === 'object' ? value : {};
}
function round(value, digits) {
    const factor = 10 ** digits;
    return Math.round(value * factor) / factor;
}
/** safety.verdict → наш enum. Незнакомые строки → 'unknown'. */ function toSafetyLevel(raw) {
    const value = (typeof raw === 'string' ? raw : '').toLowerCase().trim();
    if ([
        'good',
        'ok',
        'safe',
        'green',
        'go'
    ].includes(value)) return 'good';
    if ([
        'fair',
        'moderate',
        'caution',
        'yellow',
        'marginal'
    ].includes(value)) return 'fair';
    if ([
        'poor',
        'bad',
        'orange',
        'rough'
    ].includes(value)) return 'poor';
    if ([
        'unsafe',
        'danger',
        'dangerous',
        'red',
        'no-go',
        'nogo',
        'storm'
    ].includes(value)) return 'unsafe';
    return 'unknown';
}
/**
 * properties.status → enum зоны.
 * Всё непонятное — `conditional`: показать «возможно нельзя» безопаснее, чем «открыто».
 */ function toZoneStatus(raw) {
    const value = (typeof raw === 'string' ? raw : '').toLowerCase().trim();
    if ([
        'banned',
        'no-take',
        'notake',
        'prohibited',
        'closed'
    ].includes(value)) return 'banned';
    if ([
        'dormant',
        'out-of-season',
        'inactive'
    ].includes(value)) return 'dormant';
    if ([
        'open',
        'allowed',
        'permitted'
    ].includes(value)) return 'open';
    return 'conditional';
}
/** statusWhenInForce: то же приведение, но отсутствие поля — это null, а не conditional. */ function toStatusWhenInForce(raw) {
    if (typeof raw !== 'string' || raw.trim() === '') return null;
    return toZoneStatus(raw);
}
/** season: массив {from,to} | строка | массив строк → массив диапазонов. */ function normalizeSeason(raw) {
    if (typeof raw === 'string' && raw.trim() !== '') {
        return {
            season: [],
            raw: raw.trim()
        };
    }
    const items = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? [
        raw
    ] : [];
    const season = [];
    const rawParts = [];
    for (const item of items){
        if (typeof item === 'string' && item.trim() !== '') {
            rawParts.push(item.trim());
            continue;
        }
        const node = obj(item);
        const from = str(node.from, node.start);
        const to = str(node.to, node.end);
        if (from || to) {
            season.push({
                from,
                to
            });
        }
    }
    return {
        season,
        raw: rawParts.length > 0 ? rawParts.join('; ') : null
    };
}
/** properties.temporal → структура (или null, если её нет). */ function normalizeTemporal(raw) {
    const node = obj(raw);
    if (Object.keys(node).length === 0) {
        return null;
    }
    const { season, raw: seasonRawFromList } = normalizeSeason(node.season);
    return {
        state: str(node.state),
        season,
        seasonRaw: str(node.seasonRaw, node.season_raw, seasonRawFromList),
        hours: typeof node.hours === 'string' ? node.hours : Array.isArray(node.hours) ? node.hours.filter((h)=>typeof h === 'string').join('; ') || null : null,
        timeZone: str(node.timeZone, node.time_zone, node.tz),
        // inForce по контракту — ISO-строка; булевы значения прошлых черновиков игнорируем.
        inForce: str(node.inForce, node.in_force, node.inForceFrom, node.from),
        expires: str(node.expires, node.expiry, node.permit_expiry)
    };
}
/** YYYY-MM-DD + n дней (UTC-арифметика, без таймзонных сюрпризов). */ function addDaysISO(iso, days) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
    if (!match) return null;
    const base = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return new Date(base + days * 86400000).toISOString().slice(0, 10);
}
function emptyConditions(lat, lon, day, ok, error) {
    return {
        lat,
        lon,
        day,
        dateISO: null,
        locationToday: null,
        availableDates: [],
        visibilityM: null,
        visibilityLabel: null,
        waveM: null,
        wavePeriodS: null,
        windMs: null,
        windKts: null,
        windDirDeg: null,
        waterTempC: null,
        tide: null,
        tideText: null,
        safety: {
            level: 'unknown',
            text: ''
        },
        city: null,
        ctaUrl: null,
        noTake: null,
        attribution: null,
        stale: false,
        staleReason: null,
        updatedISO: null,
        source: null,
        ok,
        error,
        retryAfterS: null
    };
}
/** tide:{rangeM,kind,events} → структура + компактная строка. */ function normalizeTide(raw) {
    if (typeof raw === 'string' && raw.trim() !== '') {
        return {
            tide: {
                rangeM: null,
                kind: null,
                events: []
            },
            text: raw.trim()
        };
    }
    const node = obj(raw);
    if (Object.keys(node).length === 0) {
        return {
            tide: null,
            text: null
        };
    }
    const eventsRaw = Array.isArray(node.events) ? node.events : [];
    const events = eventsRaw.slice(0, 4).map((item)=>{
        const event = obj(item);
        return {
            time: str(event.time, event.at, event.timeISO),
            type: str(event.type, event.kind, event.state),
            heightM: num(event.heightM, event.height_m, event.height)
        };
    });
    const tide = {
        rangeM: num(node.rangeM, node.range_m, node.range),
        kind: str(node.kind, node.type, node.phase),
        events
    };
    const parts = [];
    for (const event of events.slice(0, 2)){
        const arrow = event.type ? event.type.toLowerCase().startsWith('h') ? '↑' : '↓' : '•';
        const chunk = [
            arrow,
            event.time,
            event.heightM === null ? null : `${event.heightM} m`
        ].filter(Boolean).join(' ');
        if (chunk.trim() !== '') parts.push(chunk);
    }
    if (tide.rangeM !== null) parts.push(`Δ ${tide.rangeM} m`);
    if (tide.kind) parts.push(tide.kind);
    return {
        tide,
        text: parts.length > 0 ? parts.join(' · ') : null
    };
}
/**
 * Выбор дня ПО ДАТЕ: берём «локальное сегодня» из ответа (body.today / localDate /
 * date, иначе дата первого дня) и ищем день с датой «сегодня + N». Индекс —
 * только аварийный фолбэк, если дат нет.
 */ function pickDayNode(body, day) {
    const days = Array.isArray(body.days) ? body.days : [];
    const index = clampDayOffset(day);
    const baseISO = str(body.today, body.localDate, body.localToday, body.date, obj(days[0]).date);
    if (baseISO) {
        const target = addDaysISO(baseISO, index);
        if (target) {
            const found = days.find((item)=>str(obj(item).date)?.slice(0, 10) === target);
            if (found) return obj(found);
            // Даты есть, но нужного дня в выдаче нет — это НЕ повод показывать чужой день.
            if (days.some((item)=>str(obj(item).date))) return {};
        }
    }
    if (days.length > 0) return obj(days[index]);
    return obj(body.day ?? body.point ?? body);
}
/** Нормализатор ответа /api/plugin/windy/conditions. */ function normalizeConditions(raw, lat, lon, day) {
    const root = obj(raw);
    const body = obj(root.data ?? root.result ?? root);
    if (root.ok === false || body.ok === false) {
        return emptyConditions(lat, lon, day, false, str(root.error, body.error) ?? 'server_error');
    }
    const dayNode = pickDayNode(body, day);
    const daysList = Array.isArray(body.days) ? body.days : [];
    const availableDates = daysList.map((item)=>str(obj(item).date)?.slice(0, 10) ?? null).filter((d)=>Boolean(d));
    const locationToday = str(body.today, body.localDate, body.localToday, availableDates[0]);
    const safetyNode = obj(dayNode.safety ?? body.safety);
    const nearestNode = obj(body.nearest ?? body.city ?? body.nearestCity);
    const zonesNode = obj(body.zones ?? body.noTake ?? body.noTakeZone);
    const attributionNode = obj(body.attribution);
    const { tide, text: tideText } = normalizeTide(dayNode.tide);
    const citySlug = str(nearestNode.slug, nearestNode.citySlug, body.citySlug);
    const windMsRaw = num(dayNode.windMs, dayNode.wind_ms, dayNode.windSpeedMs);
    const windKtsRaw = num(dayNode.windKts, dayNode.wind_kts, dayNode.windSpeedKts);
    const windMs = windMsRaw ?? (windKtsRaw === null ? null : round(windKtsRaw / KTS_PER_MS, 1));
    const windKts = windKtsRaw ?? (windMsRaw === null ? null : round(windMsRaw * KTS_PER_MS, 1));
    return {
        lat: num(obj(body.point).lat, body.lat) ?? lat,
        lon: num(obj(body.point).lon, body.lon) ?? lon,
        day,
        dateISO: str(dayNode.date, dayNode.dateISO),
        locationToday,
        availableDates,
        visibilityM: num(dayNode.vizM, dayNode.visibilityM, dayNode.visibility_m, dayNode.visibility),
        visibilityLabel: str(dayNode.vizBand, dayNode.visibilityLabel, dayNode.visibility_label),
        waveM: num(dayNode.waveM, dayNode.wave_m, dayNode.waveHeightM, dayNode.wave),
        wavePeriodS: num(dayNode.wavePeriodS, dayNode.wave_period_s, dayNode.period),
        windMs,
        windKts,
        windDirDeg: num(dayNode.windDirDeg, dayNode.wind_dir_deg, dayNode.windDirection),
        waterTempC: num(dayNode.waterTempC, dayNode.water_temp_c, dayNode.sstC),
        tide,
        tideText,
        safety: {
            level: toSafetyLevel(safetyNode.verdict ?? safetyNode.level ?? safetyNode.status),
            text: str(safetyNode.label, safetyNode.text, safetyNode.summary) ?? ''
        },
        city: citySlug ? {
            slug: citySlug,
            name: str(nearestNode.name, nearestNode.title) ?? citySlug,
            cc: str(nearestNode.cc, nearestNode.countryCode),
            distanceKm: num(nearestNode.distanceKm, nearestNode.distance_km)
        } : null,
        // nearest.url приходит из данных: пускаем только https на хост spearo.app.
        ctaUrl: sanitizeUrl(str(nearestNode.url, nearestNode.href), {
            hosts: SPEARO_HOSTS
        }),
        noTake: Object.keys(zonesNode).length > 0 ? {
            inside: zonesNode.insideNoTake === true || zonesNode.inside === true,
            name: str(zonesNode.nearestZoneName, zonesNode.name, zonesNode.title),
            // Акт может жить на сайте госоргана без TLS — http допускаем, javascript: нет.
            actUrl: sanitizeUrl(str(zonesNode.actUrl, zonesNode.act_url, zonesNode.url), {
                allowHttp: true
            })
        } : null,
        attribution: str(attributionNode.provider) ? {
            provider: str(attributionNode.provider),
            url: sanitizeUrl(attributionNode.url)
        } : null,
        stale: body.stale === true || root.stale === true,
        staleReason: str(body.staleReason, root.staleReason, body.stale_reason),
        updatedISO: str(body.updated, body.updatedISO, root.updated),
        source: str(root.source, body.source),
        ok: true,
        error: null,
        retryAfterS: null
    };
}
function emptyZones(state, error, retryAfterS = null) {
    return {
        state,
        featureCollection: {
            type: 'FeatureCollection',
            features: []
        },
        zones: [],
        truncated: false,
        bboxTooLarge: state === 'zoom_in',
        retryAfterS,
        error,
        source: null
    };
}
/** Нормализатор GeoJSON-ответа /api/plugin/windy/zones (только успешное тело). */ function normalizeZones(raw) {
    const root = obj(raw);
    if (root.ok === false) {
        const error = str(root.error) ?? 'unknown_error';
        return emptyZones(error === 'bbox_too_large' ? 'zoom_in' : 'unavailable', error);
    }
    const list = Array.isArray(root.features) ? root.features : Array.isArray(root.zones) ? root.zones : Array.isArray(raw) ? raw : [];
    const zones = [];
    list.forEach((item, index)=>{
        const feature = obj(item);
        const props = obj(feature.properties ?? feature);
        const geometry = obj(feature.geometry ?? props.geometry);
        const type = geometry.type;
        if (type !== 'Polygon' && type !== 'MultiPolygon') {
            return;
        }
        // `act` по новому контракту — скаляр (строка), но переживём и объект {title,url}.
        const actScalar = typeof props.act === 'string' ? props.act : null;
        const actObj = obj(props.act);
        const temporal = normalizeTemporal(props.temporal);
        const sourceUrl = sanitizeUrl(str(props.sourceUrl, props.source_url), {
            allowHttp: true
        });
        zones.push({
            id: str(feature.id, props.id, props.zoneId) ?? `zone-${index}`,
            name: str(props.name, props.title, props.zoneName) ?? 'No-take zone',
            status: toZoneStatus(props.status),
            statusWhenInForce: toStatusWhenInForce(props.statusWhenInForce ?? props.status_when_in_force),
            kind: str(props.kind, props.type, props.category, props.article),
            actUrl: sanitizeUrl(str(props.actUrl, props.act_url, actObj.url, props.url, props.link), {
                allowHttp: true
            }) ?? sourceUrl,
            actLabel: str(actScalar, props.actTitle, props.act_title, props.actLabel, actObj.title, actObj.label),
            sourceUrl,
            tier: str(props.tier),
            approx: props.approx === true || props.approximate === true,
            temporal,
            source: str(props.source, props.dataSource),
            geometry: {
                type,
                coordinates: geometry.coordinates
            }
        });
    });
    return {
        state: 'ok',
        featureCollection: toFeatureCollection(zones),
        zones,
        truncated: root.truncated === true || obj(root.meta).truncated === true || zones.length >= ZONES_FEATURE_CAP,
        bboxTooLarge: false,
        retryAfterS: null,
        error: null,
        source: str(root.source, obj(root.meta).source, zones[0]?.source)
    };
}
/** Zone[] → FeatureCollection (её напрямую скармливаем L.GeoJSON). */ function toFeatureCollection(zones) {
    return {
        type: 'FeatureCollection',
        features: zones.map((zone)=>({
                type: 'Feature',
                id: zone.id,
                properties: {
                    name: zone.name,
                    status: zone.status,
                    statusWhenInForce: zone.statusWhenInForce,
                    kind: zone.kind,
                    actUrl: zone.actUrl,
                    actLabel: zone.actLabel,
                    sourceUrl: zone.sourceUrl,
                    tier: zone.tier,
                    approx: zone.approx,
                    temporal: zone.temporal,
                    source: zone.source
                },
                geometry: zone.geometry
            }))
    };
}
// ── Публичное API ─────────────────────────────────────────────────────────────
/** Путь эндпоинта условий. */ const CONDITIONS_PATH = '/api/plugin/windy/conditions';
/** Путь эндпоинта зон. */ const ZONES_PATH = '/api/plugin/windy/zones';
/**
 * Подписчики на инвалидацию бандла (полночь места).
 * Панель по этому событию не просто чистит кеш, а перезапрашивает и перерисовывается.
 */ const invalidationListeners = new Set();
/** Подписаться на «бандл устарел, обновись». Возвращает отписку. */ function onConditionsInvalidated(listener) {
    invalidationListeners.add(listener);
    return ()=>invalidationListeners.delete(listener);
}
function notifyInvalidated() {
    for (const listener of [
        ...invalidationListeners
    ]){
        try {
            listener();
        } catch  {
        /* подписчик не должен ронять таймер */ }
    }
}
/** Кеш «сырых» ответов conditions: ключ — точка+локаль, TTL 15 минут. */ const bundleCache = new Map();
/** Бэкофф после 429/503: путь → момент, раньше которого не стучимся. */ const backoffUntil = new Map();
/**
 * Календарный день в таймзоне МЕСТА (YYYY-MM-DD).
 * Без таймзоны — день устройства: сервер всё равно отдаёт даты места, и последним
 * рубежом работает сравнение строк дат из ответа.
 */ function dayKeyInZone(ts, timeZone) {
    if (timeZone) {
        try {
            return new Intl.DateTimeFormat('en-CA', {
                timeZone,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }).format(new Date(ts));
        } catch  {
        /* кривая зона — падаем на устройство */ }
    }
    const d = new Date(ts);
    const pad = (n)=>String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
/** Миллисекунды до ближайшей полуночи в таймзоне места (+1 с запаса). */ function msUntilMidnightInZone(ts, timeZone) {
    const today = dayKeyInZone(ts, timeZone);
    // Шагаем по часу — дёшево и не зависит от знания смещения/переходов на летнее время.
    const HOUR = 3600000;
    let probe = ts;
    for(let i = 0; i < 48; i++){
        probe += HOUR;
        if (dayKeyInZone(probe, timeZone) !== today) {
            // Уточняем минутами внутри найденного часа.
            let minute = probe - HOUR;
            for(let j = 0; j < 60; j++){
                minute += 60000;
                if (dayKeyInZone(minute, timeZone) !== today) {
                    return Math.max(1000, minute - ts + 1000);
                }
            }
            return Math.max(1000, probe - ts + 1000);
        }
    }
    return 24 * HOUR;
}
/** Таймзона и дата места из ответа сервера. */ function locationDateInfo(raw) {
    const root = obj(raw);
    const body = obj(root.data ?? root.result ?? root);
    const days = Array.isArray(body.days) ? body.days : [];
    return {
        // `tz` ждём от контракта; пока его нет — таймзона ближайшего города/зоны.
        timeZone: str(body.tz, body.timeZone, body.timezone, obj(body.nearest).tz, obj(body.nearest).timeZone),
        date: str(body.today, body.localDate, body.localToday, obj(days[0]).date)
    };
}
function dropEntry(key) {
    const entry = bundleCache.get(key);
    if (entry?.midnightTimer) {
        clearTimeout(entry.midnightTimer);
    }
    bundleCache.delete(key);
}
/** Сбросить кеш условий (смена base URL, тесты, закрытие панели). */ function clearConditionsCache() {
    for (const key of [
        ...bundleCache.keys()
    ]){
        dropEntry(key);
    }
    backoffUntil.clear();
}
/**
 * Запись протухла: вышел TTL ИЛИ в МЕСТЕ наступил новый день.
 * Сравниваем день в таймзоне места; если её нет — день устройства, а затем
 * отдельно проверяем, совпадает ли дата места из ответа с текущим днём.
 */ function isExpired(entry, now) {
    if (now - entry.at >= CONDITIONS_TTL_MS) return true;
    // Есть таймзона места (`tz` в ответе / tz ближайшего города) — считаем день по ней.
    // Нет её — считаем день устройства; сама дата места (`responseDate`) остаётся
    // рубежом при сравнении со следующим ответом (новая дата = новая запись).
    return entry.dayKeyLocal !== dayKeyInZone(now, entry.timeZone);
}
function pruneCache(now) {
    for (const [key, entry] of bundleCache){
        if (isExpired(entry, now)) {
            dropEntry(key);
        }
    }
}
/** Сколько секунд ещё действует бэкофф по пути (0 — можно стучаться). */ function backoffLeftS(path, now = Date.now()) {
    const until = backoffUntil.get(path);
    if (!until || until <= now) {
        backoffUntil.delete(path);
        return 0;
    }
    return Math.ceil((until - now) / 1000);
}
function rememberBackoff(path, retryAfterS, now) {
    // Нет Retry-After — всё равно придерживаем короткую паузу, чтобы не долбить 503.
    const seconds = retryAfterS && retryAfterS > 0 ? retryAfterS : 30;
    backoffUntil.set(path, now + seconds * 1000);
}
/**
 * Условия в точке на день `today` | `tomorrow` | `day3`.
 *
 * Порядок строгий (docs/INVARIANTS.md):
 *   1) валидная запись кэша отдаётся ВСЕГДА — бэкофф не должен ослеплять точку,
 *      для которой данные уже есть;
 *   2) только если идти в сеть — проверяется бэкофф (и `force` его тоже уважает);
 *   3) кэшируются только `ok && !stale`; 429/503/`stale`/отмена — нет.
 * Запись умирает по TTL 15 мин ИЛИ при наступлении нового дня В МЕСТЕ.
 * Смена дня переиспользует ТОТ ЖЕ промис — она не отменяет общий бандл.
 */ async function getConditions(lat, lon, day = 0, options = {}) {
    if (isMockMode()) {
        return mockConditions(lat, lon, day, options.locale);
    }
    const locale = options.locale ?? '';
    const cacheKey = `${lat.toFixed(4)}|${lon.toFixed(4)}|${locale}`;
    const now = Date.now();
    pruneCache(now);
    // 1) Кэш — вперёд бэкоффа.
    let entry = options.force ? undefined : bundleCache.get(cacheKey);
    if (entry && isExpired(entry, now)) {
        dropEntry(cacheKey);
        entry = undefined;
    }
    if (!entry) {
        // 2) Идём в сеть → бэкофф обязателен, и `force` его не обходит.
        const waitS = backoffLeftS(CONDITIONS_PATH, now);
        if (waitS > 0) {
            const throttled = emptyConditions(lat, lon, day, false, 'rate_limited');
            throttled.retryAfterS = waitS;
            return throttled;
        }
        // force заменяет запись — старый таймер полуночи обязан умереть вместе с ней.
        dropEntry(cacheKey);
        const url = new URL(CONDITIONS_PATH, getBaseUrl());
        url.searchParams.set('lat', lat.toFixed(4));
        url.searchParams.set('lon', lon.toFixed(4));
        url.searchParams.set('days', String(DAYS_REQUESTED));
        if (locale) {
            url.searchParams.set('lang', locale);
        }
        const promise = requestJson(url.toString(), options).then((result)=>{
            if (result.status === 429 || result.status === 503) {
                rememberBackoff(CONDITIONS_PATH, result.retryAfterS, Date.now());
            }
            if (result.status >= 400) {
                const body = obj(result.body);
                const error = str(body.error) ?? (result.status === 429 ? 'rate_limited' : `http_${result.status}`);
                dropEntry(cacheKey); // ошибку не кэшируем
                return {
                    ok: false,
                    error,
                    retryAfterS: result.retryAfterS
                };
            }
            if (result.body === null) {
                // Пустое/нечитаемое тело — это не «успешный ответ без данных».
                dropEntry(cacheKey);
                return {
                    ok: false,
                    error: 'empty_body',
                    retryAfterS: result.retryAfterS
                };
            }
            const body = obj(result.body);
            if (body.ok === false || body.stale === true) {
                dropEntry(cacheKey); // stale — шаблон движка, а не замер
                return result.body;
            }
            // Честный ответ: уточняем таймзону/дату места и перевешиваем таймер полуночи.
            const live = bundleCache.get(cacheKey);
            if (live) {
                const { timeZone, date } = locationDateInfo(result.body);
                live.timeZone = timeZone;
                live.responseDate = date;
                live.dayKeyLocal = dayKeyInZone(live.at, timeZone);
                if (live.midnightTimer) {
                    clearTimeout(live.midnightTimer);
                }
                live.midnightTimer = armMidnightTimer(cacheKey, Date.now(), timeZone);
            }
            return result.body;
        });
        entry = {
            at: now,
            dayKeyLocal: dayKeyInZone(now, null),
            timeZone: null,
            responseDate: null,
            promise,
            midnightTimer: armMidnightTimer(cacheKey, now, null)
        };
        bundleCache.set(cacheKey, entry);
        // Отменённый или упавший запрос НЕ переиспользуется.
        promise.catch(()=>dropEntry(cacheKey));
        if (bundleCache.size > 16) {
            dropEntry(bundleCache.keys().next().value);
        }
    }
    const raw = await entry.promise;
    const conditions = normalizeConditions(raw, lat, lon, day);
    const retryAfterS = num(obj(raw).retryAfterS);
    if (retryAfterS !== null) {
        conditions.retryAfterS = retryAfterS;
    }
    return conditions;
}
/**
 * Таймер до полуночи В МЕСТЕ: выбрасывает запись И будит панель
 * (перерисовка + перезапрос), иначе «сегодня» осталось бы вчерашним.
 */ function armMidnightTimer(cacheKey, now, timeZone) {
    const timer = setTimeout(()=>{
        dropEntry(cacheKey);
        notifyInvalidated();
    }, msUntilMidnightInZone(now, timeZone));
    timer.unref?.();
    return timer;
}
/**
 * Полигоны зон в видимом bbox. Никогда не путает «зон нет» и «не смогли спросить»:
 * возвращает state = ok | zoom_in | unavailable. Бросает только на abort.
 */ async function getZones(bbox, options = {}) {
    if (isMockMode()) {
        return mockZones(bbox);
    }
    const url = new URL(ZONES_PATH, getBaseUrl());
    url.searchParams.set('bbox', [
        bbox.west,
        bbox.south,
        bbox.east,
        bbox.north
    ].map((v)=>v.toFixed(4)).join(','));
    if (typeof options.zoom === 'number' && Number.isFinite(options.zoom)) {
        url.searchParams.set('zoom', String(Math.round(options.zoom)));
    }
    if (options.locale) {
        url.searchParams.set('lang', options.locale);
    }
    const waitS = backoffLeftS(ZONES_PATH);
    if (waitS > 0) {
        return emptyZones('unavailable', 'rate_limited', waitS);
    }
    let result;
    try {
        result = await requestJson(url.toString(), options);
    } catch (e) {
        // Отмена пользователем — не состояние UI, пробрасываем наверх.
        if (isAbortError(e)) {
            throw e;
        }
        // Таймаут — это «недоступно», а не «зон нет».
        return emptyZones('unavailable', isTimeoutError(e) ? 'timeout' : 'network_error');
    }
    const body = obj(result.body);
    const bodyError = str(body.error);
    if (result.status === 413 || bodyError === 'bbox_too_large') {
        return emptyZones('zoom_in', bodyError ?? 'bbox_too_large');
    }
    if (result.status === 429 || result.status === 503) {
        // Бэкофф: не долбим сервер до истечения Retry-After.
        rememberBackoff(ZONES_PATH, result.retryAfterS, Date.now());
        const code = bodyError ?? (result.status === 429 ? 'rate_limited' : 'zones_unavailable');
        return emptyZones('unavailable', code, result.retryAfterS);
    }
    if (result.status >= 400 || result.body === null) {
        return emptyZones('unavailable', bodyError ?? `http_${result.status}`, result.retryAfterS);
    }
    return normalizeZones(result.body);
}
// ── Мок-данные (?mock=1) ──────────────────────────────────────────────────────
/** «Сегодня» мока (локальная дата устройства). */ function mockTodayISO() {
    const d = new Date(Date.now());
    const pad = (n)=>String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
/** Детерминированный псевдослучайный [0,1) по координате — мок не «мигает». */ function seeded(lat, lon, salt) {
    const x = Math.sin(lat * 12.9898 + lon * 78.233 + salt * 37.719) * 43758.5453;
    return x - Math.floor(x);
}
function mockConditions(lat, lon, day, locale) {
    const offset = clampDayOffset(day);
    const salt = offset + 1;
    const visibilityM = round(2 + seeded(lat, lon, salt) * 16, 1);
    const waveM = round(0.1 + seeded(lat, lon, salt + 10) * 2.2, 1);
    const windMs = round(1 + seeded(lat, lon, salt + 20) * 11, 1);
    const level = waveM > 1.5 || windMs > 10 ? 'unsafe' : waveM > 1 || windMs > 7 ? 'poor' : waveM > 0.6 ? 'fair' : 'good';
    const ru = {
        good: 'Спокойно: волна и ветер в норме для охоты с берега.',
        fair: 'Терпимо: волна поднимается, заходите с лодки или ищите подветренный берег.',
        poor: 'Плохо: заметная волна и ветер, видимость будет падать.',
        unsafe: 'Опасно: шторм, в воду не идти.',
        unknown: 'Нет данных.'
    };
    const en = {
        good: 'Calm: wave and wind are fine for a shore dive.',
        fair: 'Manageable: wave is building, go by boat or find a lee shore.',
        poor: 'Rough: noticeable wave and wind, visibility will drop.',
        unsafe: 'Dangerous: storm conditions, stay out of the water.',
        unknown: 'No data.'
    };
    const isRu = (locale ?? '').toLowerCase().startsWith('ru');
    const texts = isRu ? ru : en;
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const lang = isRu ? 'ru' : 'en';
    const { tide, text: tideText } = normalizeTide({
        rangeM: 1.8,
        kind: 'spring',
        events: [
            {
                time: '06:10',
                type: 'high',
                heightM: 3.1
            },
            {
                time: '12:35',
                type: 'low',
                heightM: 1.3
            }
        ]
    });
    return {
        lat,
        lon,
        day: offset,
        dateISO: date.toISOString().slice(0, 10),
        locationToday: mockTodayISO(),
        availableDates: Array.from({
            length: DAYS_REQUESTED
        }, (_, i)=>addDaysISO(mockTodayISO(), i) ?? ''),
        visibilityM,
        visibilityLabel: isRu ? visibilityM > 12 ? 'отличная' : visibilityM > 6 ? 'рабочая' : 'мутно' : visibilityM > 12 ? 'excellent' : visibilityM > 6 ? 'workable' : 'murky',
        waveM,
        wavePeriodS: round(4 + seeded(lat, lon, salt + 30) * 6, 1),
        windMs,
        windKts: round(windMs * KTS_PER_MS, 1),
        windDirDeg: Math.round(seeded(lat, lon, salt + 40) * 360),
        waterTempC: round(14 + seeded(lat, lon, salt + 50) * 12, 1),
        tide,
        tideText,
        safety: {
            level,
            text: texts[level]
        },
        city: {
            slug: 'sesimbra',
            name: 'Sesimbra',
            cc: 'PT',
            distanceKm: round(seeded(lat, lon, 60) * 9, 1)
        },
        ctaUrl: `https://spearo.app/${lang}/sesimbra?utm_source=windy&utm_medium=plugin&utm_campaign=windy-plugin`,
        noTake: {
            inside: false,
            name: null,
            actUrl: null
        },
        attribution: {
            provider: 'spearo.app',
            url: 'https://spearo.app'
        },
        stale: false,
        staleReason: null,
        updatedISO: new Date().toISOString(),
        source: 'mock',
        ok: true,
        error: null,
        retryAfterS: null
    };
}
function mockZones(bbox) {
    const latSpan = Math.max(bbox.north - bbox.south, 0.01);
    const lonSpan = Math.max(bbox.east - bbox.west, 0.01);
    // Слишком большой bbox мокаем как отказ сервера — чтобы проверить подсказку в UI.
    if (latSpan > 20 || lonSpan > 20) {
        return emptyZones('zoom_in', 'bbox_too_large');
    }
    const zones = [
        0,
        1
    ].map((index)=>{
        const cLat = bbox.south + latSpan * (0.3 + index * 0.35);
        const cLon = bbox.west + lonSpan * (0.3 + index * 0.3);
        const dLat = latSpan * 0.08;
        const dLon = lonSpan * 0.08;
        return {
            id: `mock-zone-${index}`,
            name: index === 0 ? 'Reserva Marinha (mock)' : 'Seasonal closure (mock)',
            status: index === 0 ? 'banned' : 'dormant',
            statusWhenInForce: index === 0 ? null : 'banned',
            kind: index === 0 ? 'reserve' : 'seasonal',
            actUrl: 'https://spearo.app/en/zones',
            actLabel: index === 0 ? 'Decreto 10/2020' : 'Portaria 55/2021',
            sourceUrl: 'https://spearo.app/en/zones',
            tier: index === 0 ? 'a' : 'b',
            approx: index === 1,
            temporal: index === 1 ? {
                state: 'dormant',
                season: [
                    {
                        from: '05-01',
                        to: '08-31'
                    }
                ],
                seasonRaw: null,
                hours: 'sunrise — sunset',
                timeZone: 'Europe/Lisbon',
                inForce: '2027-05-01',
                expires: null
            } : null,
            source: 'mock',
            geometry: {
                type: 'Polygon',
                coordinates: [
                    [
                        [
                            cLon - dLon,
                            cLat - dLat
                        ],
                        [
                            cLon + dLon,
                            cLat - dLat
                        ],
                        [
                            cLon + dLon,
                            cLat + dLat
                        ],
                        [
                            cLon - dLon,
                            cLat + dLat
                        ],
                        [
                            cLon - dLon,
                            cLat - dLat
                        ]
                    ]
                ]
            }
        };
    });
    return {
        state: 'ok',
        featureCollection: toFeatureCollection(zones),
        zones,
        truncated: false,
        bboxTooLarge: false,
        retryAfterS: null,
        error: null,
        source: 'mock'
    };
}

/**
 * src/i18n.ts — надписи панели. Минимум строк: RU для ru-локали, EN для остальных
 * (аудитория Windy международная). Серверные тексты (вердикт безопасности, имя зоны)
 * приходят из api.ts уже локализованными — здесь только chrome панели.
 */ const APP_CARD = {
    en: {
        title: 'spearo app',
        line: 'Full forecast for your own spots, dive log and zones offline',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} days on spearo →'
    },
    ru: {
        title: 'Приложение spearo',
        line: 'Полный прогноз по своим точкам, дневник заныров и зоны офлайн',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} дня на spearo →'
    },
    pt: {
        title: 'Aplicação spearo',
        line: 'Previsão completa nos teus pontos, diário de mergulhos e zonas offline',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} dias no spearo →'
    },
    es: {
        title: 'App spearo',
        line: 'Pronóstico completo de tus puntos, diario de inmersiones y zonas sin conexión',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} días en spearo →'
    },
    it: {
        title: 'App spearo',
        line: 'Previsioni complete sui tuoi spot, diario immersioni e zone offline',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} giorni su spearo →'
    },
    el: {
        title: 'Εφαρμογή spearo',
        line: 'Πλήρης πρόγνωση στα σημεία σου, ημερολόγιο καταδύσεων και ζώνες offline',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} ημέρες στο spearo →'
    },
    fr: {
        title: 'Application spearo',
        line: 'Prévisions complètes sur vos spots, carnet de plongée et zones hors ligne',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} jours sur spearo →'
    },
    tr: {
        title: 'spearo uygulaması',
        line: 'Kendi noktaların için tam tahmin, dalış günlüğü ve çevrimdışı bölgeler',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: "spearo'da +{n} gün →"
    },
    hr: {
        title: 'spearo aplikacija',
        line: 'Potpuna prognoza za tvoje točke, dnevnik zarona i zone offline',
        appStore: 'App Store',
        googlePlay: 'Google Play',
        moreDays: '+{n} dana na spearo →'
    }
};
function appCardStrings(locale) {
    return APP_CARD[locale] ?? APP_CARD.en;
}
const en = {
    today: 'Today',
    tomorrow: 'Tomorrow',
    visibility: 'Water visibility',
    wave: 'Wave',
    wind: 'Wind',
    waterTemp: 'Water',
    safety: 'Safety',
    openOnSpearo: 'Open forecast on spearo',
    showZones: 'Show no-take zones',
    zonesLoading: 'Loading zones…',
    zonesEmpty: 'No no-take zones in this area',
    zonesTruncated: 'Too many zones — zoom in',
    zonesUnit: 'zones on the map',
    zonesBboxTooLarge: 'Area too large — zoom in',
    zonesUnavailable: 'Zone data unavailable',
    zonesRetryIn: 'retry in',
    tide: 'Tide',
    loading: 'Loading…',
    error: 'spearo data unavailable',
    clickHint: 'Click on the map to move the point',
    noData: '—',
    insideZone: 'This point is inside a no-take zone',
    actLink: 'Legal act',
    mockBadge: 'mock data',
    stale: 'Data may be out of date',
    zone: {
        act: 'Legal act',
        approx: 'Boundaries are approximate',
        season: 'Season',
        hours: 'Hours',
        expires: 'Valid until',
        source: 'Source',
        tier: 'Tier',
        status: {
            banned: 'No-take',
            dormant: 'Out of season',
            conditional: 'Conditional',
            open: 'Open'
        },
        outOfSeason: 'Out of season: the ban applies {period}',
        seasonRange: 'from {from} to {to}',
        whenInForce: 'When in force',
        inForceFrom: 'Ban resumes on {date}'
    },
    unitM: 'm',
    unitMs: 'm/s'
};
const ru = {
    today: 'Сегодня',
    tomorrow: 'Завтра',
    visibility: 'Видимость',
    wave: 'Волна',
    wind: 'Ветер',
    waterTemp: 'Вода',
    safety: 'Безопасность',
    openOnSpearo: 'Открыть прогноз на spearo',
    showZones: 'Показать запретные зоны',
    zonesLoading: 'Загружаю зоны…',
    zonesEmpty: 'Запретных зон в этой области нет',
    zonesTruncated: 'Слишком много зон — приблизьте карту',
    zonesUnit: 'зон на карте',
    zonesBboxTooLarge: 'Слишком большая область — приблизьте карту',
    zonesUnavailable: 'Данные зон недоступны',
    zonesRetryIn: 'повтор через',
    tide: 'Прилив',
    loading: 'Загружаю…',
    error: 'Данные spearo недоступны',
    clickHint: 'Кликните по карте, чтобы перенести точку',
    noData: '—',
    insideZone: 'Точка внутри запретной зоны',
    actLink: 'Текст акта',
    mockBadge: 'мок-данные',
    stale: 'Данные могут быть устаревшими',
    zone: {
        act: 'Текст акта',
        approx: 'Границы приблизительные',
        season: 'Сезон',
        hours: 'Часы',
        expires: 'Действует до',
        source: 'Источник',
        tier: 'Уровень',
        status: {
            banned: 'Запрет',
            dormant: 'Вне сезона',
            conditional: 'Условно',
            open: 'Открыто'
        },
        outOfSeason: 'вне сезона: запрет {period}',
        seasonRange: 'с {from} по {to}',
        whenInForce: 'в сезон',
        inForceFrom: 'запрет снова с {date}'
    },
    unitM: 'м',
    unitMs: 'м/с'
};
function strings(locale) {
    return locale === 'ru' ? ru : en;
}

const STATUS_COLOR = {
    banned: '#ff3b30',
    // dormant — правило есть, но сейчас не в силе: серый, чтобы не кричать «запрет»,
    // и пунктир, чтобы не читалось как «здесь можно» (docs/INVARIANTS.md).
    dormant: '#9aa0a6',
    conditional: '#ffd60a',
    open: '#34c759'
};
/** Стиль полигона по свойствам зоны. */ function zoneStyle(props) {
    // Неизвестный статус трактуется как conditional — никогда как open.
    const status = props.status && STATUS_COLOR[props.status] ? props.status : 'conditional';
    const color = STATUS_COLOR[status];
    const dashed = status === 'dormant' || props.approx === true;
    return {
        color,
        weight: 2,
        opacity: status === 'dormant' ? 0.8 : 0.9,
        fillColor: color,
        fillOpacity: status === 'open' ? 0.06 : status === 'dormant' ? 0.05 : 0.12,
        // Пунктир: спящее правило и приблизительные границы.
        ...dashed ? {
            dashArray: '6 4'
        } : {}
    };
}
/** 'MM-DD' → 'DD.MM' (человеческий вид дат сезона). */ function formatSeasonDate(value) {
    if (!value) return null;
    const md = /^(\d{2})-(\d{2})$/.exec(value);
    if (md) return `${md[2]}.${md[1]}`;
    // ISO-дата или датавремя с зоной (NZ: 2026-12-01T00:00:00+13:00) — берём дату.
    const ymd = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (ymd) return `${ymd[3]}.${ymd[2]}.${ymd[1]}`;
    return value;
}
/**
 * Модель popup'а — чистая функция без DOM (её и проверяют тесты).
 * dormant обязан объяснить «вне сезона: запрет с … по …», иначе серый полигон
 * прочитают как «здесь можно».
 */ function zonePopupModel(zone, labels) {
    const status = zone.status && labels.status[zone.status] ? zone.status : 'conditional';
    const lines = [];
    const links = [];
    const head = [
        labels.status[status],
        zone.kind
    ].filter(Boolean).join(' · ');
    if (head) lines.push(head);
    if (status === 'dormant') {
        const ranges = (zone.temporal?.season ?? []).map((range)=>{
            const from = formatSeasonDate(range.from);
            const to = formatSeasonDate(range.to);
            if (from && to) return labels.seasonRange.replace('{from}', from).replace('{to}', to);
            return from ?? to ?? null;
        }).filter((v)=>Boolean(v));
        const period = ranges.length > 0 ? ranges.join(', ') : zone.temporal?.seasonRaw;
        if (period) {
            lines.push(labels.outOfSeason.replace('{period}', period));
        } else {
            lines.push(labels.outOfSeason.replace('{period}', '—'));
        }
        if (zone.statusWhenInForce) {
            lines.push(`${labels.whenInForce}: ${labels.status[zone.statusWhenInForce]}`);
        }
        // Дата, с которой запрет снова заработает (NZ и прочие сезонные закрытия).
        const startsAt = formatSeasonDate(zone.temporal?.inForce ?? null);
        if (startsAt) {
            lines.push(labels.inForceFrom.replace('{date}', startsAt));
        }
    } else if (status === 'conditional' && zone.temporal?.seasonRaw) {
        // Движок не прочитал оговорку — показываем её сырой текст, не выдумываем.
        lines.push(zone.temporal.seasonRaw);
    }
    if (zone.temporal?.hours) lines.push(`${labels.hours}: ${zone.temporal.hours}`);
    if (zone.temporal?.expires) lines.push(`${labels.expires}: ${formatSeasonDate(zone.temporal.expires)}`);
    if (zone.approx === true) lines.push(labels.approx);
    const safeActUrl = sanitizeUrl(zone.actUrl, {
        allowHttp: true
    });
    if (safeActUrl) {
        links.push({
            href: withUtm(safeActUrl),
            text: zone.actLabel ?? labels.act,
            small: false
        });
    } else if (zone.actLabel) {
        lines.push(zone.actLabel);
    }
    const safeSourceUrl = sanitizeUrl(zone.sourceUrl, {
        allowHttp: true
    });
    if (safeSourceUrl && safeSourceUrl !== safeActUrl) {
        links.push({
            href: withUtm(safeSourceUrl),
            text: labels.source,
            small: true
        });
    } else if (zone.source) {
        lines.push(`${labels.source}: ${zone.source}`);
    }
    if (zone.tier) lines.push(`${labels.tier}: ${zone.tier}`);
    return {
        title: zone.name,
        lines,
        links
    };
}
function line(parent, className, text) {
    const node = document.createElement('div');
    node.className = className;
    node.textContent = text;
    parent.appendChild(node);
}
/** DOM-узел popup'а зоны: только текстовые узлы + проверенные href. */ function zonePopupElement(zone, labels) {
    const model = zonePopupModel(zone, labels);
    const root = document.createElement('div');
    root.className = 'spearo-zone-popup';
    const title = document.createElement('b');
    title.textContent = model.title;
    root.appendChild(title);
    for (const text of model.lines){
        line(root, 'size-xs', text);
    }
    for (const link of model.links){
        const wrap = document.createElement('div');
        wrap.className = link.small ? 'size-xxs' : 'size-xs';
        const anchor = document.createElement('a');
        anchor.className = 'clickable dotted';
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.href = link.href;
        anchor.textContent = link.text;
        wrap.appendChild(anchor);
        root.appendChild(wrap);
    }
    return root;
}
/** Видимый bbox карты Windy. */ function bboxFromMap(map) {
    const bounds = map.getBounds();
    return {
        south: bounds.getSouth(),
        west: bounds.getWest(),
        north: bounds.getNorth(),
        east: bounds.getEast()
    };
}
/** Создать (но не добавить на карту) слой зон из FeatureCollection. */ function createZonesLayer(collection, labels) {
    return new L.GeoJSON(collection, {
        style: (feature)=>zoneStyle(feature?.properties ?? {}),
        onEachFeature: (feature, layer)=>{
            const props = feature.properties ?? {};
            layer.bindPopup(zonePopupElement({
                name: typeof props.name === 'string' ? props.name : 'No-take zone',
                status: props.status,
                statusWhenInForce: props.statusWhenInForce ?? null,
                kind: props.kind ?? null,
                actUrl: props.actUrl ?? null,
                actLabel: props.actLabel ?? null,
                sourceUrl: props.sourceUrl ?? null,
                tier: props.tier ?? null,
                approx: props.approx === true,
                temporal: props.temporal ?? null,
                source: props.source ?? null
            }, labels));
        }
    });
}

function createZonesController(deps) {
    const { map, labels, locale, debounceMs = 400, onChange, fetchZones = getZones, createLayer = (collection, zoneLabels)=>createZonesLayer(collection, zoneLabels) } = deps;
    let enabled = false;
    let destroyed = false;
    let listening = false;
    let requestId = 0;
    let timer = null;
    let controller = null;
    let layer = null;
    let snapshot = {
        state: 'idle',
        count: 0,
        truncated: false,
        retryAfterS: null
    };
    const emit = (next)=>{
        snapshot = {
            ...snapshot,
            ...next
        };
        if (!destroyed) {
            onChange(snapshot);
        }
    };
    const removeLayer = ()=>{
        if (layer) {
            layer.remove();
            layer = null;
        }
    };
    const cancelPending = ()=>{
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
        if (controller) {
            controller.abort();
            controller = null;
        }
        // Любой ответ с прежним id теперь считается опоздавшим.
        requestId++;
    };
    const onMapMove = ()=>{
        if (enabled && !destroyed) {
            schedule(debounceMs);
        }
    };
    const load = async ()=>{
        if (destroyed || !enabled) return;
        const id = ++requestId;
        const abort = new AbortController();
        controller = abort;
        emit({
            state: 'loading'
        });
        try {
            const result = await fetchZones(bboxFromMap(map), {
                locale,
                zoom: typeof map.getZoom === 'function' ? map.getZoom() : undefined,
                signal: abort.signal
            });
            // Опоздавший / отменённый ответ ничего не рисует.
            if (destroyed || !enabled || id !== requestId) return;
            removeLayer();
            if (result.state === 'ok' && result.featureCollection.features.length > 0) {
                layer = createLayer(result.featureCollection, labels);
                map.addLayer(layer);
            }
            emit({
                state: result.state,
                count: result.zones.length,
                truncated: result.truncated,
                retryAfterS: result.retryAfterS
            });
        } catch (e) {
            // Отмена по решению пользователя (закрыли панель, дёрнули карту) — молча.
            if (isAbortError(e)) return;
            if (destroyed || !enabled || id !== requestId) return;
            // Таймаут — это «данные недоступны», и это надо показать.
            if (isTimeoutError(e)) {
                removeLayer();
                emit({
                    state: 'unavailable',
                    count: 0,
                    truncated: false,
                    retryAfterS: null
                });
                return;
            }
            removeLayer();
            emit({
                state: 'unavailable',
                count: 0,
                truncated: false,
                retryAfterS: null
            });
        } finally{
            if (controller === abort) {
                controller = null;
            }
        }
    };
    function schedule(delayMs) {
        if (destroyed || !enabled) return;
        if (timer) {
            clearTimeout(timer);
        }
        // Новый запрос обесценивает предыдущий — и таймер, и уже летящий fetch.
        if (controller) {
            controller.abort();
            controller = null;
        }
        requestId++;
        timer = setTimeout(()=>{
            timer = null;
            void load();
        }, delayMs);
    }
    return {
        setEnabled (next) {
            if (destroyed || next === enabled) return;
            enabled = next;
            if (enabled) {
                if (!listening) {
                    map.on('moveend', onMapMove);
                    listening = true;
                }
                // Тумблер включили — грузим сразу, без дебаунса.
                schedule(0);
            } else {
                cancelPending();
                removeLayer();
                emit({
                    state: 'idle',
                    count: 0,
                    truncated: false,
                    retryAfterS: null
                });
            }
        },
        isEnabled () {
            return enabled;
        },
        reload () {
            schedule(debounceMs);
        },
        destroy () {
            if (destroyed) return;
            destroyed = true;
            enabled = false;
            cancelPending();
            removeLayer();
            if (listening) {
                map.off('moveend', onMapMove);
                listening = false;
            }
        },
        getSnapshot () {
            return snapshot;
        }
    };
}

/**
 * src/coords.ts — разбор координат.
 *
 * Windy отдаёт параметры роутера (`/plugin/spearo/:lat/:lon`) СТРОКАМИ, а
 * контекстное меню — числами. Панель обязана пережить и то, и другое, и мусор:
 * невалидное значение → null, а вызывающий падает на центр карты.
 */ /** Строка/число → координата в допустимом диапазоне, иначе null. */ function toCoord(value, limit) {
    if (typeof value === 'boolean' || value === null || value === undefined) {
        return null;
    }
    if (typeof value === 'string' && value.trim() === '') {
        return null;
    }
    const parsed = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(parsed) || Math.abs(parsed) > limit) {
        return null;
    }
    return parsed;
}
/** {lat, lon} из любых входных данных; null, если хоть одно значение невалидно. */ function parseLatLon(params) {
    const lat = toCoord(params?.lat, 90);
    const lon = toCoord(params?.lon, 180);
    if (lat === null || lon === null) {
        return null;
    }
    return {
        lat,
        lon
    };
}

/* src/plugin.svelte generated by Svelte v4.2.20 */

function add_css(target) {
	append_styles(target, "svelte-1tpynj", ".spearo.svelte-1tpynj{max-height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch}.spearo__lead.svelte-1tpynj{margin-top:8px;padding:10px 12px;border-radius:10px;background:rgba(255, 255, 255, 0.1)}.spearo__lead--muted.svelte-1tpynj{opacity:0.75}.spearo__lead-label.svelte-1tpynj{opacity:0.7;text-transform:uppercase;letter-spacing:0.04em}.spearo__lead-value.svelte-1tpynj{font-size:30px;line-height:1.2;font-weight:600}.spearo__lead-band.svelte-1tpynj{opacity:0.85}.spearo__days.svelte-1tpynj{display:flex;gap:6px;margin:10px 0;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}.spearo__days.svelte-1tpynj::-webkit-scrollbar{display:none}.spearo__day.svelte-1tpynj{flex:0 0 auto;min-width:52px;padding:5px 8px;border:1px solid rgba(255, 255, 255, 0.25);border-radius:8px;background:transparent;color:inherit;cursor:pointer;text-align:center;line-height:1.25}.spearo__day--active.svelte-1tpynj{background:rgba(255, 255, 255, 0.18);border-color:rgba(255, 255, 255, 0.55)}.spearo__day--today.svelte-1tpynj{border-color:rgba(126, 212, 255, 0.7)}.spearo__day--teaser.svelte-1tpynj{display:flex;align-items:center;min-width:auto;padding:5px 12px;border-style:dashed;border-color:rgba(126, 212, 255, 0.55);color:#7fd4ff;text-decoration:none;white-space:nowrap}.spearo__day--teaser.svelte-1tpynj:hover{background:rgba(126, 212, 255, 0.12)}.spearo__day-name.svelte-1tpynj{display:block;opacity:0.75;text-transform:capitalize}.spearo__day-date.svelte-1tpynj{display:block}.spearo__grid.svelte-1tpynj{display:grid;grid-template-columns:1fr 1fr;gap:8px}.spearo__metric.svelte-1tpynj{padding:8px 10px;border-radius:8px;background:rgba(255, 255, 255, 0.08)}.spearo__metric-label.svelte-1tpynj{opacity:0.7}.spearo__metric-value.svelte-1tpynj{font-size:18px;line-height:1.3}.spearo__metric-tide.svelte-1tpynj{line-height:1.35}.spearo__stale.svelte-1tpynj{margin-top:6px;padding:4px 8px;border-radius:6px;background:rgba(255, 214, 10, 0.2)}.spearo__safety.svelte-1tpynj{margin-top:10px;padding:8px 10px;background:rgba(255, 255, 255, 0.08)}.spearo__safety--good.svelte-1tpynj{background:rgba(52, 199, 89, 0.25)}.spearo__safety--fair.svelte-1tpynj{background:rgba(255, 214, 10, 0.25)}.spearo__safety--poor.svelte-1tpynj{background:rgba(255, 149, 0, 0.3)}.spearo__safety--unsafe.svelte-1tpynj{background:rgba(255, 59, 48, 0.35)}.spearo__cta.svelte-1tpynj{display:block;margin:14px 0 10px;text-align:center}.spearo__app.svelte-1tpynj{margin:4px 0 12px;padding:10px 12px;border-radius:10px;background:rgba(255, 255, 255, 0.07);border:1px solid rgba(255, 255, 255, 0.12)}.spearo__app-title.svelte-1tpynj{font-weight:600}.spearo__app-line.svelte-1tpynj{margin-top:2px;opacity:0.78;line-height:1.4}.spearo__app-links.svelte-1tpynj{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.spearo__app-badge.svelte-1tpynj{display:inline-block;padding:6px 12px;border-radius:8px;border:1px solid rgba(255, 255, 255, 0.35);color:inherit;text-decoration:none;font-weight:600}.spearo__app-badge.svelte-1tpynj:hover{background:rgba(255, 255, 255, 0.12)}.spearo__toggle.svelte-1tpynj{display:flex;align-items:center;gap:8px;margin-top:6px;cursor:pointer}.spearo__coords.svelte-1tpynj{margin-top:12px;opacity:0.65}.spearo__credit.svelte-1tpynj{margin-top:8px;opacity:0.6}");
}

function get_each_context(ctx, list, i) {
	const child_ctx = ctx.slice();
	child_ctx[43] = list[i];
	return child_ctx;
}

// (20:12) {:else}
function create_else_block_1(ctx) {
	let t_1_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3]?.visibilityM ?? null, /*t*/ ctx[14].unitM) + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t_1_value !== (t_1_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3]?.visibilityM ?? null, /*t*/ ctx[14].unitM) + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (18:31) 
function create_if_block_21(ctx) {
	let t_1_value = /*t*/ ctx[14].noData + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (16:12) {#if loading}
function create_if_block_20(ctx) {
	let t_1_value = /*t*/ ctx[14].loading + "";
	let t_1;

	return {
		c() {
			t_1 = text(t_1_value);
		},
		m(target, anchor) {
			insert(target, t_1, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(t_1);
			}
		}
	};
}

// (24:8) {#if !loading && !hasError && conditions?.visibilityLabel}
function create_if_block_19(ctx) {
	let div;
	let t_1_value = /*conditions*/ ctx[3].visibilityLabel + "";
	let t_1;

	return {
		c() {
			div = element("div");
			t_1 = text(t_1_value);
			attr(div, "class", "spearo__lead-band size-s svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t_1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t_1_value !== (t_1_value = /*conditions*/ ctx[3].visibilityLabel + "")) set_data(t_1, t_1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (27:8) {#if !loading && !hasError && conditions?.stale}
function create_if_block_18(ctx) {
	let div;
	let t0_value = /*t*/ ctx[14].stale + "";
	let t0;

	let t1_value = (/*conditions*/ ctx[3].staleReason
	? `: ${/*conditions*/ ctx[3].staleReason}`
	: '') + "";

	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(t1_value);
			attr(div, "class", "spearo__stale size-xxs svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t1_value !== (t1_value = (/*conditions*/ ctx[3].staleReason
			? `: ${/*conditions*/ ctx[3].staleReason}`
			: '') + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (36:8) {#each dayChips as chip}
function create_each_block(ctx) {
	let button;
	let span0;
	let t0_value = /*chip*/ ctx[43].weekday + "";
	let t0;
	let t1;
	let span1;
	let t2_value = /*chip*/ ctx[43].dayMonth + "";
	let t2;
	let button_title_value;
	let mounted;
	let dispose;

	function click_handler_1() {
		return /*click_handler_1*/ ctx[24](/*chip*/ ctx[43]);
	}

	return {
		c() {
			button = element("button");
			span0 = element("span");
			t0 = text(t0_value);
			t1 = space();
			span1 = element("span");
			t2 = text(t2_value);
			attr(span0, "class", "spearo__day-name size-xxs svelte-1tpynj");
			attr(span1, "class", "spearo__day-date size-xs svelte-1tpynj");
			attr(button, "type", "button");
			attr(button, "class", "spearo__day svelte-1tpynj");
			attr(button, "title", button_title_value = /*chip*/ ctx[43].dateISO ?? '');
			toggle_class(button, "spearo__day--active", /*day*/ ctx[2] === /*chip*/ ctx[43].offset);
			toggle_class(button, "spearo__day--today", /*chip*/ ctx[43].offset === 0);
		},
		m(target, anchor) {
			insert(target, button, anchor);
			append(button, span0);
			append(span0, t0);
			append(button, t1);
			append(button, span1);
			append(span1, t2);

			if (!mounted) {
				dispose = listen(button, "click", click_handler_1);
				mounted = true;
			}
		},
		p(new_ctx, dirty) {
			ctx = new_ctx;
			if (dirty[0] & /*dayChips*/ 2048 && t0_value !== (t0_value = /*chip*/ ctx[43].weekday + "")) set_data(t0, t0_value);
			if (dirty[0] & /*dayChips*/ 2048 && t2_value !== (t2_value = /*chip*/ ctx[43].dayMonth + "")) set_data(t2, t2_value);

			if (dirty[0] & /*dayChips*/ 2048 && button_title_value !== (button_title_value = /*chip*/ ctx[43].dateISO ?? '')) {
				attr(button, "title", button_title_value);
			}

			if (dirty[0] & /*day, dayChips*/ 2052) {
				toggle_class(button, "spearo__day--active", /*day*/ ctx[2] === /*chip*/ ctx[43].offset);
			}

			if (dirty[0] & /*dayChips*/ 2048) {
				toggle_class(button, "spearo__day--today", /*chip*/ ctx[43].offset === 0);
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

// (63:37) 
function create_if_block_12(ctx) {
	let div9;
	let div2;
	let div0;
	let t1;
	let div1;
	let t2_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].waveM, /*t*/ ctx[14].unitM) + "";
	let t2;
	let t3;
	let t4;
	let div5;
	let div3;
	let t6;
	let div4;
	let t7_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].windMs, /*t*/ ctx[14].unitMs) + "";
	let t7;
	let t8;
	let t9;
	let div8;
	let div6;
	let t11;
	let div7;
	let t12_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].waterTempC, '°C') + "";
	let t12;
	let t13;
	let t14;
	let div10;
	let b;
	let t17;
	let t18_value = (/*conditions*/ ctx[3].safety.text || /*t*/ ctx[14].noData) + "";
	let t18;
	let t19;
	let if_block3_anchor;
	let if_block0 = /*conditions*/ ctx[3].wavePeriodS && create_if_block_17(ctx);
	let if_block1 = /*conditions*/ ctx[3].windDirDeg !== null && create_if_block_16(ctx);
	let if_block2 = /*conditions*/ ctx[3].tideText && create_if_block_15(ctx);
	let if_block3 = /*conditions*/ ctx[3].noTake?.inside && create_if_block_13(ctx);

	return {
		c() {
			div9 = element("div");
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[14].wave}`;
			t1 = space();
			div1 = element("div");
			t2 = text(t2_value);
			t3 = space();
			if (if_block0) if_block0.c();
			t4 = space();
			div5 = element("div");
			div3 = element("div");
			div3.textContent = `${/*t*/ ctx[14].wind}`;
			t6 = space();
			div4 = element("div");
			t7 = text(t7_value);
			t8 = space();
			if (if_block1) if_block1.c();
			t9 = space();
			div8 = element("div");
			div6 = element("div");
			div6.textContent = `${/*t*/ ctx[14].waterTemp}`;
			t11 = space();
			div7 = element("div");
			t12 = text(t12_value);
			t13 = space();
			if (if_block2) if_block2.c();
			t14 = space();
			div10 = element("div");
			b = element("b");
			b.textContent = `${/*t*/ ctx[14].safety}:`;
			t17 = space();
			t18 = text(t18_value);
			t19 = space();
			if (if_block3) if_block3.c();
			if_block3_anchor = empty();
			attr(div0, "class", "spearo__metric-label size-xs svelte-1tpynj");
			attr(div1, "class", "spearo__metric-value svelte-1tpynj");
			attr(div2, "class", "spearo__metric svelte-1tpynj");
			attr(div3, "class", "spearo__metric-label size-xs svelte-1tpynj");
			attr(div4, "class", "spearo__metric-value svelte-1tpynj");
			attr(div5, "class", "spearo__metric svelte-1tpynj");
			attr(div6, "class", "spearo__metric-label size-xs svelte-1tpynj");
			attr(div7, "class", "spearo__metric-value svelte-1tpynj");
			attr(div8, "class", "spearo__metric svelte-1tpynj");
			attr(div9, "class", "spearo__grid svelte-1tpynj");
			attr(div10, "class", "rounded-box spearo__safety size-s svelte-1tpynj");
			toggle_class(div10, "spearo__safety--good", /*conditions*/ ctx[3].safety.level === 'good');
			toggle_class(div10, "spearo__safety--fair", /*conditions*/ ctx[3].safety.level === 'fair');
			toggle_class(div10, "spearo__safety--poor", /*conditions*/ ctx[3].safety.level === 'poor');
			toggle_class(div10, "spearo__safety--unsafe", /*conditions*/ ctx[3].safety.level === 'unsafe');
		},
		m(target, anchor) {
			insert(target, div9, anchor);
			append(div9, div2);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
			append(div1, t2);
			append(div2, t3);
			if (if_block0) if_block0.m(div2, null);
			append(div9, t4);
			append(div9, div5);
			append(div5, div3);
			append(div5, t6);
			append(div5, div4);
			append(div4, t7);
			append(div5, t8);
			if (if_block1) if_block1.m(div5, null);
			append(div9, t9);
			append(div9, div8);
			append(div8, div6);
			append(div8, t11);
			append(div8, div7);
			append(div7, t12);
			append(div9, t13);
			if (if_block2) if_block2.m(div9, null);
			insert(target, t14, anchor);
			insert(target, div10, anchor);
			append(div10, b);
			append(div10, t17);
			append(div10, t18);
			insert(target, t19, anchor);
			if (if_block3) if_block3.m(target, anchor);
			insert(target, if_block3_anchor, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t2_value !== (t2_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].waveM, /*t*/ ctx[14].unitM) + "")) set_data(t2, t2_value);

			if (/*conditions*/ ctx[3].wavePeriodS) {
				if (if_block0) {
					if_block0.p(ctx, dirty);
				} else {
					if_block0 = create_if_block_17(ctx);
					if_block0.c();
					if_block0.m(div2, null);
				}
			} else if (if_block0) {
				if_block0.d(1);
				if_block0 = null;
			}

			if (dirty[0] & /*conditions*/ 8 && t7_value !== (t7_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].windMs, /*t*/ ctx[14].unitMs) + "")) set_data(t7, t7_value);

			if (/*conditions*/ ctx[3].windDirDeg !== null) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_16(ctx);
					if_block1.c();
					if_block1.m(div5, null);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (dirty[0] & /*conditions*/ 8 && t12_value !== (t12_value = /*fmt*/ ctx[19](/*conditions*/ ctx[3].waterTempC, '°C') + "")) set_data(t12, t12_value);

			if (/*conditions*/ ctx[3].tideText) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_15(ctx);
					if_block2.c();
					if_block2.m(div9, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*conditions*/ 8 && t18_value !== (t18_value = (/*conditions*/ ctx[3].safety.text || /*t*/ ctx[14].noData) + "")) set_data(t18, t18_value);

			if (dirty[0] & /*conditions*/ 8) {
				toggle_class(div10, "spearo__safety--good", /*conditions*/ ctx[3].safety.level === 'good');
			}

			if (dirty[0] & /*conditions*/ 8) {
				toggle_class(div10, "spearo__safety--fair", /*conditions*/ ctx[3].safety.level === 'fair');
			}

			if (dirty[0] & /*conditions*/ 8) {
				toggle_class(div10, "spearo__safety--poor", /*conditions*/ ctx[3].safety.level === 'poor');
			}

			if (dirty[0] & /*conditions*/ 8) {
				toggle_class(div10, "spearo__safety--unsafe", /*conditions*/ ctx[3].safety.level === 'unsafe');
			}

			if (/*conditions*/ ctx[3].noTake?.inside) {
				if (if_block3) {
					if_block3.p(ctx, dirty);
				} else {
					if_block3 = create_if_block_13(ctx);
					if_block3.c();
					if_block3.m(if_block3_anchor.parentNode, if_block3_anchor);
				}
			} else if (if_block3) {
				if_block3.d(1);
				if_block3 = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div9);
				detach(t14);
				detach(div10);
				detach(t19);
				detach(if_block3_anchor);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
			if (if_block2) if_block2.d();
			if (if_block3) if_block3.d(detaching);
		}
	};
}

// (59:4) {#if hasError}
function create_if_block_11(ctx) {
	let div;
	let t0_value = /*t*/ ctx[14].error + "";
	let t0;

	let t1_value = ((/*conditions*/ ctx[3]?.retryAfterS)
	? ` (${/*t*/ ctx[14].zonesRetryIn} ${/*conditions*/ ctx[3].retryAfterS} s)`
	: '') + "";

	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(t1_value);
			attr(div, "class", "rounded-box bg-red fg-white size-s");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t1_value !== (t1_value = ((/*conditions*/ ctx[3]?.retryAfterS)
			? ` (${/*t*/ ctx[14].zonesRetryIn} ${/*conditions*/ ctx[3].retryAfterS} s)`
			: '') + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (68:16) {#if conditions.wavePeriodS}
function create_if_block_17(ctx) {
	let div;
	let t0_value = /*conditions*/ ctx[3].wavePeriodS + "";
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(" s");
			attr(div, "class", "size-xs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t0_value !== (t0_value = /*conditions*/ ctx[3].wavePeriodS + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (75:16) {#if conditions.windDirDeg !== null}
function create_if_block_16(ctx) {
	let div;
	let t0_value = /*conditions*/ ctx[3].windDirDeg + "";
	let t0;
	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text("°");
			attr(div, "class", "size-xs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t0_value !== (t0_value = /*conditions*/ ctx[3].windDirDeg + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (83:12) {#if conditions.tideText}
function create_if_block_15(ctx) {
	let div2;
	let div0;
	let t1;
	let div1;
	let t2_value = /*conditions*/ ctx[3].tideText + "";
	let t2;

	return {
		c() {
			div2 = element("div");
			div0 = element("div");
			div0.textContent = `${/*t*/ ctx[14].tide}`;
			t1 = space();
			div1 = element("div");
			t2 = text(t2_value);
			attr(div0, "class", "spearo__metric-label size-xs svelte-1tpynj");
			attr(div1, "class", "spearo__metric-tide size-s svelte-1tpynj");
			attr(div2, "class", "spearo__metric svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div2, anchor);
			append(div2, div0);
			append(div2, t1);
			append(div2, div1);
			append(div1, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t2_value !== (t2_value = /*conditions*/ ctx[3].tideText + "")) set_data(t2, t2_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div2);
			}
		}
	};
}

// (101:8) {#if conditions.noTake?.inside}
function create_if_block_13(ctx) {
	let div;
	let t0_value = /*t*/ ctx[14].insideZone + "";
	let t0;
	let t1;
	let if_block = /*conditions*/ ctx[3].noTake.actUrl && create_if_block_14(ctx);

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			if (if_block) if_block.c();
			attr(div, "class", "rounded-box spearo__safety spearo__safety--unsafe size-s svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			if (if_block) if_block.m(div, null);
		},
		p(ctx, dirty) {
			if (/*conditions*/ ctx[3].noTake.actUrl) {
				if (if_block) {
					if_block.p(ctx, dirty);
				} else {
					if_block = create_if_block_14(ctx);
					if_block.c();
					if_block.m(div, null);
				}
			} else if (if_block) {
				if_block.d(1);
				if_block = null;
			}
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}

			if (if_block) if_block.d();
		}
	};
}

// (104:16) {#if conditions.noTake.actUrl}
function create_if_block_14(ctx) {
	let t0;
	let a;
	let t1_value = /*t*/ ctx[14].actLink + "";
	let t1;
	let a_href_value;

	return {
		c() {
			t0 = text("· ");
			a = element("a");
			t1 = text(t1_value);
			attr(a, "class", "clickable dotted");
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(a, "href", a_href_value = withUtm(/*conditions*/ ctx[3].noTake.actUrl));
		},
		m(target, anchor) {
			insert(target, t0, anchor);
			insert(target, a, anchor);
			append(a, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && a_href_value !== (a_href_value = withUtm(/*conditions*/ ctx[3].noTake.actUrl))) {
				attr(a, "href", a_href_value);
			}
		},
		d(detaching) {
			if (detaching) {
				detach(t0);
				detach(a);
			}
		}
	};
}

// (116:4) {#if appPlayUrl || appStoreLink}
function create_if_block_8(ctx) {
	let div3;
	let div0;
	let t1;
	let div1;
	let t3;
	let div2;
	let t4;
	let if_block0 = /*appStoreLink*/ ctx[18] && create_if_block_10(ctx);
	let if_block1 = /*appPlayUrl*/ ctx[17] && create_if_block_9(ctx);

	return {
		c() {
			div3 = element("div");
			div0 = element("div");
			div0.textContent = `${/*app*/ ctx[16].title}`;
			t1 = space();
			div1 = element("div");
			div1.textContent = `${/*app*/ ctx[16].line}`;
			t3 = space();
			div2 = element("div");
			if (if_block0) if_block0.c();
			t4 = space();
			if (if_block1) if_block1.c();
			attr(div0, "class", "spearo__app-title size-s svelte-1tpynj");
			attr(div1, "class", "spearo__app-line size-xs svelte-1tpynj");
			attr(div2, "class", "spearo__app-links svelte-1tpynj");
			attr(div3, "class", "spearo__app svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div3, anchor);
			append(div3, div0);
			append(div3, t1);
			append(div3, div1);
			append(div3, t3);
			append(div3, div2);
			if (if_block0) if_block0.m(div2, null);
			append(div2, t4);
			if (if_block1) if_block1.m(div2, null);
		},
		p(ctx, dirty) {
			if (/*appStoreLink*/ ctx[18]) if_block0.p(ctx, dirty);
			if (/*appPlayUrl*/ ctx[17]) if_block1.p(ctx, dirty);
		},
		d(detaching) {
			if (detaching) {
				detach(div3);
			}

			if (if_block0) if_block0.d();
			if (if_block1) if_block1.d();
		}
	};
}

// (121:16) {#if appStoreLink}
function create_if_block_10(ctx) {
	let a;
	let t_1_value = /*app*/ ctx[16].appStore + "";
	let t_1;

	return {
		c() {
			a = element("a");
			t_1 = text(t_1_value);
			attr(a, "class", "spearo__app-badge size-xs svelte-1tpynj");
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(a, "href", /*appStoreLink*/ ctx[18]);
		},
		m(target, anchor) {
			insert(target, a, anchor);
			append(a, t_1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(a);
			}
		}
	};
}

// (125:16) {#if appPlayUrl}
function create_if_block_9(ctx) {
	let a;
	let t_1_value = /*app*/ ctx[16].googlePlay + "";
	let t_1;

	return {
		c() {
			a = element("a");
			t_1 = text(t_1_value);
			attr(a, "class", "spearo__app-badge size-xs svelte-1tpynj");
			attr(a, "target", "_blank");
			attr(a, "rel", "noopener noreferrer");
			attr(a, "href", /*appPlayUrl*/ ctx[17]);
		},
		m(target, anchor) {
			insert(target, a, anchor);
			append(a, t_1);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(a);
			}
		}
	};
}

// (137:4) {#if showZones}
function create_if_block_2(ctx) {
	let if_block_anchor;

	function select_block_type_2(ctx, dirty) {
		if (/*zones*/ ctx[6].state === 'loading') return create_if_block_3;
		if (/*zones*/ ctx[6].state === 'zoom_in') return create_if_block_4;
		if (/*zones*/ ctx[6].state === 'unavailable') return create_if_block_5;
		if (/*zones*/ ctx[6].truncated) return create_if_block_6;
		if (/*zones*/ ctx[6].count === 0) return create_if_block_7;
		return create_else_block;
	}

	let current_block_type = select_block_type_2(ctx);
	let if_block = current_block_type(ctx);

	return {
		c() {
			if_block.c();
			if_block_anchor = empty();
		},
		m(target, anchor) {
			if_block.m(target, anchor);
			insert(target, if_block_anchor, anchor);
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type_2(ctx)) && if_block) {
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
		d(detaching) {
			if (detaching) {
				detach(if_block_anchor);
			}

			if_block.d(detaching);
		}
	};
}

// (150:8) {:else}
function create_else_block(ctx) {
	let div;
	let t0_value = /*zones*/ ctx[6].count + "";
	let t0;
	let t1;
	let t2_value = /*t*/ ctx[14].zonesUnit + "";
	let t2;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = space();
			t2 = text(t2_value);
			attr(div, "class", "size-xs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
			append(div, t2);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*zones*/ 64 && t0_value !== (t0_value = /*zones*/ ctx[6].count + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (148:36) 
function create_if_block_7(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = `${/*t*/ ctx[14].zonesEmpty}`;
			attr(div, "class", "size-xs");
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

// (146:34) 
function create_if_block_6(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = `${/*t*/ ctx[14].zonesTruncated}`;
			attr(div, "class", "size-xs");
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

// (142:48) 
function create_if_block_5(ctx) {
	let div;
	let t0_value = /*t*/ ctx[14].zonesUnavailable + "";
	let t0;

	let t1_value = (/*zones*/ ctx[6].retryAfterS
	? ` (${/*t*/ ctx[14].zonesRetryIn} ${/*zones*/ ctx[6].retryAfterS} s)`
	: '') + "";

	let t1;

	return {
		c() {
			div = element("div");
			t0 = text(t0_value);
			t1 = text(t1_value);
			attr(div, "class", "size-xs");
		},
		m(target, anchor) {
			insert(target, div, anchor);
			append(div, t0);
			append(div, t1);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*zones*/ 64 && t1_value !== (t1_value = (/*zones*/ ctx[6].retryAfterS
			? ` (${/*t*/ ctx[14].zonesRetryIn} ${/*zones*/ ctx[6].retryAfterS} s)`
			: '') + "")) set_data(t1, t1_value);
		},
		d(detaching) {
			if (detaching) {
				detach(div);
			}
		}
	};
}

// (140:44) 
function create_if_block_4(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = `${/*t*/ ctx[14].zonesBboxTooLarge}`;
			attr(div, "class", "size-xs");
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

// (138:8) {#if zones.state === 'loading'}
function create_if_block_3(ctx) {
	let div;

	return {
		c() {
			div = element("div");
			div.textContent = `${/*t*/ ctx[14].zonesLoading}`;
			attr(div, "class", "size-xs");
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

// (156:8) {#if conditions?.city}
function create_if_block_1(ctx) {
	let b;
	let t0_value = /*conditions*/ ctx[3].city.name + "";
	let t0;
	let t1;

	return {
		c() {
			b = element("b");
			t0 = text(t0_value);
			t1 = text(" ·");
		},
		m(target, anchor) {
			insert(target, b, anchor);
			append(b, t0);
			insert(target, t1, anchor);
		},
		p(ctx, dirty) {
			if (dirty[0] & /*conditions*/ 8 && t0_value !== (t0_value = /*conditions*/ ctx[3].city.name + "")) set_data(t0, t0_value);
		},
		d(detaching) {
			if (detaching) {
				detach(b);
				detach(t1);
			}
		}
	};
}

// (160:8) {#if mock}
function create_if_block(ctx) {
	let span;

	return {
		c() {
			span = element("span");
			span.textContent = `${/*t*/ ctx[14].mockBadge}`;
			attr(span, "class", "badge bg-red fg-white size-xxs");
		},
		m(target, anchor) {
			insert(target, span, anchor);
		},
		p: noop,
		d(detaching) {
			if (detaching) {
				detach(span);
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
	let div4;
	let div2;
	let t5;
	let div3;
	let t6;
	let t7;
	let t8;
	let div5;
	let t9;
	let a0;
	let t10;
	let t11;
	let t12;
	let a1;
	let t13_value = /*t*/ ctx[14].openOnSpearo + "";
	let t13;
	let t14;
	let t15;
	let label;
	let input;
	let t16;
	let span;
	let t18;
	let t19;
	let div6;
	let t20;
	let t21_value = /*lat*/ ctx[0].toFixed(3) + "";
	let t21;
	let t22;
	let t23_value = /*lon*/ ctx[1].toFixed(3) + "";
	let t23;
	let t24;
	let t25_value = /*t*/ ctx[14].clickHint + "";
	let t25;
	let t26;
	let t27;
	let div7;
	let t28;
	let a2;
	let t29_value = (/*conditions*/ ctx[3]?.attribution?.provider ?? 'spearo.app') + "";
	let t29;
	let mounted;
	let dispose;

	function select_block_type(ctx, dirty) {
		if (/*loading*/ ctx[4]) return create_if_block_20;
		if (/*hasError*/ ctx[12]) return create_if_block_21;
		return create_else_block_1;
	}

	let current_block_type = select_block_type(ctx);
	let if_block0 = current_block_type(ctx);
	let if_block1 = !/*loading*/ ctx[4] && !/*hasError*/ ctx[12] && /*conditions*/ ctx[3]?.visibilityLabel && create_if_block_19(ctx);
	let if_block2 = !/*loading*/ ctx[4] && !/*hasError*/ ctx[12] && /*conditions*/ ctx[3]?.stale && create_if_block_18(ctx);
	let each_value = ensure_array_like(/*dayChips*/ ctx[11]);
	let each_blocks = [];

	for (let i = 0; i < each_value.length; i += 1) {
		each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
	}

	function select_block_type_1(ctx, dirty) {
		if (/*hasError*/ ctx[12]) return create_if_block_11;
		if (/*conditions*/ ctx[3] && !/*loading*/ ctx[4]) return create_if_block_12;
	}

	let current_block_type_1 = select_block_type_1(ctx);
	let if_block3 = current_block_type_1 && current_block_type_1(ctx);
	let if_block4 = (/*appPlayUrl*/ ctx[17] || /*appStoreLink*/ ctx[18]) && create_if_block_8(ctx);
	let if_block5 = /*showZones*/ ctx[5] && create_if_block_2(ctx);
	let if_block6 = /*conditions*/ ctx[3]?.city && create_if_block_1(ctx);
	let if_block7 = /*mock*/ ctx[15] && create_if_block(ctx);

	return {
		c() {
			div0 = element("div");
			div0.textContent = `${/*title*/ ctx[13]}`;
			t1 = space();
			section = element("section");
			div1 = element("div");
			div1.textContent = `${/*title*/ ctx[13]}`;
			t3 = space();
			div4 = element("div");
			div2 = element("div");
			div2.textContent = `${/*t*/ ctx[14].visibility}`;
			t5 = space();
			div3 = element("div");
			if_block0.c();
			t6 = space();
			if (if_block1) if_block1.c();
			t7 = space();
			if (if_block2) if_block2.c();
			t8 = space();
			div5 = element("div");

			for (let i = 0; i < each_blocks.length; i += 1) {
				each_blocks[i].c();
			}

			t9 = space();
			a0 = element("a");
			t10 = text(/*teaserLabel*/ ctx[10]);
			t11 = space();
			if (if_block3) if_block3.c();
			t12 = space();
			a1 = element("a");
			t13 = text(t13_value);
			t14 = space();
			if (if_block4) if_block4.c();
			t15 = space();
			label = element("label");
			input = element("input");
			t16 = space();
			span = element("span");
			span.textContent = `${/*t*/ ctx[14].showZones}`;
			t18 = space();
			if (if_block5) if_block5.c();
			t19 = space();
			div6 = element("div");
			if (if_block6) if_block6.c();
			t20 = space();
			t21 = text(t21_value);
			t22 = text(", ");
			t23 = text(t23_value);
			t24 = text(" · ");
			t25 = text(t25_value);
			t26 = space();
			if (if_block7) if_block7.c();
			t27 = space();
			div7 = element("div");
			t28 = text("Data by ");
			a2 = element("a");
			t29 = text(t29_value);
			attr(div0, "class", "plugin__mobile-header");
			attr(div1, "class", "plugin__title plugin__title--chevron-back");
			attr(div2, "class", "spearo__lead-label size-xs svelte-1tpynj");
			attr(div3, "class", "spearo__lead-value svelte-1tpynj");
			attr(div4, "class", "spearo__lead svelte-1tpynj");
			toggle_class(div4, "spearo__lead--muted", /*loading*/ ctx[4] || /*hasError*/ ctx[12]);
			attr(a0, "class", "spearo__day spearo__day--teaser size-xs svelte-1tpynj");
			attr(a0, "target", "_blank");
			attr(a0, "rel", "noopener noreferrer");
			attr(a0, "href", /*teaserUrl*/ ctx[9]);
			attr(div5, "class", "spearo__days svelte-1tpynj");
			attr(a1, "class", "button button--variant spearo__cta svelte-1tpynj");
			attr(a1, "target", "_blank");
			attr(a1, "rel", "noopener noreferrer");
			attr(a1, "href", /*forecastUrl*/ ctx[8]);
			attr(input, "type", "checkbox");
			input.checked = /*showZones*/ ctx[5];
			attr(label, "class", "spearo__toggle size-s svelte-1tpynj");
			attr(div6, "class", "spearo__coords size-xxs svelte-1tpynj");
			attr(a2, "class", "clickable dotted");
			attr(a2, "target", "_blank");
			attr(a2, "rel", "noopener noreferrer");
			attr(a2, "href", /*attributionUrl*/ ctx[7]);
			attr(div7, "class", "spearo__credit size-xxs svelte-1tpynj");
			attr(section, "class", "plugin__content spearo svelte-1tpynj");
		},
		m(target, anchor) {
			insert(target, div0, anchor);
			insert(target, t1, anchor);
			insert(target, section, anchor);
			append(section, div1);
			append(section, t3);
			append(section, div4);
			append(div4, div2);
			append(div4, t5);
			append(div4, div3);
			if_block0.m(div3, null);
			append(div4, t6);
			if (if_block1) if_block1.m(div4, null);
			append(div4, t7);
			if (if_block2) if_block2.m(div4, null);
			append(section, t8);
			append(section, div5);

			for (let i = 0; i < each_blocks.length; i += 1) {
				if (each_blocks[i]) {
					each_blocks[i].m(div5, null);
				}
			}

			append(div5, t9);
			append(div5, a0);
			append(a0, t10);
			append(section, t11);
			if (if_block3) if_block3.m(section, null);
			append(section, t12);
			append(section, a1);
			append(a1, t13);
			append(section, t14);
			if (if_block4) if_block4.m(section, null);
			append(section, t15);
			append(section, label);
			append(label, input);
			append(label, t16);
			append(label, span);
			append(section, t18);
			if (if_block5) if_block5.m(section, null);
			append(section, t19);
			append(section, div6);
			if (if_block6) if_block6.m(div6, null);
			append(div6, t20);
			append(div6, t21);
			append(div6, t22);
			append(div6, t23);
			append(div6, t24);
			append(div6, t25);
			append(div6, t26);
			if (if_block7) if_block7.m(div6, null);
			append(section, t27);
			append(section, div7);
			append(div7, t28);
			append(div7, a2);
			append(a2, t29);

			if (!mounted) {
				dispose = [
					listen(div1, "click", /*click_handler*/ ctx[23]),
					listen(input, "change", /*onZonesToggle*/ ctx[20])
				];

				mounted = true;
			}
		},
		p(ctx, dirty) {
			if (current_block_type === (current_block_type = select_block_type(ctx)) && if_block0) {
				if_block0.p(ctx, dirty);
			} else {
				if_block0.d(1);
				if_block0 = current_block_type(ctx);

				if (if_block0) {
					if_block0.c();
					if_block0.m(div3, null);
				}
			}

			if (!/*loading*/ ctx[4] && !/*hasError*/ ctx[12] && /*conditions*/ ctx[3]?.visibilityLabel) {
				if (if_block1) {
					if_block1.p(ctx, dirty);
				} else {
					if_block1 = create_if_block_19(ctx);
					if_block1.c();
					if_block1.m(div4, t7);
				}
			} else if (if_block1) {
				if_block1.d(1);
				if_block1 = null;
			}

			if (!/*loading*/ ctx[4] && !/*hasError*/ ctx[12] && /*conditions*/ ctx[3]?.stale) {
				if (if_block2) {
					if_block2.p(ctx, dirty);
				} else {
					if_block2 = create_if_block_18(ctx);
					if_block2.c();
					if_block2.m(div4, null);
				}
			} else if (if_block2) {
				if_block2.d(1);
				if_block2 = null;
			}

			if (dirty[0] & /*loading, hasError*/ 4112) {
				toggle_class(div4, "spearo__lead--muted", /*loading*/ ctx[4] || /*hasError*/ ctx[12]);
			}

			if (dirty[0] & /*dayChips, day*/ 2052) {
				each_value = ensure_array_like(/*dayChips*/ ctx[11]);
				let i;

				for (i = 0; i < each_value.length; i += 1) {
					const child_ctx = get_each_context(ctx, each_value, i);

					if (each_blocks[i]) {
						each_blocks[i].p(child_ctx, dirty);
					} else {
						each_blocks[i] = create_each_block(child_ctx);
						each_blocks[i].c();
						each_blocks[i].m(div5, t9);
					}
				}

				for (; i < each_blocks.length; i += 1) {
					each_blocks[i].d(1);
				}

				each_blocks.length = each_value.length;
			}

			if (dirty[0] & /*teaserLabel*/ 1024) set_data(t10, /*teaserLabel*/ ctx[10]);

			if (dirty[0] & /*teaserUrl*/ 512) {
				attr(a0, "href", /*teaserUrl*/ ctx[9]);
			}

			if (current_block_type_1 === (current_block_type_1 = select_block_type_1(ctx)) && if_block3) {
				if_block3.p(ctx, dirty);
			} else {
				if (if_block3) if_block3.d(1);
				if_block3 = current_block_type_1 && current_block_type_1(ctx);

				if (if_block3) {
					if_block3.c();
					if_block3.m(section, t12);
				}
			}

			if (dirty[0] & /*forecastUrl*/ 256) {
				attr(a1, "href", /*forecastUrl*/ ctx[8]);
			}

			if (/*appPlayUrl*/ ctx[17] || /*appStoreLink*/ ctx[18]) if_block4.p(ctx, dirty);

			if (dirty[0] & /*showZones*/ 32) {
				input.checked = /*showZones*/ ctx[5];
			}

			if (/*showZones*/ ctx[5]) {
				if (if_block5) {
					if_block5.p(ctx, dirty);
				} else {
					if_block5 = create_if_block_2(ctx);
					if_block5.c();
					if_block5.m(section, t19);
				}
			} else if (if_block5) {
				if_block5.d(1);
				if_block5 = null;
			}

			if (/*conditions*/ ctx[3]?.city) {
				if (if_block6) {
					if_block6.p(ctx, dirty);
				} else {
					if_block6 = create_if_block_1(ctx);
					if_block6.c();
					if_block6.m(div6, t20);
				}
			} else if (if_block6) {
				if_block6.d(1);
				if_block6 = null;
			}

			if (dirty[0] & /*lat*/ 1 && t21_value !== (t21_value = /*lat*/ ctx[0].toFixed(3) + "")) set_data(t21, t21_value);
			if (dirty[0] & /*lon*/ 2 && t23_value !== (t23_value = /*lon*/ ctx[1].toFixed(3) + "")) set_data(t23, t23_value);
			if (/*mock*/ ctx[15]) if_block7.p(ctx, dirty);
			if (dirty[0] & /*conditions*/ 8 && t29_value !== (t29_value = (/*conditions*/ ctx[3]?.attribution?.provider ?? 'spearo.app') + "")) set_data(t29, t29_value);

			if (dirty[0] & /*attributionUrl*/ 128) {
				attr(a2, "href", /*attributionUrl*/ ctx[7]);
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
			destroy_each(each_blocks, detaching);

			if (if_block3) {
				if_block3.d();
			}

			if (if_block4) if_block4.d();
			if (if_block5) if_block5.d();
			if (if_block6) if_block6.d();
			if (if_block7) if_block7.d();
			mounted = false;
			run_all(dispose);
		}
	};
}

function deviceTodayISO() {
	const d = new Date();
	const pad = n => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function instance($$self, $$props, $$invalidate) {
	let hasError;
	let dayChips;
	let teaserLabel;
	let teaserUrl;
	let forecastUrl;
	let attributionUrl;
	const { name, title } = config;

	const windyLang = (() => {
		try {
			return store.get('usedLang') ?? null;
		} catch {
			return null;
		}
	})();

	const locale = detectLocale(windyLang);
	const t = strings(locale);
	const mock = isMockMode();
	const zoneLabels = t.zone;
	const app = appCardStrings(locale);
	const appPlayUrl = playStoreUrl();
	const appStoreLink = appStoreUrl();
	let lat = 38.44;
	let lon = -9.1;
	let day = 0;
	let conditions = null;
	let loading = false;
	let error = false;
	let showZones = true;

	let zones = {
		state: 'idle',
		count: 0,
		truncated: false,
		retryAfterS: null
	};

	let conditionsToken = 0;
	let conditionsAbort = null;
	let conditionsKey = '';
	let destroyed = false;
	let zonesController = null;
	let unsubscribeInvalidation = null;
	const fmt = (value, unit) => value === null ? t.noData : `${value} ${unit}`;
	const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });

	const dayMonthFmt = new Intl.DateTimeFormat(locale,
	{
			day: '2-digit',
			month: '2-digit',
			timeZone: 'UTC'
		});

	function buildChips(current) {
		const base = current?.locationToday ?? deviceTodayISO();
		const available = new Set(current?.availableDates ?? []);
		const known = available.size > 0;
		const chips = [];

		for (let offset = 0; offset < DAYS_REQUESTED; offset++) {
			const dateISO = addDaysISO(base, offset);
			if (!dateISO) continue;
			if (known && !available.has(dateISO)) continue;
			if (!known && offset > 0) continue;
			const stamp = new Date(`${dateISO}T12:00:00Z`);

			chips.push({
				offset,
				dateISO,
				weekday: weekdayFmt.format(stamp),
				dayMonth: dayMonthFmt.format(stamp),
				available: true
			});
		}

		return chips;
	}

	const teaserDays = FULL_HORIZON_DAYS - DAYS_REQUESTED;
	const spearoHomeUrl = spearoForecastUrl(null, locale);

	async function loadConditions(nextLat, nextLon, nextDay) {
		if (destroyed) return;
		const key = `${nextLat.toFixed(4)}|${nextLon.toFixed(4)}`;

		if (key !== conditionsKey) {
			conditionsAbort?.abort();
			conditionsAbort = new AbortController();
			conditionsKey = key;
		}

		const abort = conditionsAbort ?? (conditionsAbort = new AbortController());
		const token = ++conditionsToken;
		$$invalidate(4, loading = true);
		$$invalidate(22, error = false);

		try {
			const result = await getConditions(nextLat, nextLon, nextDay, { locale, signal: abort.signal });
			if (destroyed || token !== conditionsToken) return;
			$$invalidate(3, conditions = result);
		} catch(e) {
			if (isAbortError(e) && !isTimeoutError(e)) return;
			if (destroyed || token !== conditionsToken) return;
			$$invalidate(3, conditions = null);
			$$invalidate(22, error = true);
		} finally {
			if (!destroyed && token === conditionsToken) {
				$$invalidate(4, loading = false);
			}
		}
	}

	function onZonesToggle(event) {
		$$invalidate(5, showZones = event.currentTarget.checked);
		zonesController?.setEnabled(showZones);
	}

	const setLocation = latLon => {
		const parsed = parseLatLon(latLon);

		if (!parsed) {
			return false;
		}

		$$invalidate(0, lat = parsed.lat);
		$$invalidate(1, lon = parsed.lon);
		return true;
	};

	const onSingleclick = latLon => setLocation(latLon);

	const onopen = params => {
		if (params && setLocation({ lat: params.lat, lon: params.lon })) {
			return;
		}

		try {
			const center = map.getCenter();

			if (setLocation({ lat: center.lat, lon: center.lng })) {
				return;
			}
		} catch {
			
		}

		setLocation(getMyLatestPos());
	};

	onMount(() => {
		singleclick.on(name, onSingleclick);

		unsubscribeInvalidation = onConditionsInvalidated(() => {
			if (!destroyed) {
				void loadConditions(lat, lon, day);
			}
		});

		zonesController = createZonesController({
			map,
			labels: zoneLabels,
			locale,
			onChange: snapshot => {
				if (!destroyed) {
					$$invalidate(6, zones = snapshot);
				}
			}
		});

		zonesController.setEnabled(showZones);
	});

	onDestroy(() => {
		destroyed = true;
		conditionsToken++;
		conditionsAbort?.abort();
		conditionsAbort = null;
		conditionsKey = '';
		singleclick.off(name, onSingleclick);
		unsubscribeInvalidation?.();
		unsubscribeInvalidation = null;
		zonesController?.destroy();
		zonesController = null;
		clearConditionsCache();
	});

	const click_handler = () => bcast.emit('rqstOpen', 'menu');
	const click_handler_1 = chip => $$invalidate(2, day = chip.offset);

	$$self.$$.update = () => {
		if ($$self.$$.dirty[0] & /*error, conditions*/ 4194312) {
			$$invalidate(12, hasError = error || conditions?.ok === false);
		}

		if ($$self.$$.dirty[0] & /*conditions*/ 8) {
			$$invalidate(11, dayChips = buildChips(conditions));
		}

		if ($$self.$$.dirty[0] & /*conditions*/ 8) {
			$$invalidate(9, teaserUrl = withCampaign(conditions?.ctaUrl ?? spearoForecastUrl(conditions?.city?.slug ?? null, locale), DAYS_TEASER_CAMPAIGN));
		}

		if ($$self.$$.dirty[0] & /*conditions, day*/ 12) {
			if (conditions?.availableDates?.length && day > 0) {
				const selected = addDaysISO(conditions.locationToday ?? deviceTodayISO(), day);

				if (!selected || !conditions.availableDates.includes(selected)) {
					$$invalidate(2, day = 0);
				}
			}
		}

		if ($$self.$$.dirty[0] & /*conditions*/ 8) {
			$$invalidate(8, forecastUrl = (conditions?.ctaUrl)
			? withUtm(conditions.ctaUrl)
			: spearoForecastUrl(conditions?.city?.slug ?? null, locale));
		}

		if ($$self.$$.dirty[0] & /*conditions*/ 8) {
			$$invalidate(7, attributionUrl = (conditions?.attribution?.url)
			? withUtm(conditions.attribution.url)
			: spearoHomeUrl);
		}

		if ($$self.$$.dirty[0] & /*lat, lon, day*/ 7) {
			void loadConditions(lat, lon, day);
		}

		if ($$self.$$.dirty[0] & /*lat, lon*/ 3) {
			setUrl(name, { lat, lon });
		}
	};

	$$invalidate(10, teaserLabel = app.moreDays.replace('{n}', String(teaserDays)));

	return [
		lat,
		lon,
		day,
		conditions,
		loading,
		showZones,
		zones,
		attributionUrl,
		forecastUrl,
		teaserUrl,
		teaserLabel,
		dayChips,
		hasError,
		title,
		t,
		mock,
		app,
		appPlayUrl,
		appStoreLink,
		fmt,
		onZonesToggle,
		onopen,
		error,
		click_handler,
		click_handler_1
	];
}

class Plugin extends SvelteComponent {
	constructor(options) {
		super();
		init(this, options, instance, create_fragment, safe_not_equal, { onopen: 21 }, add_css, [-1, -1]);
	}

	get onopen() {
		return this.$$.ctx[21];
	}
}


// transformCode: Export statement was modified
export { __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map
