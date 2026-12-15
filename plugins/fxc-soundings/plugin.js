// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) {
		__defProp(target, name, {
			get: all[name],
			enumerable: true
		});
	}
	if (!no_symbols) {
		__defProp(target, Symbol.toStringTag, { value: "Module" });
	}
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) {
				__defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
		}
	}
	return to;
};
var __toCommonJS = (mod) => __hasOwnProp.call(mod, "module.exports") ? mod["module.exports"] : __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// package.json
var name = "windy-plugin-fxc-soundings";
var version = "5.2.6";
var type = "module";
var description = "Alternative sounding graphs with custom features for PG/HG pilots.";
var author = "Victor Berchet";
var repository = {
	"type": "git",
	"url": "https://github.com/vicb/flyxc.git",
	"directory": "libs/windy-sounding"
};
var bugs = { "url": "https://github.com/vicb/flyxc/issues" };
var license = "MIT";
var sideEffects = [
	"*.css",
	"*.less",
	"*.scss"
];
var dependencies = {
	"@flyxc/windy-types": "workspace:*",
	"@reduxjs/toolkit": "catalog:default",
	"clsx": "catalog:default",
	"date-fns": "catalog:default",
	"geojson": "^0.5.0",
	"jsonc-eslint-parser": "catalog:default",
	"preact": "^10.29.8",
	"react-redux": "^9.3.0"
};
var devDependencies = {
	"@dotenvx/dotenvx": "catalog:default",
	"@preact/preset-vite": "catalog:",
	"@types/geojson": "^7946.0.16",
	"vite": "catalog:default"
};
var package_default = {
	name,
	version,
	type,
	"private": true,
	description,
	author,
	repository,
	bugs,
	license: "MIT",
	sideEffects,
	dependencies,
	devDependencies
};

// src/config.ts
var userConfig = {
	title: "flyXC Soundings",
	icon: "⛅️",
	desktopUI: "rhpane",
	mobileUI: "small",
	routerPath: "/sdg/:modelName?/:lat?/:lon?",
	desktopWidth: 600,
	addToContextmenu: true,
	listenToSingleclick: true,
	screenshot: "screenshot.jpg"
};
var pkg = package_default?.default ?? package_default;
var buildTime = 1795196006834;
var pluginConfig = {
	author: pkg.author,
	name: pkg.name,
	version: pkg.version,
	description: pkg.description,
	repository: pkg.repository?.url ?? String(pkg.repository),
	built: buildTime,
	builtReadable: (/* @__PURE__ */ new Date(buildTime)).toISOString(),
	...userConfig
};

// ../../node_modules/.pnpm/preact@10.29.8/node_modules/preact/dist/preact.module.js
function m$1(n, l) {
	for (var u in l) n[u] = l[u];
	return n;
}
function b$1(n) {
	n && n.parentNode && n.parentNode.removeChild(n);
}
function k$2(l, u, t) {
	var i, r, o, e = {};
	for (o in u) "key" == o ? i = u[o] : "ref" == o ? r = u[o] : e[o] = u[o];
	if (arguments.length > 2 && (e.children = arguments.length > 3 ? n.call(arguments, 2) : t), "function" == typeof l && null != l.defaultProps) for (o in l.defaultProps) void 0 === e[o] && (e[o] = l.defaultProps[o]);
	return x$2(l, e, i, r, null);
}
function x$2(n, t, i, r, o) {
	var e = {
		type: n,
		props: t,
		key: i,
		ref: r,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: null == o ? ++u$2 : o,
		__i: -1,
		__u: 0
	};
	return null == o && null != l$1.vnode && l$1.vnode(e), e;
}
function M$1() {
	return { current: null };
}
function S(n) {
	return n.children;
}
function C$2(n, l) {
	this.props = n, this.context = l;
}
function $$1(n, l) {
	if (null == l) return n.__ ? $$1(n.__, n.__i + 1) : null;
	for (var u; l < n.__k.length; l++) if (null != (u = n.__k[l]) && null != u.__e) return u.__e;
	return "function" == typeof n.type ? $$1(n) : null;
}
function I$1(n) {
	if (n.__P && n.__d) {
		var u = n.__v, t = u.__e, i = [], r = [], o = m$1({}, u);
		o.__v = u.__v + 1, l$1.vnode && l$1.vnode(o), q$2(n.__P, o, u, n.__n, n.__P.namespaceURI, 32 & u.__u ? [t] : null, i, null == t ? $$1(u) : t, !!(32 & u.__u), r), o.__v = u.__v, o.__.__k[o.__i] = o, D$2(i, o, r), u.__e = u.__ = null, o.__e != t && P$2(o);
	}
}
function P$2(n) {
	if (null != (n = n.__) && null != n.__c) return n.__e = n.__c.base = null, n.__k.some(function(l) {
		if (null != l && null != l.__e) return n.__e = n.__c.base = l.__e;
	}), P$2(n);
}
function A$2(n) {
	(!n.__d && (n.__d = !0) && i$2.push(n) && !H$1.__r++ || r$2 != l$1.debounceRendering) && ((r$2 = l$1.debounceRendering) || o$1)(H$1);
}
function H$1() {
	try {
		for (var n, l = 1; i$2.length;) i$2.length > l && i$2.sort(e$1), n = i$2.shift(), l = i$2.length, I$1(n);
	} finally {
		i$2.length = H$1.__r = 0;
	}
}
function L$3(n, l, u, t, i, r, o, e, f, c, a) {
	var s, h, p, v, y, _, g = t && t.__k || w$2, m = l.length;
	for (f = T$2(u, l, g, f, m), s = 0; s < m; s++) null != (p = u.__k[s]) && (h = -1 != p.__i && g[p.__i] || d$1, p.__i = s, _ = q$2(n, p, h, i, r, o, e, f, c, a), v = p.__e, p.ref && h.ref != p.ref && (h.ref && J$1(h.ref, null, p), a.push(p.ref, p.__c || v, p)), null == y && null != v && (y = v), 4 & p.__u ? (f = j$2(p, f, n), h.__e && (h.__e = null)) : "function" == typeof p.type && void 0 !== _ ? f = _ : v && (f = v.nextSibling), p.__u &= -7);
	return u.__e = y, f;
}
function T$2(n, l, u, t, i) {
	var r, o, e, f, c, a = u.length, s = a, h = 0;
	for (n.__k = new Array(i), r = 0; r < i; r++) null != (o = l[r]) && "boolean" != typeof o && "function" != typeof o ? ("string" == typeof o || "number" == typeof o || "bigint" == typeof o || o.constructor == String ? o = n.__k[r] = x$2(null, o, null, null, null) : g$2(o) ? o = n.__k[r] = x$2(S, { children: o }, null, null, null) : void 0 === o.constructor && o.__b > 0 ? o = n.__k[r] = x$2(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : n.__k[r] = o, f = r + h, o.__ = n, o.__b = n.__b + 1, e = null, -1 != (c = o.__i = O$2(o, u, f, s)) && (s--, (e = u[c]) && (e.__u |= 2)), null == e || null == e.__v ? (-1 == c && (i > a ? h-- : i < a && h++), "function" != typeof o.type && (o.__u |= 4)) : c != f && (c == f - 1 ? h-- : c == f + 1 ? h++ : (c > f ? h-- : h++, o.__u |= 4))) : n.__k[r] = null;
	if (s) for (r = 0; r < a; r++) null != (e = u[r]) && 0 == (2 & e.__u) && (e.__e == t && (t = $$1(e)), K$1(e, e));
	return t;
}
function j$2(n, l, u) {
	var t, i;
	if ("function" == typeof n.type) {
		for (t = n.__k, i = 0; t && i < t.length; i++) t[i] && (t[i].__ = n, l = j$2(t[i], l, u));
		return l;
	}
	n.__e != l && (l && n.type && !l.parentNode && (l = $$1(n)), l = u.insertBefore(n.__e, l || null));
	do
		l = l && l.nextSibling;
	while (null != l && 8 == l.nodeType);
	return l;
}
function F$2(n, l) {
	return l = l || [], null == n || "boolean" == typeof n || (g$2(n) ? n.some(function(n) {
		F$2(n, l);
	}) : l.push(n)), l;
}
function O$2(n, l, u, t) {
	var i, r, o, e = n.key, f = n.type, c = l[u], a = null != c && 0 == (2 & c.__u);
	if (null === c && null == e || a && e == c.key && f == c.type) return u;
	if (t > (a ? 1 : 0)) {
		for (i = u - 1, r = u + 1; i >= 0 || r < l.length;) if (null != (c = l[o = i >= 0 ? i-- : r++]) && 0 == (2 & c.__u) && e == c.key && f == c.type) return o;
	}
	return -1;
}
function z$2(n, l, u) {
	"-" == l[0] ? n.setProperty(l, null == u ? "" : u) : n[l] = null == u ? "" : "number" != typeof u || _$1.test(l) ? u : u + "px";
}
function N$1(n, l, u, t, i) {
	var r, o;
	n: if ("style" == l) if ("string" == typeof u) n.style.cssText = u;
	else {
		if ("string" == typeof t && (n.style.cssText = t = ""), t) for (l in t) u && l in u || z$2(n.style, l, "");
		if (u) for (l in u) t && u[l] == t[l] || z$2(n.style, l, u[l]);
	}
	else if ("o" == l[0] && "n" == l[1]) r = l != (l = l.replace(s$1, "$1")), o = l.toLowerCase(), l = o in n || "onFocusOut" == l || "onFocusIn" == l ? o.slice(2) : l.slice(2), n.l || (n.l = {}), n.l[l + r] = u, u ? t ? u[a$1] = t[a$1] : (u[a$1] = h$1, n.addEventListener(l, r ? v$1 : p$1, r)) : n.removeEventListener(l, r ? v$1 : p$1, r);
	else {
		if ("http://www.w3.org/2000/svg" == i) l = l.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if ("width" != l && "height" != l && "href" != l && "list" != l && "form" != l && "tabIndex" != l && "download" != l && "rowSpan" != l && "colSpan" != l && "role" != l && "popover" != l && l in n) try {
			n[l] = null == u ? "" : u;
			break n;
		} catch (n) {}
		"function" == typeof u || (null == u || !1 === u && "-" != l[4] ? n.removeAttribute(l) : n.setAttribute(l, "popover" == l && 1 == u ? "" : u));
	}
}
function V$1(n) {
	return function(u) {
		if (this.l) {
			var t = this.l[u.type + n];
			if (null == u[c$1]) u[c$1] = h$1++;
			else if (u[c$1] < t[a$1]) return;
			return t(l$1.event ? l$1.event(u) : u);
		}
	};
}
function q$2(n, u, t, i, r, o, e, f, c, a) {
	var s, h, p, v, y, d, _, k, x, M, I, P, A, H, T, j, F = u.type;
	if (void 0 !== u.constructor) return null;
	128 & t.__u && (c = !!(32 & t.__u), o = [f = u.__e = t.__e]), (s = l$1.__b) && s(u);
	n: if ("function" == typeof F) {
		h = e.length;
		try {
			if (x = u.props, M = F.prototype && F.prototype.render, I = (s = F.contextType) && i[s.__c], P = s ? I ? I.props.value : s.__ : i, t.__c ? k = (p = u.__c = t.__c).__ = p.__E : (M ? u.__c = p = new F(x, P) : (u.__c = p = new C$2(x, P), p.constructor = F, p.render = Q$1), I && I.sub(p), p.state || (p.state = {}), p.__n = i, v = p.__d = !0, p.__h = [], p._sb = []), M && null == p.__s && (p.__s = p.state), M && null != F.getDerivedStateFromProps && (p.__s == p.state && (p.__s = m$1({}, p.__s)), m$1(p.__s, F.getDerivedStateFromProps(x, p.__s))), y = p.props, d = p.state, p.__v = u, v) M && null == F.getDerivedStateFromProps && null != p.componentWillMount && p.componentWillMount(), M && null != p.componentDidMount && p.__h.push(p.componentDidMount);
			else {
				if (M && null == F.getDerivedStateFromProps && x !== y && null != p.componentWillReceiveProps && p.componentWillReceiveProps(x, P), u.__v == t.__v || !p.__e && null != p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(x, p.__s, P)) {
					u.__v != t.__v && (p.props = x, p.state = p.__s, p.__d = !1), u.__e = t.__e, u.__k = t.__k, u.__k.some(function(n) {
						n && (n.__ = u);
					}), w$2.push.apply(p.__h, p._sb), p._sb = [], p.__h.length && e.push(p), f = $$1(t);
					break n;
				}
				null != p.componentWillUpdate && p.componentWillUpdate(x, p.__s, P), M && null != p.componentDidUpdate && p.__h.push(function() {
					p.componentDidUpdate(y, d, _);
				});
			}
			if (p.context = P, p.props = x, p.__P = n, p.__e = !1, A = l$1.__r, H = 0, M) p.state = p.__s, p.__d = !1, A && A(u), s = p.render(p.props, p.state, p.context), w$2.push.apply(p.__h, p._sb), p._sb = [];
			else do
				p.__d = !1, A && A(u), s = p.render(p.props, p.state, p.context), p.state = p.__s;
			while (p.__d && ++H < 25);
			p.state = p.__s, null != p.getChildContext && (i = m$1(m$1({}, i), p.getChildContext())), M && !v && null != p.getSnapshotBeforeUpdate && (_ = p.getSnapshotBeforeUpdate(y, d)), T = null != s && s.type === S && null == s.key ? E$1(s.props.children) : s, f = L$3(n, g$2(T) ? T : [T], u, t, i, r, o, e, f, c, a), p.base = u.__e, u.__u &= -161, p.__h.length && e.push(p), k && (p.__E = p.__ = null);
		} catch (n) {
			if (e.length = h, u.__v = null, c || null != o) {
				if (n.then) {
					for (u.__u |= c ? 160 : 128; f && 8 == f.nodeType && f.nextSibling;) f = f.nextSibling;
					null != o && (o[o.indexOf(f)] = null), u.__e = f;
				} else if (null != o) for (j = o.length; j--;) b$1(o[j]);
			} else u.__e = t.__e;
			u.__k ??= t.__k || [], n.then || B$2(u), l$1.__e(n, u, t);
		}
	} else null == o && u.__v == t.__v ? (u.__k = t.__k, u.__e = t.__e) : f = u.__e = G$2(t.__e, u, t, i, r, o, e, c, a);
	return (s = l$1.diffed) && s(u), 128 & u.__u ? void 0 : f;
}
function B$2(n) {
	n && (n.__c && (n.__c.__e = !0), n.__k && n.__k.some(B$2));
}
function D$2(n, u, t) {
	for (var i = 0; i < t.length; i++) J$1(t[i], t[++i], t[++i]);
	l$1.__c && l$1.__c(u, n), n.some(function(u) {
		try {
			n = u.__h, u.__h = [], n.some(function(n) {
				n.call(u);
			});
		} catch (n) {
			l$1.__e(n, u.__v);
		}
	});
}
function E$1(n) {
	return "object" != typeof n || null == n || n.__b > 0 ? n : g$2(n) ? n.map(E$1) : void 0 !== n.constructor ? null : m$1({}, n);
}
function G$2(u, t, i, r, o, e, f, c, a) {
	var s, h, p, v, y, w, _, m = i.props || d$1, k = t.props, x = t.type;
	if ("svg" == x ? o = "http://www.w3.org/2000/svg" : "math" == x ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), null != e) {
		for (s = 0; s < e.length; s++) if ((y = e[s]) && "setAttribute" in y == !!x && (x ? y.localName == x : 3 == y.nodeType)) {
			u = y, e[s] = null;
			break;
		}
	}
	if (null == u) {
		if (null == x) return document.createTextNode(k);
		u = document.createElementNS(o, x, k.is && k), c && (l$1.__m && l$1.__m(t, e), c = !1), e = null;
	}
	if (null == x) m === k || c && u.data == k || (u.data = k);
	else {
		if (e = "textarea" == x && null != k.defaultValue ? null : e && n.call(u.childNodes), !c && null != e) for (m = {}, s = 0; s < u.attributes.length; s++) m[(y = u.attributes[s]).name] = y.value;
		for (s in m) y = m[s], "dangerouslySetInnerHTML" == s ? p = y : "children" == s || s in k || "value" == s && "defaultValue" in k || "checked" == s && "defaultChecked" in k || N$1(u, s, null, y, o);
		for (s in k) y = k[s], "children" == s ? v = y : "dangerouslySetInnerHTML" == s ? h = y : "value" == s ? w = y : "checked" == s ? _ = y : c && "function" != typeof y || m[s] === y || N$1(u, s, y, m[s], o);
		if (h) c || p && (h.__html == p.__html || h.__html == u.innerHTML) || (u.innerHTML = h.__html), t.__k = [];
		else if (p && (u.innerHTML = ""), L$3("template" == t.type ? u.content : u, g$2(v) ? v : [v], t, i, r, "foreignObject" == x ? "http://www.w3.org/1999/xhtml" : o, e, f, e ? e[0] : i.__k && $$1(i, 0), c, a), null != e) for (s = e.length; s--;) b$1(e[s]);
		c && "textarea" != x || (s = "value", "progress" == x && null == w ? u.removeAttribute("value") : null != w && (w !== u[s] || "progress" == x && !w || "option" == x && w != m[s]) && N$1(u, s, w, m[s], o), s = "checked", null != _ && _ != u[s] && N$1(u, s, _, m[s], o));
	}
	return u;
}
function J$1(n, u, t) {
	try {
		if ("function" == typeof n) {
			var i = "function" == typeof n.__u;
			i && n.__u(), i && null == u || (n.__u = n(u));
		} else n.current = u;
	} catch (n) {
		l$1.__e(n, t);
	}
}
function K$1(n, u, t) {
	var i, r;
	if (l$1.unmount && l$1.unmount(n), (i = n.ref) && (i.current && i.current != n.__e || J$1(i, null, u)), null != (i = n.__c)) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (n) {
			l$1.__e(n, u);
		}
		i.base = i.__P = i.__n = null;
	}
	if (i = n.__k) for (r = 0; r < i.length; r++) i[r] && K$1(i[r], u, t || "function" != typeof n.type);
	t || b$1(n.__e), n.__c = n.__ = n.__e = void 0;
}
function Q$1(n, l, u) {
	return this.constructor(n, u);
}
function R$1(u, t, i) {
	var r, o, e, f;
	t == document && (t = document.documentElement), l$1.__ && l$1.__(u, t), o = (r = "function" == typeof i) ? null : i && i.__k || t.__k, e = [], f = [], q$2(t, u = (!r && i || t).__k = k$2(S, null, [u]), o || d$1, d$1, t.namespaceURI, !r && i ? [i] : o ? null : t.firstChild ? n.call(t.childNodes) : null, e, !r && i ? i : o ? o.__e : t.firstChild, r, f), D$2(e, u, f), u.props.children = null;
}
function U$1(n, l) {
	R$1(n, l, U$1);
}
function W$2(l, u, t) {
	var i, r, o, e, f = m$1({}, l.props);
	for (o in l.type && l.type.defaultProps && (e = l.type.defaultProps), u) "key" == o ? i = u[o] : "ref" == o ? r = u[o] : f[o] = void 0 === u[o] && null != e ? e[o] : u[o];
	return arguments.length > 2 && (f.children = arguments.length > 3 ? n.call(arguments, 2) : t), x$2(l.type, f, i || l.key, r || l.ref, null);
}
function X$1(n) {
	function l(n) {
		var u, t;
		return this.getChildContext || (u = /* @__PURE__ */ new Set(), (t = {})[l.__c] = this, this.getChildContext = function() {
			return t;
		}, this.componentWillUnmount = function() {
			u = null;
		}, this.shouldComponentUpdate = function(n) {
			this.props.value != n.value && u.forEach(function(n) {
				n.__e = !0, A$2(n);
			});
		}, this.sub = function(n) {
			u.add(n);
			var l = n.componentWillUnmount;
			n.componentWillUnmount = function() {
				u && u.delete(n), l && l.call(n);
			};
		}), n.children;
	}
	return l.__c = "__cC" + y$1++, l.__ = n, l.Provider = l.__l = (l.Consumer = function(n, l) {
		return n.children(l);
	}).contextType = l, l;
}
var n, l$1, u$2, t$1, i$2, r$2, o$1, e$1, f$2, c$1, a$1, s$1, h$1, p$1, v$1, y$1, d$1, w$2, _$1, g$2;
var init_preact_module = __esmMin((() => {
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	;
	d$1 = {};
	w$2 = [];
	_$1 = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
	g$2 = Array.isArray;
	n = w$2.slice, l$1 = { __e: function(n, l, u, t) {
		for (var i, r, o; l = l.__;) if ((i = l.__c) && !i.__) try {
			if ((r = i.constructor) && null != r.getDerivedStateFromError && (i.setState(r.getDerivedStateFromError(n)), o = i.__d), null != i.componentDidCatch && (i.componentDidCatch(n, t || {}), o = i.__d), o) return i.__E = i;
		} catch (l) {
			n = l;
		}
		throw n;
	} }, u$2 = 0, t$1 = function(n) {
		return null != n && void 0 === n.constructor;
	}, C$2.prototype.setState = function(n, l) {
		var u = null != this.__s && this.__s != this.state ? this.__s : this.__s = m$1({}, this.state);
		"function" == typeof n && (n = n(m$1({}, u), this.props)), n && m$1(u, n), null != n && this.__v && (l && this._sb.push(l), A$2(this));
	}, C$2.prototype.forceUpdate = function(n) {
		this.__v && (this.__e = !0, n && this.__h.push(n), A$2(this));
	}, C$2.prototype.render = S, i$2 = [], o$1 = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e$1 = function(n, l) {
		return n.__v.__b - l.__v.__b;
	}, H$1.__r = 0, f$2 = Math.random().toString(8), c$1 = "__d" + f$2, a$1 = "__a" + f$2, s$1 = /(PointerCapture)$|Capture$/i, h$1 = 0, p$1 = V$1(!1), v$1 = V$1(!0), y$1 = 0;
}));

// ../../node_modules/.pnpm/preact@10.29.8/node_modules/preact/hooks/dist/hooks.module.js
function s(n, t) {
	c.__h && c.__h(r$1, n, o || t), o = 0;
	var u = r$1.__H || (r$1.__H = {
		__: [],
		__h: []
	});
	return n >= u.__.length && u.__.push({}), u.__[n];
}
function d(n) {
	return o = 1, y(D$1, n);
}
function y(n, u, i) {
	var o = s(t++, 2);
	if (o.t = n, !o.__c && (o.__ = [i ? i(u) : D$1(void 0, u), function(n) {
		var t = o.__N ? o.__N[0] : o.__[0], r = o.t(t, n);
		t !== r && (o.__N = [r, o.__[1]], o.__c.setState({}));
	}], o.__c = r$1, !r$1.__f)) {
		var f = function(n, t, r) {
			if (!o.__c.__H) return !0;
			var u = !1, i = o.__c.props !== n;
			if (o.__c.__H.__.some(function(n) {
				if (n.__N) {
					u = !0;
					var t = n.__[0];
					n.__ = n.__N, n.__N = void 0, t !== n.__[0] && (i = !0);
				}
			}), c) {
				var f = c.call(this, n, t, r);
				return u ? f || i : f;
			}
			return !u || i;
		};
		r$1.__f = !0;
		var c = r$1.shouldComponentUpdate, e = r$1.componentWillUpdate;
		r$1.componentWillUpdate = function(n, t, r) {
			if (this.__e) {
				var u = c;
				c = void 0, f(n, t, r), c = u;
			}
			e && e.call(this, n, t, r);
		}, r$1.shouldComponentUpdate = f;
	}
	return o.__N || o.__;
}
function h(n, u) {
	var i = s(t++, 3);
	!c.__s && C$1(i.__H, u) && (i.__ = n, i.u = u, r$1.__H.__h.push(i));
}
function _(n, u) {
	var i = s(t++, 4);
	!c.__s && C$1(i.__H, u) && (i.__ = n, i.u = u, r$1.__h.push(i));
}
function A$1(n) {
	return o = 5, T$1(function() {
		return { current: n };
	}, []);
}
function F$1(n, t, r) {
	o = 6, _(function() {
		if ("function" == typeof n) {
			var r = n(t());
			return function() {
				n(null), r && "function" == typeof r && r();
			};
		}
		if (n) return n.current = t(), function() {
			return n.current = null;
		};
	}, null == r ? r : r.concat(n));
}
function T$1(n, r) {
	var u = s(t++, 7);
	return C$1(u.__H, r) && (u.__ = n(), u.__H = r, u.__h = n), u.__;
}
function q$1(n, t) {
	return o = 8, T$1(function() {
		return n;
	}, t);
}
function x$1(n) {
	var u = r$1.context[n.__c], i = s(t++, 9);
	return i.c = n, u ? (i.__ ?? (i.__ = !0, u.sub(r$1)), u.props.value) : n.__;
}
function P$1(n, t) {
	c.useDebugValue && c.useDebugValue(t ? t(n) : n);
}
function b(n) {
	var u = s(t++, 10), i = d();
	return u.__ = n, r$1.componentDidCatch || (r$1.componentDidCatch = function(n, t) {
		u.__ && u.__(n, t), i[1](n);
	}), [i[0], function() {
		i[1](void 0);
	}];
}
function g$1() {
	var n = s(t++, 11);
	if (!n.__) {
		for (var u = r$1.__v; null !== u && !u.__m && null !== u.__;) u = u.__;
		var i = u.__m || (u.__m = [0, 0]);
		n.__ = "P" + i[0] + "-" + i[1]++;
	}
	return n.__;
}
function j$1() {
	for (var n; n = f$1.shift();) {
		var t = n.__H;
		if (n.__P && t) try {
			t.__h.some(z$1), t.__h.some(B$1), t.__h = [];
		} catch (r) {
			t.__h = [], c.__e(r, n.__v);
		}
	}
}
function w$1(n) {
	var t, r = function() {
		clearTimeout(u), k$1 && cancelAnimationFrame(t), setTimeout(n);
	}, u = setTimeout(r, 35);
	k$1 && (t = requestAnimationFrame(r));
}
function z$1(n) {
	var t = r$1, u = n.__c;
	"function" == typeof u && (n.__c = void 0, u()), r$1 = t;
}
function B$1(n) {
	var t = r$1;
	n.__c = n.__(), r$1 = t;
}
function C$1(n, t) {
	return !n || n.length !== t.length || t.some(function(t, r) {
		return t !== n[r];
	});
}
function D$1(n, t) {
	return "function" == typeof t ? t(n) : t;
}
var t, r$1, u$1, i$1, o, f$1, c, e, a, v, l, m, p, k$1;
var init_hooks_module = __esmMin((() => {
	init_preact_module();
	;
	;
	;
	;
	o = 0;
	f$1 = [];
	c = l$1;
	e = c.__b;
	a = c.__r;
	v = c.diffed;
	l = c.__c;
	m = c.unmount;
	p = c.__;
	c.__b = function(n) {
		r$1 = null, e && e(n);
	}, c.__ = function(n, t) {
		n && t.__k && t.__k.__m && (n.__m = t.__k.__m), p && p(n, t);
	}, c.__r = function(n) {
		a && a(n), t = 0;
		var i = (r$1 = n.__c).__H;
		i && (u$1 === r$1 ? (i.__h = [], r$1.__h = [], i.__.some(function(n) {
			n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
		})) : (i.__h.some(z$1), i.__h.some(B$1), i.__h = [], t = 0)), u$1 = r$1;
	}, c.diffed = function(n) {
		v && v(n);
		var t = n.__c;
		t && t.__H && (t.__H.__h.length && (1 !== f$1.push(t) && i$1 === c.requestAnimationFrame || ((i$1 = c.requestAnimationFrame) || w$1)(j$1)), t.__H.__.some(function(n) {
			n.u && (n.__H = n.u, n.u = void 0);
		})), u$1 = r$1 = null;
	}, c.__c = function(n, t) {
		t.some(function(n) {
			try {
				n.__h.some(z$1), n.__h = n.__h.filter(function(n) {
					return !n.__ || B$1(n);
				});
			} catch (r) {
				t.some(function(n) {
					n.__h && (n.__h = []);
				}), t = [], c.__e(r, n.__v);
			}
		}), l && l(n, t);
	}, c.unmount = function(n) {
		m && m(n);
		var t, r = n.__c;
		r && r.__H && (r.__H.__.some(function(n) {
			try {
				z$1(n);
			} catch (n) {
				t = n;
			}
		}), r.__H = void 0, t && c.__e(t, r.__v));
	};
	k$1 = "function" == typeof requestAnimationFrame;
}));

// ../../node_modules/.pnpm/preact@10.29.8/node_modules/preact/compat/dist/compat.module.js
var compat_module_exports = /* @__PURE__ */ __exportAll({
	Children: () => L$2,
	Component: () => C$2,
	Fragment: () => S,
	PureComponent: () => M,
	StrictMode: () => S,
	Suspense: () => P,
	SuspenseList: () => B,
	__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => an,
	cloneElement: () => mn,
	createContext: () => X$1,
	createElement: () => k$2,
	createFactory: () => sn,
	createPortal: () => $,
	createRef: () => M$1,
	default: () => gn,
	findDOMNode: () => yn,
	flushSync: () => bn,
	forwardRef: () => D,
	hydrate: () => tn,
	isElement: () => Sn,
	isFragment: () => vn,
	isMemo: () => dn,
	isValidElement: () => hn,
	lazy: () => z,
	memo: () => N,
	render: () => nn,
	startTransition: () => x,
	unmountComponentAtNode: () => pn,
	unstable_batchedUpdates: () => _n,
	useCallback: () => q$1,
	useContext: () => x$1,
	useDebugValue: () => P$1,
	useDeferredValue: () => w,
	useEffect: () => h,
	useErrorBoundary: () => b,
	useId: () => g$1,
	useImperativeHandle: () => F$1,
	useInsertionEffect: () => I,
	useLayoutEffect: () => _,
	useMemo: () => T$1,
	useReducer: () => y,
	useRef: () => A$1,
	useState: () => d,
	useSyncExternalStore: () => C,
	useTransition: () => k,
	version: () => cn
});
function g(n, t) {
	for (var e in t) n[e] = t[e];
	return n;
}
function E(n, t) {
	for (var e in n) if ("__source" !== e && !(e in t)) return !0;
	for (var r in t) if ("__source" !== r && n[r] !== t[r]) return !0;
	return !1;
}
function C(n, t) {
	var e = t(), r = d({ t: {
		__: e,
		u: t
	} }), u = r[0].t, o = r[1];
	return _(function() {
		u.__ = e, u.u = t, R(u) && o({ t: u });
	}, [
		n,
		e,
		t
	]), h(function() {
		return R(u) && o({ t: u }), n(function() {
			R(u) && o({ t: u });
		});
	}, [n]), e;
}
function R(n) {
	try {
		return !((t = n.__) === (e = n.u()) && (0 !== t || 1 / t == 1 / e) || t != t && e != e);
	} catch (n) {
		return !0;
	}
	var t, e;
}
function x(n) {
	n();
}
function w(n) {
	return n;
}
function k() {
	return [!1, x];
}
function M(n, t) {
	this.props = n, this.context = t;
}
function N(n, e) {
	function r(n) {
		var t = this.props.ref;
		return t != n.ref && t && ("function" == typeof t ? t(null) : t.current = null), e ? !e(this.props, n) || t != n.ref : E(this.props, n);
	}
	function u(e) {
		return this.shouldComponentUpdate = r, k$2(n, e);
	}
	return u.displayName = "Memo(" + (n.displayName || n.name) + ")", u.__f = u.prototype.isReactComponent = !0, u.type = n, u;
}
function D(n) {
	function t(t) {
		var e = g({}, t);
		return delete e.ref, n(e, t.ref || null);
	}
	return t.$$typeof = A, t.render = n, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (n.displayName || n.name) + ")", t;
}
function V(n, t, e) {
	return n && (n.__c && n.__c.__H && (n.__c.__H.__.forEach(function(n) {
		"function" == typeof n.__c && n.__c();
	}), n.__c.__H = null), null != (n = g({}, n)).__c && (n.__c.__P === e && (n.__c.__P = t), n.__c.__e = !0, n.__c = null), n.__k = n.__k && n.__k.map(function(n) {
		return V(n, t, e);
	})), n;
}
function W$1(n, t, e) {
	return n && e && (n.__v = null, n.__k = n.__k && n.__k.map(function(n) {
		return W$1(n, t, e);
	}), n.__c && n.__c.__P === t && (n.__e && e.appendChild(n.__e), n.__c.__e = !0, n.__c.__P = e)), n;
}
function P() {
	this.__u = 0, this.o = null, this.__b = null;
}
function j(n) {
	var t = n.__ && n.__.__c;
	return t && t.__a && t.__a(n);
}
function z(n) {
	var e, r, u, o = null;
	function i(i) {
		if (e || (e = n()).then(function(n) {
			n && (o = n.default || n), u = !0;
		}, function(n) {
			r = n, u = !0;
		}), r) throw r;
		if (!u) throw e;
		return o ? k$2(o, i) : null;
	}
	return i.displayName = "Lazy", i.__f = !0, i;
}
function B() {
	this.i = null, this.l = null;
}
function Z(n) {
	return this.getChildContext = function() {
		return n.context;
	}, n.children;
}
function Y(n) {
	var e = this, r = n.h;
	if (e.componentWillUnmount = function() {
		R$1(null, e.v), e.v = null, e.h = null;
	}, e.h && e.h !== r && e.componentWillUnmount(), !e.v) {
		for (var u = e.__v; null !== u && !u.__m && null !== u.__;) u = u.__;
		e.h = r, e.v = {
			nodeType: 1,
			parentNode: r,
			childNodes: [],
			__k: { __m: u.__m },
			contains: function() {
				return !0;
			},
			namespaceURI: r.namespaceURI,
			insertBefore: function(n, t) {
				this.childNodes.push(n), e.h.insertBefore(n, t);
			},
			removeChild: function(n) {
				this.childNodes.splice(this.childNodes.indexOf(n) >>> 1, 1), e.h.removeChild(n);
			}
		};
	}
	R$1(k$2(Z, { context: e.context }, n.__v), e.v);
}
function $(n, e) {
	var r = k$2(Y, {
		__v: n,
		h: e
	});
	return r.containerInfo = e, r;
}
function nn(n, t, e) {
	return t.__k ?? (t.textContent = ""), R$1(n, t), "function" == typeof e && e(), n ? n.__c : null;
}
function tn(n, t, e) {
	return U$1(n, t), "function" == typeof e && e(), n ? n.__c : null;
}
function sn(n) {
	return k$2.bind(null, n);
}
function hn(n) {
	return !!n && n.$$typeof === q;
}
function vn(n) {
	return hn(n) && n.type === S;
}
function dn(n) {
	return !!n && "string" == typeof n.displayName && 0 == n.displayName.indexOf("Memo(");
}
function mn(n) {
	return hn(n) ? W$2.apply(null, arguments) : n;
}
function pn(n) {
	return !!n.__k && (R$1(null, n), !0);
}
function yn(n) {
	return n && (n.base || 1 === n.nodeType && n) || null;
}
var I, T, A, F, L$2, O$1, U, H, q, G$1, J, K, Q, X, en, rn, un, on, ln, fn, an, cn, _n, bn, Sn, gn;
var init_compat_module = __esmMin((() => {
	init_preact_module();
	init_hooks_module();
	init_hooks_module();
	I = _;
	(M.prototype = new C$2()).isPureReactComponent = !0, M.prototype.shouldComponentUpdate = function(n, t) {
		return E(this.props, n) || E(this.state, t);
	};
	T = l$1.__b;
	l$1.__b = function(n) {
		n.type && n.type.__f && n.ref && (n.props.ref = n.ref, n.ref = null), T && T(n);
	};
	A = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
	F = function(n, t) {
		return null == n ? null : F$2(F$2(n).map(t));
	};
	L$2 = {
		map: F,
		forEach: F,
		count: function(n) {
			return n ? F$2(n).length : 0;
		},
		only: function(n) {
			var t = F$2(n);
			if (1 !== t.length) throw "Children.only";
			return t[0];
		},
		toArray: F$2
	};
	O$1 = l$1.__e;
	l$1.__e = function(n, t, e, r) {
		if (n.then) {
			for (var u, o = t; o = o.__;) if ((u = o.__c) && u.__c) return t.__e ?? (t.__e = e.__e, t.__k = e.__k || []), u.__c(n, t);
		}
		O$1(n, t, e, r);
	};
	U = l$1.unmount;
	l$1.unmount = function(n) {
		var t = n.__c;
		t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & n.__u && (n.type = null), U && U(n);
	}, (P.prototype = new C$2()).__c = function(n, t) {
		var e = t.__c, r = this;
		r.o ??= [], r.o.push(e);
		var u = j(r.__v), o = !1, i = function() {
			o || r.__z || (o = !0, e.__R = null, u ? u(f) : f());
		};
		e.__R = i;
		var l = e.__P;
		e.__P = null;
		var f = function() {
			if (!--r.__u) {
				if (r.state.__a) {
					var n = r.state.__a;
					r.__v.__k[0] = W$1(n, n.__c.__P, n.__c.__O);
				}
				var t;
				for (r.setState({ __a: r.__b = null }); t = r.o.pop();) t.__P = l, t.forceUpdate();
			}
		};
		r.__u++ || 32 & t.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), n.then(i, i);
	}, P.prototype.componentWillUnmount = function() {
		this.o = [];
	}, P.prototype.render = function(n, e) {
		if (this.__b) {
			if (this.__v.__k) {
				var r = document.createElement("div"), o = this.__v.__k[0].__c;
				this.__v.__k[0] = V(this.__b, r, o.__O = o.__P);
			}
			this.__b = null;
		}
		var i = e.__a && k$2(S, null, n.fallback);
		return i && (i.__u &= -33), [k$2(S, null, e.__a ? null : n.children), i];
	};
	H = function(n, t, e) {
		if (++e[1] === e[0] && n.l.delete(t), n.props.revealOrder && ("t" !== n.props.revealOrder[0] || !n.l.size)) for (e = n.i; e;) {
			for (; e.length > 3;) e.pop()();
			if (e[1] < e[0]) break;
			n.i = e = e[2];
		}
	};
	(B.prototype = new C$2()).__a = function(n) {
		var t = this, e = j(t.__v), r = t.l.get(n);
		return r[0]++, function(u) {
			var o = function() {
				t.props.revealOrder ? (r.push(u), H(t, n, r)) : u();
			};
			e ? e(o) : o();
		};
	}, B.prototype.render = function(n) {
		this.i = null, this.l = /* @__PURE__ */ new Map();
		var t = F$2(n.children);
		n.revealOrder && "b" === n.revealOrder[0] && t.reverse();
		for (var e = t.length; e--;) this.l.set(t[e], this.i = [
			1,
			0,
			this.i
		]);
		return n.children;
	}, B.prototype.componentDidUpdate = B.prototype.componentDidMount = function() {
		var n = this;
		this.l.forEach(function(t, e) {
			H(n, e, t);
		});
	};
	q = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103;
	G$1 = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
	J = /^on(Ani|Tra|Tou|BeforeInp|Compo)/;
	K = /[A-Z0-9]/g;
	Q = "undefined" != typeof document;
	X = function(n) {
		return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n);
	};
	C$2.prototype.isReactComponent = !0, [
		"componentWillMount",
		"componentWillReceiveProps",
		"componentWillUpdate"
	].forEach(function(t) {
		Object.defineProperty(C$2.prototype, t, {
			configurable: !0,
			get: function() {
				return this["UNSAFE_" + t];
			},
			set: function(n) {
				Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: n
				});
			}
		});
	});
	en = l$1.event;
	l$1.event = function(n) {
		return en && (n = en(n)), n.persist = function() {}, n.isPropagationStopped = function() {
			return this.cancelBubble;
		}, n.isDefaultPrevented = function() {
			return this.defaultPrevented;
		}, n.nativeEvent = n;
	};
	;
	un = {
		configurable: !0,
		get: function() {
			return this.class;
		}
	};
	on = l$1.vnode;
	l$1.vnode = function(n) {
		"string" == typeof n.type && function(n) {
			var t = n.props, e = n.type, u = {}, o = -1 == e.indexOf("-");
			for (var i in t) {
				var l = t[i];
				if (!("value" === i && "defaultValue" in t && null == l || Q && "children" === i && "noscript" === e || "class" === i || "className" === i)) {
					var f = i.toLowerCase();
					"defaultValue" === i && "value" in t && null == t.value ? i = "value" : "download" === i && !0 === l ? l = "" : "translate" === f && "no" === l ? l = !1 : "o" === f[0] && "n" === f[1] ? "ondoubleclick" === f ? i = "ondblclick" : "onchange" !== f || "input" !== e && "textarea" !== e || X(t.type) ? "onfocus" === f ? i = "onfocusin" : "onblur" === f ? i = "onfocusout" : J.test(i) && (i = f) : f = i = "oninput" : o && G$1.test(i) ? i = i.replace(K, "-$&").toLowerCase() : null === l && (l = void 0), "oninput" === f && u[i = f] && (i = "oninputCapture"), u[i] = l;
				}
			}
			"select" == e && (u.multiple && Array.isArray(u.value) && (u.value = F$2(t.children).forEach(function(n) {
				n.props.selected = -1 != u.value.indexOf(n.props.value);
			})), null != u.defaultValue && (u.value = F$2(t.children).forEach(function(n) {
				n.props.selected = u.multiple ? -1 != u.defaultValue.indexOf(n.props.value) : u.defaultValue == n.props.value;
			}))), t.class && !t.className ? (u.class = t.class, Object.defineProperty(u, "className", un)) : t.className && (u.class = u.className = t.className), n.props = u;
		}(n), n.$$typeof = q, on && on(n);
	};
	ln = l$1.__r;
	l$1.__r = function(n) {
		ln && ln(n), rn = n.__c;
	};
	fn = l$1.diffed;
	l$1.diffed = function(n) {
		fn && fn(n);
		var t = n.props, e = n.__e;
		null != e && "textarea" === n.type && "value" in t && t.value !== e.value && (e.value = null == t.value ? "" : t.value), rn = null;
	};
	an = { ReactCurrentDispatcher: { current: {
		readContext: function(n) {
			return rn.__n[n.__c].props.value;
		},
		useCallback: q$1,
		useContext: x$1,
		useDebugValue: P$1,
		useDeferredValue: w,
		useEffect: h,
		useId: g$1,
		useImperativeHandle: F$1,
		useInsertionEffect: I,
		useLayoutEffect: _,
		useMemo: T$1,
		useReducer: y,
		useRef: A$1,
		useState: d,
		useSyncExternalStore: C,
		useTransition: k
	} } };
	cn = "18.3.1";
	_n = function(n, t) {
		return n(t);
	};
	bn = function(n, t) {
		var r, u = l$1.debounceRendering;
		l$1.debounceRendering = function(n) {
			r = n;
		};
		try {
			var o = n(t);
			return r && r(), o;
		} finally {
			l$1.debounceRendering = u;
		}
	};
	Sn = hn;
	gn = {
		useState: d,
		useId: g$1,
		useReducer: y,
		useEffect: h,
		useLayoutEffect: _,
		useInsertionEffect: I,
		useTransition: k,
		useDeferredValue: w,
		useSyncExternalStore: C,
		startTransition: x,
		useRef: A$1,
		useImperativeHandle: F$1,
		useMemo: T$1,
		useCallback: q$1,
		useContext: x$1,
		useDebugValue: P$1,
		version: "18.3.1",
		Children: L$2,
		render: nn,
		hydrate: tn,
		unmountComponentAtNode: pn,
		createPortal: $,
		createElement: k$2,
		createContext: X$1,
		createFactory: sn,
		cloneElement: mn,
		createRef: M$1,
		Fragment: S,
		isValidElement: hn,
		isElement: Sn,
		isFragment: vn,
		isMemo: dn,
		findDOMNode: yn,
		Component: C$2,
		PureComponent: M,
		memo: N,
		forwardRef: D,
		flushSync: bn,
		unstable_batchedUpdates: _n,
		StrictMode: S,
		Suspense: P,
		SuspenseList: B,
		lazy: z,
		__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: an
	};
}));

// ../../node_modules/.pnpm/use-sync-external-store@1.6.0_react@19.2.3/node_modules/use-sync-external-store/cjs/use-sync-external-store-with-selector.production.js
/**
* @license React
* use-sync-external-store-with-selector.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_use_sync_external_store_with_selector_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = (init_compat_module(), __toCommonJS(compat_module_exports));
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	var useSyncExternalStore = React.useSyncExternalStore;
	var useRef = React.useRef;
	var useEffect = React.useEffect;
	var useMemo = React.useMemo;
	var useDebugValue = React.useDebugValue;
	exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
		var instRef = useRef(null);
		if (null === instRef.current) {
			var inst = {
				hasValue: !1,
				value: null
			};
			instRef.current = inst;
		} else inst = instRef.current;
		instRef = useMemo(function() {
			function memoizedSelector(nextSnapshot) {
				if (!hasMemo) {
					hasMemo = !0;
					memoizedSnapshot = nextSnapshot;
					nextSnapshot = selector(nextSnapshot);
					if (void 0 !== isEqual && inst.hasValue) {
						var currentSelection = inst.value;
						if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
					}
					return memoizedSelection = nextSnapshot;
				}
				currentSelection = memoizedSelection;
				if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
				var nextSelection = selector(nextSnapshot);
				if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
				memoizedSnapshot = nextSnapshot;
				return memoizedSelection = nextSelection;
			}
			var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
			return [function() {
				return memoizedSelector(getSnapshot());
			}, null === maybeGetServerSnapshot ? void 0 : function() {
				return memoizedSelector(maybeGetServerSnapshot());
			}];
		}, [
			getSnapshot,
			getServerSnapshot,
			selector,
			isEqual
		]);
		var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
		useEffect(function() {
			inst.hasValue = !0;
			inst.value = value;
		}, [value]);
		useDebugValue(value);
		return value;
	};
}));

// ../../node_modules/.pnpm/use-sync-external-store@1.6.0_react@19.2.3/node_modules/use-sync-external-store/with-selector.js
var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_use_sync_external_store_with_selector_production();
}));

// ../../node_modules/.pnpm/react-redux@9.3.0_@types+react@19.3.0_react@19.2.3_redux@5.0.1/node_modules/react-redux/dist/react-redux.mjs
init_compat_module();
var import_with_selector = require_with_selector();
function defaultNoopBatch(callback) {
	callback();
}
function createListenerCollection() {
	let first = null;
	let last = null;
	return {
		clear() {
			first = null;
			last = null;
		},
		notify() {
			defaultNoopBatch(() => {
				let listener = first;
				while (listener) {
					listener.callback();
					listener = listener.next;
				}
			});
		},
		get() {
			const listeners = [];
			let listener = first;
			while (listener) {
				listeners.push(listener);
				listener = listener.next;
			}
			return listeners;
		},
		subscribe(callback) {
			let isSubscribed = true;
			const listener = last = {
				callback,
				next: null,
				prev: last
			};
			if (listener.prev) listener.prev.next = listener;
			else first = listener;
			return function unsubscribe() {
				if (!isSubscribed || first === null) return;
				isSubscribed = false;
				if (listener.next) listener.next.prev = listener.prev;
				else last = listener.prev;
				if (listener.prev) listener.prev.next = listener.next;
				else first = listener.next;
			};
		}
	};
}
var nullListeners = {
	notify() {},
	get: () => []
};
function createSubscription(store, parentSub) {
	let unsubscribe;
	let listeners = nullListeners;
	let subscriptionsAmount = 0;
	let selfSubscribed = false;
	function addNestedSub(listener) {
		trySubscribe();
		const cleanupListener = listeners.subscribe(listener);
		let removed = false;
		return () => {
			if (!removed) {
				removed = true;
				cleanupListener();
				tryUnsubscribe();
			}
		};
	}
	function notifyNestedSubs() {
		listeners.notify();
	}
	function handleChangeWrapper() {
		if (subscription.onStateChange) subscription.onStateChange();
	}
	function isSubscribed() {
		return selfSubscribed;
	}
	function trySubscribe() {
		subscriptionsAmount++;
		if (!unsubscribe) {
			unsubscribe = parentSub ? parentSub.addNestedSub(handleChangeWrapper) : store.subscribe(handleChangeWrapper);
			listeners = createListenerCollection();
		}
	}
	function tryUnsubscribe() {
		subscriptionsAmount--;
		if (unsubscribe && subscriptionsAmount === 0) {
			unsubscribe();
			unsubscribe = void 0;
			listeners.clear();
			listeners = nullListeners;
		}
	}
	function trySubscribeSelf() {
		if (!selfSubscribed) {
			selfSubscribed = true;
			trySubscribe();
		}
	}
	function tryUnsubscribeSelf() {
		if (selfSubscribed) {
			selfSubscribed = false;
			tryUnsubscribe();
		}
	}
	const subscription = {
		addNestedSub,
		notifyNestedSubs,
		handleChangeWrapper,
		isSubscribed,
		trySubscribe: trySubscribeSelf,
		tryUnsubscribe: tryUnsubscribeSelf,
		getListeners: () => listeners
	};
	return subscription;
}
var canUseDOM = () => !!(typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined");
var isDOM = /* @__PURE__ */ canUseDOM();
var isRunningInReactNative = () => typeof navigator !== "undefined" && navigator.product === "ReactNative";
var isReactNative = /* @__PURE__ */ isRunningInReactNative();
var getUseIsomorphicLayoutEffect = () => isDOM || isReactNative ? _ : h;
var useIsomorphicLayoutEffect = /* @__PURE__ */ getUseIsomorphicLayoutEffect();
function is$1(x, y) {
	if (x === y) return x !== 0 || y !== 0 || 1 / x === 1 / y;
	else return x !== x && y !== y;
}
function shallowEqual(objA, objB) {
	if (is$1(objA, objB)) return true;
	if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null) return false;
	const keysA = Object.keys(objA);
	const keysB = Object.keys(objB);
	if (keysA.length !== keysB.length) return false;
	for (let i = 0; i < keysA.length; i++) if (!Object.prototype.hasOwnProperty.call(objB, keysA[i]) || !is$1(objA[keysA[i]], objB[keysA[i]])) return false;
	return true;
}
var ContextKey = /* @__PURE__ */ Symbol.for(`react-redux-context`);
var gT = typeof globalThis !== "undefined" ? globalThis : {};
function getContext() {
	if (!X$1) return {};
	const contextMap = gT[ContextKey] ??= /* @__PURE__ */ new Map();
	let realContext = contextMap.get(X$1);
	if (!realContext) {
		realContext = X$1(null);
		contextMap.set(X$1, realContext);
	}
	return realContext;
}
var ReactReduxContext = /* @__PURE__ */ getContext();
function Provider(providerProps) {
	const { children, context, serverState, store } = providerProps;
	const contextValue = T$1(() => {
		const subscription = createSubscription(store);
		return {
			store,
			subscription,
			getServerState: serverState ? () => serverState : void 0
		};
	}, [store, serverState]);
	const previousState = T$1(() => store.getState(), [store]);
	useIsomorphicLayoutEffect(() => {
		const { subscription } = contextValue;
		subscription.onStateChange = subscription.notifyNestedSubs;
		subscription.trySubscribe();
		if (previousState !== store.getState()) subscription.notifyNestedSubs();
		return () => {
			subscription.tryUnsubscribe();
			subscription.onStateChange = void 0;
		};
	}, [contextValue, previousState]);
	const Context = context || ReactReduxContext;
	return /* @__PURE__ */ k$2(Context.Provider, { value: contextValue }, children);
}
var Provider_default = Provider;
function createReduxContextHook(context = ReactReduxContext) {
	return function useReduxContext2() {
		return x$1(context);
	};
}
var useReduxContext = /* @__PURE__ */ createReduxContextHook();
function createStoreHook(context = ReactReduxContext) {
	const useReduxContext2 = context === ReactReduxContext ? useReduxContext : createReduxContextHook(context);
	const useStore2 = () => {
		const { store } = useReduxContext2();
		return store;
	};
	Object.assign(useStore2, { withTypes: () => useStore2 });
	return useStore2;
}
var useStore = /* @__PURE__ */ createStoreHook();
function createDispatchHook(context = ReactReduxContext) {
	const useStore2 = context === ReactReduxContext ? useStore : createStoreHook(context);
	const useDispatch2 = () => {
		return useStore2().dispatch;
	};
	Object.assign(useDispatch2, { withTypes: () => useDispatch2 });
	return useDispatch2;
}
var useDispatch = /* @__PURE__ */ createDispatchHook();
var refEquality = (a, b) => a === b;
function createSelectorHook(context = ReactReduxContext) {
	const useReduxContext2 = context === ReactReduxContext ? useReduxContext : createReduxContextHook(context);
	const useSelector2 = (selector, equalityFnOrOptions = {}) => {
		const { equalityFn = refEquality } = typeof equalityFnOrOptions === "function" ? { equalityFn: equalityFnOrOptions } : equalityFnOrOptions;
		const { store, subscription, getServerState } = useReduxContext2();
		A$1(true);
		const wrappedSelector = q$1({ [selector.name](state) {
			return selector(state);
		} }[selector.name], [selector]);
		const selectedState = (0, import_with_selector.useSyncExternalStoreWithSelector)(subscription.addNestedSub, store.getState, getServerState || store.getState, wrappedSelector, equalityFn);
		P$1(selectedState);
		return selectedState;
	};
	Object.assign(useSelector2, { withTypes: () => useSelector2 });
	return useSelector2;
}
var useSelector = /* @__PURE__ */ createSelectorHook();

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js
/**
* @constant
* @name daysInYear
* @summary Days in 1 year.
*
* @description
* How many days in a year.
*
* One years equals 365.2425 days according to the formula:
*
* > Leap year occurs every 4 years, except for years that are divisible by 100 and not divisible by 400.
* > 1 mean year = (365+1/4-1/100+1/400) days = 365.2425 days
*/
var daysInYear = 365.2425;
/**
* @constant
* @name maxTime
* @summary Maximum allowed time.
*
* @example
* import { maxTime } from "./constants/date-fns/constants";
*
* const isValid = 8640000000000001 <= maxTime;
* //=> false
*
* new Date(8640000000000001);
* //=> Invalid Date
*/
var maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
/**
* @constant
* @name minTime
* @summary Minimum allowed time.
*
* @example
* import { minTime } from "./constants/date-fns/constants";
*
* const isValid = -8640000000000001 >= minTime;
* //=> false
*
* new Date(-8640000000000001)
* //=> Invalid Date
*/
var minTime = -maxTime;
/**
* @constant
* @name millisecondsInWeek
* @summary Milliseconds in 1 week.
*/
var millisecondsInWeek = 6048e5;
/**
* @constant
* @name millisecondsInDay
* @summary Milliseconds in 1 day.
*/
var millisecondsInDay = 864e5;
/**
* @constant
* @name millisecondsInMinute
* @summary Milliseconds in 1 minute
*/
var millisecondsInMinute = 6e4;
/**
* @constant
* @name millisecondsInHour
* @summary Milliseconds in 1 hour
*/
var millisecondsInHour = 36e5;
/**
* @constant
* @name secondsInHour
* @summary Seconds in 1 hour.
*/
var secondsInHour = 3600;
/**
* @constant
* @name secondsInDay
* @summary Seconds in 1 day.
*/
var secondsInDay = secondsInHour * 24;
/**
* @constant
* @name secondsInWeek
* @summary Seconds in 1 week.
*/
var secondsInWeek = secondsInDay * 7;
/**
* @constant
* @name secondsInYear
* @summary Seconds in 1 year.
*/
var secondsInYear = secondsInDay * daysInYear;
/**
* @constant
* @name secondsInMonth
* @summary Seconds in 1 month
*/
var secondsInMonth = secondsInYear / 12;
/**
* @constant
* @name secondsInQuarter
* @summary Seconds in 1 quarter.
*/
var secondsInQuarter = secondsInMonth * 3;
/**
* @constant
* @name constructFromSymbol
* @summary Symbol enabling Date extensions to inherit properties from the reference date.
*
* The symbol is used to enable the `constructFrom` function to construct a date
* using a reference date and a value. It allows to transfer extra properties
* from the reference date to the new date. It's useful for extensions like
* [`TZDate`](https://github.com/date-fns/tz) that accept a time zone as
* a constructor argument.
*/
var constructFromSymbol = Symbol.for("constructDateFrom");

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
/**
* @name constructFrom
* @category Generic Helpers
* @summary Constructs a date using the reference date and the value
*
* @description
* The function constructs a new date using the constructor from the reference
* date and the given value. It helps to build generic functions that accept
* date extensions.
*
* It defaults to `Date` if the passed reference date is a number or a string.
*
* Starting from v3.7.0, it allows to construct a date using `[Symbol.for("constructDateFrom")]`
* enabling to transfer extra properties from the reference date to the new date.
* It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
* that accept a time zone as a constructor argument.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
*
* @param date - The reference date to take constructor from
* @param value - The value to create the date
*
* @returns Date initialized using the given date and value
*
* @example
* import { constructFrom } from "./constructFrom/date-fns";
*
* // A function that clones a date preserving the original type
* function cloneDate<DateType extends Date>(date: DateType): DateType {
*   return constructFrom(
*     date, // Use constructor from the given date
*     date.getTime() // Use the date value to create a new date
*   );
* }
*/
function constructFrom(date, value) {
	if (typeof date === "function") return date(value);
	if (date && typeof date === "object" && constructFromSymbol in date) return date[constructFromSymbol](value);
	if (date instanceof Date) return new date.constructor(value);
	return new Date(value);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js
function normalizeDates(context, ...dates) {
	const normalize = constructFrom.bind(null, context || dates.find((date) => typeof date === "object"));
	return dates.map(normalize);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
/**
* @name toDate
* @category Common Helpers
* @summary Convert the given argument to an instance of Date.
*
* @description
* Convert the given argument to an instance of Date.
*
* If the argument is an instance of Date, the function returns its clone.
*
* If the argument is a number, it is treated as a timestamp.
*
* If the argument is none of the above, the function returns Invalid Date.
*
* Starting from v3.7.0, it clones a date using `[Symbol.for("constructDateFrom")]`
* enabling to transfer extra properties from the reference date to the new date.
* It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
* that accept a time zone as a constructor argument.
*
* **Note**: *all* Date arguments passed to any *date-fns* function is processed by `toDate`.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param argument - The value to convert
*
* @returns The parsed date in the local time zone
*
* @example
* // Clone the date:
* const result = toDate(new Date(2014, 1, 11, 11, 30, 30))
* //=> Tue Feb 11 2014 11:30:30
*
* @example
* // Convert the timestamp to date:
* const result = toDate(1392098430000)
* //=> Tue Feb 11 2014 11:30:30
*/
function toDate(argument, context) {
	return constructFrom(context || argument, argument);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
/**
* Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
* They usually appear for dates that denote time before the timezones were introduced
* (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
* and GMT+01:00:00 after that date)
*
* Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
* which would lead to incorrect calculations.
*
* This function returns the timezone offset in milliseconds that takes seconds in account.
*/
function getTimezoneOffsetInMilliseconds(date) {
	const _date = toDate(date);
	const utcDate = new Date(Date.UTC(_date.getFullYear(), _date.getMonth(), _date.getDate(), _date.getHours(), _date.getMinutes(), _date.getSeconds(), _date.getMilliseconds()));
	utcDate.setUTCFullYear(_date.getFullYear());
	return +date - +utcDate;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
/**
* The {@link startOfDay} function options.
*/
/**
* @name startOfDay
* @category Day Helpers
* @summary Return the start of a day for the given date.
*
* @description
* Return the start of a day for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - The options
*
* @returns The start of a day
*
* @example
* // The start of a day for 2 September 2014 11:55:00:
* const result = startOfDay(new Date(2014, 8, 2, 11, 55, 0))
* //=> Tue Sep 02 2014 00:00:00
*/
function startOfDay(date, options) {
	const _date = toDate(date, options?.in);
	_date.setHours(0, 0, 0, 0);
	return _date;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js
/**
* The {@link differenceInCalendarDays} function options.
*/
/**
* @name differenceInCalendarDays
* @category Day Helpers
* @summary Get the number of calendar days between the given dates.
*
* @description
* Get the number of calendar days between the given dates. This means that the times are removed
* from the dates and then the difference in days is calculated.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - The options object
*
* @returns The number of calendar days
*
* @example
* // How many calendar days are between
* // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
* const result = differenceInCalendarDays(
*   new Date(2012, 6, 2, 0, 0),
*   new Date(2011, 6, 2, 23, 0)
* )
* //=> 366
* // How many calendar days are between
* // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
* const result = differenceInCalendarDays(
*   new Date(2011, 6, 3, 0, 1),
*   new Date(2011, 6, 2, 23, 59)
* )
* //=> 1
*/
function differenceInCalendarDays(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const laterStartOfDay = startOfDay(laterDate_);
	const earlierStartOfDay = startOfDay(earlierDate_);
	const laterTimestamp = +laterStartOfDay - getTimezoneOffsetInMilliseconds(laterStartOfDay);
	const earlierTimestamp = +earlierStartOfDay - getTimezoneOffsetInMilliseconds(earlierStartOfDay);
	return Math.round((laterTimestamp - earlierTimestamp) / millisecondsInDay);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarMonths.js
/**
* The {@link differenceInCalendarMonths} function options.
*/
/**
* @name differenceInCalendarMonths
* @category Month Helpers
* @summary Get the number of calendar months between the given dates.
*
* @description
* Get the number of calendar months between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of calendar months
*
* @example
* // How many calendar months are between 31 January 2014 and 1 September 2014?
* const result = differenceInCalendarMonths(
*   new Date(2014, 8, 1),
*   new Date(2014, 0, 31)
* )
* //=> 8
*/
function differenceInCalendarMonths(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
	const monthsDiff = laterDate_.getMonth() - earlierDate_.getMonth();
	return yearsDiff * 12 + monthsDiff;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getQuarter.js
/**
* The {@link getQuarter} function options.
*/
/**
* @name getQuarter
* @category Quarter Helpers
* @summary Get the year quarter of the given date.
*
* @description
* Get the year quarter of the given date.
*
* @param date - The given date
* @param options - An object with options
*
* @returns The quarter
*
* @example
* // Which quarter is 2 July 2014?
* const result = getQuarter(new Date(2014, 6, 2));
* //=> 3
*/
function getQuarter(date, options) {
	const _date = toDate(date, options?.in);
	return Math.trunc(_date.getMonth() / 3) + 1;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarQuarters.js
/**
* The {@link differenceInCalendarQuarters} function options.
*/
/**
* @name differenceInCalendarQuarters
* @category Quarter Helpers
* @summary Get the number of calendar quarters between the given dates.
*
* @description
* Get the number of calendar quarters between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of calendar quarters
*
* @example
* // How many calendar quarters are between 31 December 2013 and 2 July 2014?
* const result = differenceInCalendarQuarters(
*   new Date(2014, 6, 2),
*   new Date(2013, 11, 31)
* )
* //=> 3
*/
function differenceInCalendarQuarters(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
	const quartersDiff = getQuarter(laterDate_) - getQuarter(earlierDate_);
	return yearsDiff * 4 + quartersDiff;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js
var defaultOptions = {};
function getDefaultOptions() {
	return defaultOptions;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js
/**
* The {@link startOfWeek} function options.
*/
/**
* @name startOfWeek
* @category Week Helpers
* @summary Return the start of a week for the given date.
*
* @description
* Return the start of a week for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The start of a week
*
* @example
* // The start of a week for 2 September 2014 11:55:00:
* const result = startOfWeek(new Date(2014, 8, 2, 11, 55, 0))
* //=> Sun Aug 31 2014 00:00:00
*
* @example
* // If the week starts on Monday, the start of the week for 2 September 2014 11:55:00:
* const result = startOfWeek(new Date(2014, 8, 2, 11, 55, 0), { weekStartsOn: 1 })
* //=> Mon Sep 01 2014 00:00:00
*/
function startOfWeek(date, options) {
	const defaultOptions = getDefaultOptions();
	const weekStartsOn = options?.weekStartsOn ?? options?.locale?.options?.weekStartsOn ?? defaultOptions.weekStartsOn ?? defaultOptions.locale?.options?.weekStartsOn ?? 0;
	const _date = toDate(date, options?.in);
	const day = _date.getDay();
	const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
	_date.setDate(_date.getDate() - diff);
	_date.setHours(0, 0, 0, 0);
	return _date;
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarWeeks.js
/**
* The {@link differenceInCalendarWeeks} function options.
*/
/**
* @name differenceInCalendarWeeks
* @category Week Helpers
* @summary Get the number of calendar weeks between the given dates.
*
* @description
* Get the number of calendar weeks between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options.
*
* @returns The number of calendar weeks
*
* @example
* // How many calendar weeks are between 5 July 2014 and 20 July 2014?
* const result = differenceInCalendarWeeks(
*   new Date(2014, 6, 20),
*   new Date(2014, 6, 5)
* )
* //=> 3
*
* @example
* // If the week starts on Monday,
* // how many calendar weeks are between 5 July 2014 and 20 July 2014?
* const result = differenceInCalendarWeeks(
*   new Date(2014, 6, 20),
*   new Date(2014, 6, 5),
*   { weekStartsOn: 1 }
* )
* //=> 2
*/
function differenceInCalendarWeeks(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const laterStartOfWeek = startOfWeek(laterDate_, options);
	const earlierStartOfWeek = startOfWeek(earlierDate_, options);
	const laterTimestamp = +laterStartOfWeek - getTimezoneOffsetInMilliseconds(laterStartOfWeek);
	const earlierTimestamp = +earlierStartOfWeek - getTimezoneOffsetInMilliseconds(earlierStartOfWeek);
	return Math.round((laterTimestamp - earlierTimestamp) / millisecondsInWeek);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarYears.js
/**
* The {@link differenceInCalendarYears} function options.
*/
/**
* @name differenceInCalendarYears
* @category Year Helpers
* @summary Get the number of calendar years between the given dates.
*
* @description
* Get the number of calendar years between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options

* @returns The number of calendar years
*
* @example
* // How many calendar years are between 31 December 2013 and 11 February 2015?
* const result = differenceInCalendarYears(
*   new Date(2015, 1, 11),
*   new Date(2013, 11, 31)
* );
* //=> 2
*/
function differenceInCalendarYears(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	return laterDate_.getFullYear() - earlierDate_.getFullYear();
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getRoundingMethod.js
function getRoundingMethod(method) {
	return (number) => {
		const result = (method ? Math[method] : Math.trunc)(number);
		return result === 0 ? 0 : result;
	};
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInHours.js
/**
* The {@link differenceInHours} function options.
*/
/**
* @name differenceInHours
* @category Hour Helpers
* @summary Get the number of hours between the given dates.
*
* @description
* Get the number of hours between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options.
*
* @returns The number of hours
*
* @example
* // How many hours are between 2 July 2014 06:50:00 and 2 July 2014 19:00:00?
* const result = differenceInHours(
*   new Date(2014, 6, 2, 19, 0),
*   new Date(2014, 6, 2, 6, 50)
* )
* //=> 12
*/
function differenceInHours(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	const diff = (+laterDate_ - +earlierDate_) / millisecondsInHour;
	return getRoundingMethod(options?.roundingMethod)(diff);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMilliseconds.js
/**
* @name differenceInMilliseconds
* @category Millisecond Helpers
* @summary Get the number of milliseconds between the given dates.
*
* @description
* Get the number of milliseconds between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
*
* @returns The number of milliseconds
*
* @example
* // How many milliseconds are between
* // 2 July 2014 12:30:20.600 and 2 July 2014 12:30:21.700?
* const result = differenceInMilliseconds(
*   new Date(2014, 6, 2, 12, 30, 21, 700),
*   new Date(2014, 6, 2, 12, 30, 20, 600)
* )
* //=> 1100
*/
function differenceInMilliseconds(laterDate, earlierDate) {
	return +toDate(laterDate) - +toDate(earlierDate);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMinutes.js
/**
* The {@link differenceInMinutes} function options.
*/
/**
* @name differenceInMinutes
* @category Minute Helpers
* @summary Get the number of minutes between the given dates.
*
* @description
* Get the signed number of full (rounded towards 0) minutes between the given dates.
*
* @param dateLeft - The later date
* @param dateRight - The earlier date
* @param options - An object with options.
*
* @returns The number of minutes
*
* @example
* // How many minutes are between 2 July 2014 12:07:59 and 2 July 2014 12:20:00?
* const result = differenceInMinutes(
*   new Date(2014, 6, 2, 12, 20, 0),
*   new Date(2014, 6, 2, 12, 7, 59)
* )
* //=> 12
*
* @example
* // How many minutes are between 10:01:59 and 10:00:00
* const result = differenceInMinutes(
*   new Date(2000, 0, 1, 10, 0, 0),
*   new Date(2000, 0, 1, 10, 1, 59)
* )
* //=> -1
*/
function differenceInMinutes(dateLeft, dateRight, options) {
	const diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInMinute;
	return getRoundingMethod(options?.roundingMethod)(diff);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInSeconds.js
/**
* The {@link differenceInSeconds} function options.
*/
/**
* @name differenceInSeconds
* @category Second Helpers
* @summary Get the number of seconds between the given dates.
*
* @description
* Get the number of seconds between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options.
*
* @returns The number of seconds
*
* @example
* // How many seconds are between
* // 2 July 2014 12:30:07.999 and 2 July 2014 12:30:20.000?
* const result = differenceInSeconds(
*   new Date(2014, 6, 2, 12, 30, 20, 0),
*   new Date(2014, 6, 2, 12, 30, 7, 999)
* )
* //=> 12
*/
function differenceInSeconds(laterDate, earlierDate, options) {
	const diff = differenceInMilliseconds(laterDate, earlierDate) / 1e3;
	return getRoundingMethod(options?.roundingMethod)(diff);
}

// ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intlFormatDistance.js
/**
* The {@link intlFormatDistance} function options.
*/
/**
* The unit used to format the distance in {@link intlFormatDistance}.
*/
/**
* @name intlFormatDistance
* @category Common Helpers
* @summary Formats distance between two dates in a human-readable format
* @description
* The function calculates the difference between two dates and formats it as a human-readable string.
*
* The function will pick the most appropriate unit depending on the distance between dates. For example, if the distance is a few hours, it might return `x hours`. If the distance is a few months, it might return `x months`.
*
* You can also specify a unit to force using it regardless of the distance to get a result like `123456 hours`.
*
* See the table below for the unit picking logic:
*
* | Distance between dates | Result (past)  | Result (future) |
* | ---------------------- | -------------- | --------------- |
* | 0 seconds              | now            | now             |
* | 1-59 seconds           | X seconds ago  | in X seconds    |
* | 1-59 minutes           | X minutes ago  | in X minutes    |
* | 1-23 hours             | X hours ago    | in X hours      |
* | 1 day                  | yesterday      | tomorrow        |
* | 2-6 days               | X days ago     | in X days       |
* | 7 days                 | last week      | next week       |
* | 8 days-1 month         | X weeks ago    | in X weeks      |
* | 1 month                | last month     | next month      |
* | 2-3 months             | X months ago   | in X months     |
* | 1 quarter              | last quarter   | next quarter    |
* | 2-3 quarters           | X quarters ago | in X quarters   |
* | 1 year                 | last year      | next year       |
* | 2+ years               | X years ago    | in X years      |
*
* @param laterDate - The date
* @param earlierDate - The date to compare with.
* @param options - An object with options.
* See MDN for details [Locale identification and negotiation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl#locale_identification_and_negotiation)
* The narrow one could be similar to the short one for some locales.
*
* @returns The distance in words according to language-sensitive relative time formatting.
*
* @throws `date` must not be Invalid Date
* @throws `baseDate` must not be Invalid Date
* @throws `options.unit` must not be invalid Unit
* @throws `options.locale` must not be invalid locale
* @throws `options.localeMatcher` must not be invalid localeMatcher
* @throws `options.numeric` must not be invalid numeric
* @throws `options.style` must not be invalid style
*
* @example
* // What is the distance between the dates when the fist date is after the second?
* intlFormatDistance(
*   new Date(1986, 3, 4, 11, 30, 0),
*   new Date(1986, 3, 4, 10, 30, 0)
* )
* //=> 'in 1 hour'
*
* // What is the distance between the dates when the fist date is before the second?
* intlFormatDistance(
*   new Date(1986, 3, 4, 10, 30, 0),
*   new Date(1986, 3, 4, 11, 30, 0)
* )
* //=> '1 hour ago'
*
* @example
* // Use the unit option to force the function to output the result in quarters. Without setting it, the example would return "next year"
* intlFormatDistance(
*   new Date(1987, 6, 4, 10, 30, 0),
*   new Date(1986, 3, 4, 10, 30, 0),
*   { unit: 'quarter' }
* )
* //=> 'in 5 quarters'
*
* @example
* // Use the locale option to get the result in Spanish. Without setting it, the example would return "in 1 hour".
* intlFormatDistance(
*   new Date(1986, 3, 4, 11, 30, 0),
*   new Date(1986, 3, 4, 10, 30, 0),
*   { locale: 'es' }
* )
* //=> 'dentro de 1 hora'
*
* @example
* // Use the numeric option to force the function to use numeric values. Without setting it, the example would return "tomorrow".
* intlFormatDistance(
*   new Date(1986, 3, 5, 11, 30, 0),
*   new Date(1986, 3, 4, 11, 30, 0),
*   { numeric: 'always' }
* )
* //=> 'in 1 day'
*
* @example
* // Use the style option to force the function to use short values. Without setting it, the example would return "in 2 years".
* intlFormatDistance(
*   new Date(1988, 3, 4, 11, 30, 0),
*   new Date(1986, 3, 4, 11, 30, 0),
*   { style: 'short' }
* )
* //=> 'in 2 yr'
*/
function intlFormatDistance(laterDate, earlierDate, options) {
	let value = 0;
	let unit;
	const [laterDate_, earlierDate_] = normalizeDates(options?.in, laterDate, earlierDate);
	if (!options?.unit) {
		const diffInSeconds = differenceInSeconds(laterDate_, earlierDate_);
		if (Math.abs(diffInSeconds) < 60) {
			value = differenceInSeconds(laterDate_, earlierDate_);
			unit = "second";
		} else if (Math.abs(diffInSeconds) < 3600) {
			value = differenceInMinutes(laterDate_, earlierDate_);
			unit = "minute";
		} else if (Math.abs(diffInSeconds) < 86400 && Math.abs(differenceInCalendarDays(laterDate_, earlierDate_)) < 1) {
			value = differenceInHours(laterDate_, earlierDate_);
			unit = "hour";
		} else if (Math.abs(diffInSeconds) < 604800 && (value = differenceInCalendarDays(laterDate_, earlierDate_)) && Math.abs(value) < 7) unit = "day";
		else if (Math.abs(diffInSeconds) < 2629746) {
			value = differenceInCalendarWeeks(laterDate_, earlierDate_);
			unit = "week";
		} else if (Math.abs(diffInSeconds) < 7889238) {
			value = differenceInCalendarMonths(laterDate_, earlierDate_);
			unit = "month";
		} else if (Math.abs(diffInSeconds) < 31556952) {
			if (differenceInCalendarQuarters(laterDate_, earlierDate_) < 4) {
				value = differenceInCalendarQuarters(laterDate_, earlierDate_);
				unit = "quarter";
			} else {
				value = differenceInCalendarYears(laterDate_, earlierDate_);
				unit = "year";
			}
		} else {
			value = differenceInCalendarYears(laterDate_, earlierDate_);
			unit = "year";
		}
	} else {
		unit = options?.unit;
		if (unit === "second") value = differenceInSeconds(laterDate_, earlierDate_);
		else if (unit === "minute") value = differenceInMinutes(laterDate_, earlierDate_);
		else if (unit === "hour") value = differenceInHours(laterDate_, earlierDate_);
		else if (unit === "day") value = differenceInCalendarDays(laterDate_, earlierDate_);
		else if (unit === "week") value = differenceInCalendarWeeks(laterDate_, earlierDate_);
		else if (unit === "month") value = differenceInCalendarMonths(laterDate_, earlierDate_);
		else if (unit === "quarter") value = differenceInCalendarQuarters(laterDate_, earlierDate_);
		else if (unit === "year") value = differenceInCalendarYears(laterDate_, earlierDate_);
	}
	return new Intl.RelativeTimeFormat(options?.locale, {
		numeric: "auto",
		...options
	}).format(value, unit);
}

// ../../node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function r(e) {
	var t, f, n = "";
	if ("string" == typeof e || "number" == typeof e) n += e;
	else if ("object" == typeof e) if (Array.isArray(e)) {
		var o = e.length;
		for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
	} else for (f in e) e[f] && (n && (n += " "), n += f);
	return n;
}
function clsx() {
	for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
	return n;
}

// src/styles.less?inline
var styles_default = "#wsp-sounding svg {\n  touch-action: none;\n}\n#wsp-sounding svg text {\n  fill: var(--color-text-primary);\n}\n#wsp-sounding svg text a {\n  fill: var(--color-text-link);\n}\n#wsp-sounding .wsp-message {\n  display: grid;\n  align-items: center;\n  text-align: center;\n  border: 1px solid lightgray;\n}\n#wsp-sounding #wsp-zoom {\n  cursor: pointer;\n  transform: scale(1.2);\n}\n#wsp-sounding #wsp-zoom rect {\n  fill: #fff;\n}\n#wsp-sounding #wsp-zoom path {\n  fill: var(--color-orange);\n}\n#wsp-sounding .layer-icon {\n  cursor: pointer;\n}\n#wsp-sounding .layer-icon rect {\n  fill: transparent;\n}\n#wsp-sounding .layer-icon path {\n  opacity: 0.3;\n}\n#wsp-sounding .layer-icon .sublabel {\n  opacity: 0.75;\n  fill: #111;\n  stroke: #fff;\n  stroke-width: 2.5px;\n  stroke-linejoin: round;\n  paint-order: stroke fill;\n  font-size: 12px;\n  text-anchor: middle;\n  user-select: none;\n  pointer-events: none;\n}\n#wsp-sounding .layer-icon:hover path {\n  opacity: 0.8;\n}\n#wsp-sounding .layer-icon.has-rain path {\n  fill: var(--color-blue, #005eff);\n  opacity: 0.4;\n}\n#wsp-sounding .layer-icon.active path {\n  opacity: 1;\n  fill: var(--color-orange);\n}\n#wsp-sounding .graph {\n  shape-rendering: geometricprecision;\n}\n#wsp-sounding .graph .background {\n  fill: white;\n  stroke: none;\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph .border {\n  fill: none;\n  stroke: gray;\n  stroke-width: 1;\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph text {\n  fill: black;\n  stroke: none;\n  filter: url(#outline);\n  font-size: 13px;\n}\n#wsp-sounding .graph .surface {\n  fill: #8f6d4d;\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph .line {\n  stroke-width: 3;\n}\n#wsp-sounding .graph path {\n  fill: none;\n  stroke-linejoin: round;\n}\n#wsp-sounding .graph .boundary {\n  stroke: darkgray;\n  stroke-width: 1px;\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph .cursor line {\n  stroke: darkgray;\n  stroke-dasharray: 2;\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph .cursor text {\n  dominant-baseline: hanging;\n}\n#wsp-sounding .graph .cursor text.altitude,\n#wsp-sounding .graph .cursor text.speed {\n  text-anchor: end;\n}\n#wsp-sounding .graph .cursor.bottom text {\n  dominant-baseline: auto;\n}\n#wsp-sounding .graph path.cumulus {\n  stroke: #030104;\n  fill: lightyellow;\n  stroke-width: 2;\n  vector-effect: non-scaling-stroke;\n}\n#wsp-sounding .graph path.cumulus.bg {\n  stroke-width: 1;\n  opacity: 0.7;\n  vector-effect: non-scaling-stroke;\n}\n@keyframes cumulus-drift {\n  from {\n    transform: translate3d(0, 0, 0);\n  }\n  to {\n    transform: translate3d(340px, 0, 0);\n  }\n}\n#wsp-sounding .graph .cumulus-drift {\n  animation: cumulus-drift linear infinite;\n  opacity: 0.5;\n}\n#wsp-sounding .graph .cumulus-drift.slow {\n  animation-duration: 80s;\n}\n#wsp-sounding .graph .cumulus-drift.fast {\n  animation-duration: 60s;\n}\n#wsp-sounding .graph.skewt #wsp-watermark text {\n  text-anchor: middle;\n}\n#wsp-sounding .graph.skewt #wsp-watermark .title {\n  fill: #ddd;\n  font-size: 30px;\n  dominant-baseline: auto;\n}\n#wsp-sounding .graph.skewt #wsp-watermark .subtitle {\n  fill: #999;\n  font-size: 13px;\n  dominant-baseline: hanging;\n}\n#device-desktop #wsp-sounding .graph.skewt #wsp-watermark text {\n  fill: #eee;\n}\n#device-desktop #wsp-sounding .graph.skewt #wsp-watermark .title {\n  dominant-baseline: middle;\n}\n#device-desktop #wsp-sounding .graph.skewt #wsp-watermark .subtitle {\n  fill: none;\n}\n#wsp-sounding .graph.skewt text.temperature {\n  fill: red;\n}\n#wsp-sounding .graph.skewt text.dewpoint {\n  fill: steelblue;\n}\n#wsp-sounding .graph.skewt .line .temperature {\n  stroke: red;\n}\n#wsp-sounding .graph.skewt .line .dewpoint {\n  stroke: steelblue;\n}\n#wsp-sounding .graph.skewt .axis path {\n  stroke-width: 0.3;\n}\n#wsp-sounding .graph.skewt .axis .dry-adiabatic {\n  stroke: green;\n}\n#wsp-sounding .graph.skewt .axis .wet-adiabatic {\n  stroke: green;\n  stroke-dasharray: 4 6;\n}\n#wsp-sounding .graph.skewt .axis .isotherm {\n  stroke: darkred;\n}\n#wsp-sounding .graph.skewt .axis .isotherm .zero {\n  stroke-width: 1;\n  font-weight: bold;\n}\n#wsp-sounding .graph.skewt .axis .isohume {\n  stroke: blue;\n  stroke-dasharray: 4 6;\n}\n#wsp-sounding .graph.skewt .axis .altitude {\n  stroke: lightgray;\n}\n#wsp-sounding .graph.skewt .axis .altitude line {\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph.skewt .isotherm text {\n  fill: darkred;\n}\n#wsp-sounding .graph.skewt .cloud rect {\n  shape-rendering: crispedges;\n}\n#wsp-sounding .graph.skewt .cloud .cirrus {\n  filter: url(#outline);\n}\n#wsp-sounding .graph.skewt .parcel .line {\n  stroke: green;\n}\n#wsp-sounding .graph.skewt .parcel .isohume {\n  stroke: steelblue;\n  stroke-width: 1px;\n  stroke-dasharray: 3;\n}\n#wsp-sounding .graph.skewt .parcel text {\n  text-anchor: end;\n  dominant-baseline: hanging;\n}\n#wsp-sounding .graph.wind text.speed {\n  fill: purple;\n}\n#wsp-sounding .graph.wind .axis .speed {\n  stroke: lightgray;\n}\n#wsp-sounding .graph.wind .axis line {\n  shape-rendering: crispedges;\n}\n#device-desktop #plugin-windy-plugin-fxc-soundings .plugin__content {\n  padding: 25px !important;\n  display: grid;\n  grid-template-rows: auto 1fr;\n}\n#wsp-title #wsp-icon {\n  position: relative;\n  top: -3px;\n  margin-right: 0.3em;\n  vertical-align: middle;\n}\n#wsp-title #wsp-dev {\n  position: absolute;\n  bottom: -3px;\n  left: 35px;\n}\n#wsp-title #wsp-version {\n  margin-left: 0.5em;\n}\n#device-desktop #wsp-sounding {\n  display: grid;\n  justify-items: stretch;\n  grid-template-rows: auto 1fr auto;\n}\n#wsp-sounding #wsp-model {\n  padding: 1em 0 0;\n}\n#wsp-sounding #wsp-model dl {\n  display: grid;\n  grid-gap: 8px 16px;\n  grid-template-columns: max-content;\n  align-items: center;\n}\n#wsp-sounding #wsp-model dt {\n  font-style: italic;\n}\n#wsp-sounding #wsp-model dd {\n  font-weight: 500;\n  grid-column-start: 2;\n}\n#wsp-sounding #wsp-model select {\n  background: inherit;\n  color: inherit;\n  border: 1px solid rgba(236, 236, 236);\n  border-radius: 2em;\n  padding: 0.3em 0.6em;\n  font-size: inherit;\n  font-family: inherit;\n  font-weight: 500;\n  cursor: pointer;\n}\n#wsp-sounding #wsp-model select option {\n  background: #333;\n  color: #fff;\n}\n#wsp-sounding #wsp-flyto {\n  padding-top: 1em;\n}\n#wsp-sounding #wsp-flyto .button {\n  line-height: 1em;\n  padding: 0.3em 0.6em;\n  margin: 0.1em 0.2em;\n}\n#wsp-sounding #wsp-flyto .button:hover {\n  background-color: var(--color-gray);\n}\n#wsp-sounding #wsp-flyto .button.selected {\n  background-color: var(--color-orange);\n}\n#wsp-sounding #wsp-sponsor {\n  padding: 0.5em;\n  text-align: center;\n  background-color: var(--color-gray-dark);\n}\n#device-mobile #plugin-windy-plugin-fxc-soundings .plugin__content {\n  pointer-events: initial;\n}\n#plugin-windy-plugin-fxc-soundings.plugin-mobile-bottom-small {\n  padding: 0;\n  max-height: fit-content !important;\n}\n#plugin-windy-plugin-fxc-soundings.plugin-mobile-bottom-small .desktop-only {\n  display: none;\n}\n#plugin-windy-plugin-fxc-soundings.plugin-mobile-bottom-small .plugin__content {\n  position: initial;\n}\n#wsp-sounding #wsp-resize {\n  cursor: move;\n}\n#wsp-sounding #wsp-resize rect {\n  fill: lightgray;\n  stroke: black;\n  stroke-width: 0.3px;\n}\n#wsp-sounding #wsp-resize line {\n  stroke: darkgrey;\n  stroke-width: 2px;\n}\n#wsp-sounding #wsp-favorite {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  padding: 10px 0;\n  margin: 0;\n  background-color: var(--color-red);\n}\n#wsp-sounding #wsp-favorite > div {\n  cursor: pointer;\n}\n#wsp-sounding #wsp-favorite .select {\n  width: 100%;\n  text-align: center;\n  white-space: nowrap;\n}\n#wsp-sounding #wsp-favorite .select:before,\n#wsp-sounding #wsp-favorite .select:after {\n  display: inline-block;\n  position: relative;\n  top: -2px;\n}\n#wsp-sounding #wsp-favorite .select:after {\n  transform-origin: center center;\n  transition: transform 0.3s;\n  transform: rotate(-90deg);\n}\n#wsp-sounding #wsp-favorite .select.active::after {\n  transform: rotate(0);\n}\n#wsp-sounding #wsp-favorite .select small {\n  padding: 0 5px;\n  display: inline-block;\n  max-width: 120px;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\n#wsp-sounding .options {\n  padding: 5px;\n  width: 100%;\n  background-color: var(--color-red);\n  text-align: center;\n}\n#wsp-sounding .options > span {\n  display: inline-block;\n  border-radius: 1em;\n  padding: 2px 5px;\n  margin: 0 5px;\n}\n#wsp-sounding .options > span.selected {\n  background-color: var(--color-red-light);\n}\n#wsp-sounding {\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n#wsp-sounding p {\n  margin: 0 0 0.3em;\n  padding: 0;\n}\n#wsp-sounding a {\n  font-weight: bold;\n}\n";

// src/util/utils.ts
var METEOBLUE_AI_MODEL = "mblue";
var DEFAULT_MODEL = "ecmwf";
var SUPPORTED_MODELS = [
	/^ecmwf$/,
	/^gfs$/,
	/^nam/,
	/^rrfs/,
	/^icon/,
	/^hrrr/,
	/^ukv$/,
	/^arome\w+/,
	/^bomAccess/,
	/^czeAladin$/,
	/^canHrdps$/,
	/^jmaMsm$/,
	/^mblue$/
];
/**
* Injects CSS styles into the document.
*
* In development, imports `./styles.less` to enable Vite's CSS injection and HMR runtime
* so that editing Less files updates styles live in the browser without reloading.
* In production, inlines the compiled Less CSS into a `<style id="wsp-plugin-styles">` tag in `<head>`.
*/
function injectStyles() {
	{
		const { head } = document;
		let style = document.getElementById("wsp-plugin-styles");
		if (!style) {
			style = document.createElement("style");
			style.id = "wsp-plugin-styles";
			head.appendChild(style);
		}
		style.textContent = styles_default;
	}
}
function getFavLabel(fav) {
	return fav.title || "";
}
function formatTimestamp(ts) {
	return new Date(ts).toLocaleString([], {
		day: "numeric",
		month: "short",
		hour: "numeric",
		minute: "2-digit"
	});
}
/**
* Returns the supported model name based on the provided windy model name.
*
* Some models only include surface data and can not be used for soundings.
*/
function getSupportedModelName(windyModelName) {
	return isSupportedModelName(windyModelName) ? windyModelName : DEFAULT_MODEL;
}
/**
* Checks if a Windy model name is supported for soundings.
*
* Some models only include surface data and can not be used for soundings.
*
* @param windyModelName - The Windy model name to check.
* @returns True if the model is supported, false otherwise.
*/
function isSupportedModelName(windyModelName) {
	return SUPPORTED_MODELS.some((prefix) => prefix.test(windyModelName));
}
/**
* Returns the sorted list of supported model names for soundings at a given location.
*/
function getAvailableModels(location) {
	const models = W.models.getAllPointProducts(location).filter((model) => isSupportedModelName(model));
	if (!models.includes("mblue")) models.push(METEOBLUE_AI_MODEL);
	return models.sort();
}
/**
* Returns a code from a location (lat, lon).
*
* There is a bug in windy when lat or lon are strings (infinite loop).
* And sometimes favorites location are strings.
*/
function latLon2Str({ lat, lon }) {
	return W.utils.latLon2str({
		lat: Number(lat),
		lon: Number(lon)
	});
}
/**
* Checks if a given string or number represents a valid finite number.
*
* @param value
* @returns Whether the value represents a valid finite number.
*/
function isValidNumber(value) {
	if (typeof value === "string" && value.trim() === "") return false;
	return Number.isFinite(Number(value));
}
/**
* Formats the altitude for a given map level identifier according to user preference (m or ft).
*
* @param level - The Windy map level identifier (e.g. 'surface', '100m', '850h', '700h').
* @param unit - User's preferred altitude unit ('m' or 'ft'). Defaults to 'm'.
* @returns Formatted altitude string with units (e.g. 'Surface', '1500m', '5000ft', '10kft', '10.4km').
*/
function formatLayerAltitude(level, unit = "m") {
	if (!level || level === "surface") return "Surface";
	const levelData = W.rootScope?.levelsData?.[level];
	if (levelData) {
		const val = unit === "ft" ? levelData[3] : levelData[2];
		if (val >= 1e4) return `${Number((val / 1e3).toFixed(1))}k${unit}`;
		return `${val}${unit}`;
	}
	return level;
}
/**
* Formats rain amount in mm according to user preference (mm or in).
*
* @param rainMm - The rain amount in millimeters.
* @param unit - User's preferred rain unit ('mm' or 'in'). Defaults to 'mm'.
* @returns Formatted rain string (e.g. '0mm', '1.2mm', '0.05in').
*/
function formatRainAmount(rainMm, unit = "mm") {
	if (rainMm == null || isNaN(rainMm) || rainMm <= 0) return `0${unit}`;
	const conv = W.metrics?.rain?.conv?.[unit];
	const value = conv ? Number(conv.conversion(rainMm)) : unit === "in" ? rainMm / 25.4 : rainMm;
	const precision = conv?.precision ?? (unit === "in" ? 2 : 1);
	return `${Number(value.toFixed(precision))}${unit}`;
}

// ../../node_modules/.pnpm/preact@10.29.8/node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
init_preact_module();
var f = 0;
var i = Array.isArray;
function u(e, t, n, o, i, u) {
	t || (t = {});
	var a, c, p = t;
	if ("ref" in p) for (c in p = {}, t) "ref" == c ? a = t[c] : p[c] = t[c];
	var l = {
		type: e,
		props: p,
		key: n,
		ref: a,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: --f,
		__i: -1,
		__u: 0,
		__source: i,
		__self: u
	};
	if ("function" == typeof e && (a = e.defaultProps)) for (c in a) void 0 === p[c] && (p[c] = a[c]);
	return l$1.vnode && l$1.vnode(l), l;
}

// src/components/favorites.tsx
init_hooks_module();
function Favorites({ favorites, location, locationLabel, isMobile, onSelected, onSelectModel, modelName }) {
	const locationStr = latLon2Str(location);
	const [isModelExpanded, setIsModelExpanded] = d(false);
	const [isLocationExpanded, setIsLocationExpanded] = d(false);
	function toggleModelSelect() {
		const expanded = !isModelExpanded;
		if (expanded) setIsLocationExpanded(false);
		setIsModelExpanded(expanded);
	}
	function toggleLocationSelect() {
		const expanded = !isLocationExpanded;
		if (expanded) setIsModelExpanded(false);
		setIsLocationExpanded(expanded);
	}
	if (isMobile) {
		const models = getAvailableModels(location);
		return /* @__PURE__ */ u(S, { children: [
			/* @__PURE__ */ u("section", {
				id: "wsp-favorite",
				children: [/* @__PURE__ */ u("div", {
					className: clsx("select", { active: isModelExpanded }),
					"data-icon": "w",
					"data-icon-after": "g",
					onClick: toggleModelSelect,
					children: /* @__PURE__ */ u("small", {
						className: "size-m",
						children: W.products[modelName]?.modelName ?? modelName
					})
				}), /* @__PURE__ */ u("div", {
					className: clsx("select", { active: isLocationExpanded }),
					"data-icon": "D",
					"data-icon-after": "g",
					onClick: toggleLocationSelect,
					children: /* @__PURE__ */ u("small", {
						className: "size-m",
						children: locationLabel
					})
				})]
			}),
			isModelExpanded && /* @__PURE__ */ u("div", {
				className: "options",
				children: models.map((model) => /* @__PURE__ */ u("span", {
					className: clsx({ selected: model === modelName }),
					onClick: () => {
						onSelectModel?.(model);
						setIsModelExpanded(false);
					},
					children: W.products[model]?.modelName ?? model
				}, model))
			}),
			isLocationExpanded && /* @__PURE__ */ u("div", {
				className: "options",
				children: favorites.length === 0 ? /* @__PURE__ */ u("p", { children: "You do not have any favorites" }) : favorites.map((favorite) => /* @__PURE__ */ u("span", {
					className: clsx({ selected: latLon2Str(favorite) === locationStr }),
					onClick: () => {
						onSelected({
							lat: favorite.lat,
							lon: favorite.lon
						});
					},
					children: getFavLabel(favorite)
				}, latLon2Str(favorite)))
			})
		] });
	}
	if (favorites.length == 0) return /* @__PURE__ */ u("div", {
		id: "wsp-flyto",
		className: "size-m",
		children: [/* @__PURE__ */ u("span", {
			"data-icon": "m",
			className: "fg-icons"
		}), " Add favorites to windy to quickly check different locations."]
	});
	return /* @__PURE__ */ u("div", {
		id: "wsp-flyto",
		className: "size-m",
		children: favorites.map((favorite) => {
			return /* @__PURE__ */ u(S, { children: /* @__PURE__ */ u("div", {
				className: clsx("button button--transparent", { selected: latLon2Str(favorite) === locationStr }),
				onClick: () => onSelected({
					lat: favorite.lat,
					lon: favorite.lon
				}),
				children: getFavLabel(favorite)
			}) });
		})
	});
}

// src/components/loading.tsx
function LoadingIndicator({ width, height }) {
	return /* @__PURE__ */ u("svg", {
		width,
		height,
		children: [/* @__PURE__ */ u("rect", {
			width,
			height,
			fill: "#eee"
		}), /* @__PURE__ */ u("g", {
			transform: `translate(${width / 2 - 9} ${height / 2 - 9}) scale(3)`,
			children: /* @__PURE__ */ u("circle", {
				r: "18",
				stroke: "black",
				fill: "none",
				"stroke-width": "2",
				"stroke-dasharray": "90 20",
				children: /* @__PURE__ */ u("animateTransform", {
					attributeName: "transform",
					type: "rotate",
					from: "0",
					to: "360",
					dur: "1s",
					repeatCount: "indefinite"
				})
			})
		})]
	});
}

// src/components/message.tsx
function Message({ width, height, message }) {
	return /* @__PURE__ */ u("div", {
		className: "wsp-message",
		style: {
			height: `${height}px`,
			width: `${width}px`
		},
		children: /* @__PURE__ */ u("div", { children: message })
	});
}

// src/components/parcel.tsx
var CUMULUS_PATH = "M26 24H6a4 4 0 0 1-1-7.9A7.2 7.2 0 0 1 5 15a7 7 0 0 1 13.7-2 4.5 4.5 0 0 1 2.8-1c2.3 0 4.2 1.8 4.5 4a4 4 0 0 1 0 8z";
var CUMULUS_SMALL_CLOUDS = [
	{
		x: 55,
		y: 118,
		scale: .95
	},
	{
		x: 108,
		y: 82,
		scale: 1.1
	},
	{
		x: 158,
		y: 35,
		scale: .85
	},
	{
		x: 232,
		y: 132,
		scale: .9
	},
	{
		x: 282,
		y: 112,
		scale: 1.05
	},
	{
		x: 308,
		y: 38,
		scale: .8
	},
	{
		x: 318,
		y: 88,
		scale: 1.15
	}
];
var CUMULUS_LARGE_CLOUDS = [
	{
		x: 30,
		y: 48,
		scale: 1.25
	},
	{
		x: 82,
		y: 24,
		scale: 1.35
	},
	{
		x: 135,
		y: 140,
		scale: 1.3
	},
	{
		x: 184,
		y: 98,
		scale: 1.48
	},
	{
		x: 208,
		y: 22,
		scale: 1.22
	},
	{
		x: 258,
		y: 64,
		scale: 1.42
	},
	{
		x: 42,
		y: 142,
		scale: 1.35
	}
];
function CumulusPattern() {
	return /* @__PURE__ */ u(S, { children: [/* @__PURE__ */ u("pattern", {
		id: "cumulus-pattern-slow",
		patternUnits: "userSpaceOnUse",
		width: "340",
		height: "160",
		children: /* @__PURE__ */ u("g", {
			fill: "lightyellow",
			stroke: "#030104",
			strokeWidth: "1",
			opacity: "0.7",
			children: CUMULUS_SMALL_CLOUDS.map(({ x, y, scale }, i) => /* @__PURE__ */ u("path", {
				className: "cumulus bg",
				vectorEffect: "non-scaling-stroke",
				transform: `translate(${x}, ${y}) scale(${scale}) translate(-15, -15.5)`,
				d: CUMULUS_PATH
			}, i))
		})
	}), /* @__PURE__ */ u("pattern", {
		id: "cumulus-pattern-fast",
		patternUnits: "userSpaceOnUse",
		width: "340",
		height: "160",
		children: /* @__PURE__ */ u("g", {
			fill: "lightyellow",
			stroke: "#030104",
			strokeWidth: "1",
			opacity: "0.7",
			children: CUMULUS_LARGE_CLOUDS.map(({ x, y, scale }, i) => /* @__PURE__ */ u("path", {
				className: "cumulus bg",
				vectorEffect: "non-scaling-stroke",
				transform: `translate(${x}, ${y}) scale(${scale}) translate(-15, -15.5)`,
				d: CUMULUS_PATH
			}, i))
		})
	})] });
}
function Parcel({ parcel, width, pathGenerator, pressureToPxScale, formatAltitude }) {
	const parts = [];
	const thermalTopY = Math.round(pressureToPxScale(parcel.thermalTopPressure));
	if (parcel.cloudTopPressure) {
		const cloudTopY = Math.round(pressureToPxScale(parcel.cloudTopPressure));
		const h = thermalTopY - cloudTopY;
		parts.push(/* @__PURE__ */ u("g", {
			clipPath: "url(#convective-clip)",
			children: [
				/* @__PURE__ */ u("defs", { children: /* @__PURE__ */ u("clipPath", {
					id: "convective-clip",
					children: /* @__PURE__ */ u("rect", {
						x: 0,
						y: cloudTopY,
						width,
						height: h
					})
				}) }),
				/* @__PURE__ */ u("rect", {
					className: "cumulus-drift slow",
					x: -340,
					y: cloudTopY,
					width: width + 340,
					height: h,
					fill: "url(#cumulus-pattern-slow)"
				}),
				/* @__PURE__ */ u("rect", {
					className: "cumulus-drift fast",
					x: -340,
					y: cloudTopY,
					width: width + 340,
					height: h,
					fill: "url(#cumulus-pattern-fast)"
				})
			]
		}, "cumulus-layer"), /* @__PURE__ */ u(Cumulus, {
			x: width,
			y: thermalTopY
		}, "cumulus-icon"), /* @__PURE__ */ u("line", {
			className: "boundary",
			x1: 0,
			y1: cloudTopY,
			x2: width,
			y2: cloudTopY
		}, "cloud-top-line"));
	}
	parts.push(/* @__PURE__ */ u("line", {
		className: "boundary",
		x1: 0,
		y1: thermalTopY,
		x2: width,
		y2: thermalTopY
	}, "thermal-top-line"), /* @__PURE__ */ u("text", {
		className: "tick",
		y: thermalTopY + 4,
		x: width - 7,
		children: formatAltitude(parcel.thermalTopElev)
	}, "elev-tick"), /* @__PURE__ */ u("path", {
		className: "line",
		d: pathGenerator([...parcel.dry, ...parcel.wet])
	}, "trajectory"), /* @__PURE__ */ u("path", {
		className: "isohume",
		d: pathGenerator(parcel.isohume)
	}, "isohume"));
	return /* @__PURE__ */ u("g", {
		className: "parcel",
		children: parts
	});
}
function Cumulus({ x, y }) {
	return /* @__PURE__ */ u("path", {
		className: "cumulus",
		transform: `translate(${x - 36}, ${y - 28})`,
		d: CUMULUS_PATH
	});
}

// src/util/math.ts
function linearInterpolate(x1, y1, x2, y2, x, lerpFn = lerp) {
	if (x1 == x2) return y1;
	const w = (x - x1) / (x2 - x1);
	const isArrayY1 = Array.isArray(y1);
	const isArrayY2 = Array.isArray(y2);
	if (isArrayY1 && isArrayY2) {
		const len = Math.min(y1.length, y2.length);
		const ys = [];
		for (let i = 0; i < len; i++) ys.push(lerpFn(y1[i], y2[i], w));
		return ys;
	}
	if (!isArrayY1 && !isArrayY2) return lerpFn(y1, y2, w);
	throw new Error("Invalid arguments");
}
function sampleAt(xs, ys, targetXs, lerpFn = lerp) {
	const xsIsArray = Array.isArray(targetXs);
	const xArray = xsIsArray ? targetXs : [targetXs];
	if (xs.length === 0 || ys.length === 0) {
		const fallback = 0;
		return xsIsArray ? xArray.map(() => fallback) : fallback;
	}
	if (xs.length === 1) return xsIsArray ? xArray.map(() => ys[0]) : ys[0];
	const descOrder = xs[0] > xs[xs.length - 1];
	const values = xArray.map((tx) => {
		let index = xs.findIndex((x) => descOrder ? x <= tx : x >= tx);
		if (index == -1) index = xs.length - 1;
		else if (index == 0) index = 1;
		return linearInterpolate(xs[index - 1], ys[index - 1], xs[index], ys[index], tx, lerpFn);
	});
	return xsIsArray ? values : values[0];
}
/**
* Finds the first intersection point between two lines defined by sets of x and y coordinates.
*
* Both sets of x coordinates must be sorted in ascending order.
* Both sets of x and y coordinates must have the same length.
*
* @param x1s - The x-coordinates of the first line.
* @param y1s - The y-coordinates of the first line.
* @param x2s - The x-coordinates of the second line.
* @param y2s - The y-coordinates of the second line.
* @returns The x and y coordinates of the first intersection point, or undefined if no intersection is found.
*
* @example
* ```typescript
* const x1s = [0, 10, 20];
* const y1s = [10, 20, 30];
* const x2s = [5, 15, 25];
* const y2s = [15, 25, 35];
* firstIntersection(x1s, y1s, x2s, y2s); // [10, 20]
* ```
*/
function firstIntersection(x1s, y1s, x2s, y2s) {
	if (x1s.length == 0 || x2s.length == 0 || y1s.length == 0 || y2s.length == 0) throw new Error("Invalid arguments");
	const min = Math.max(x1s[0], x2s[0]);
	const max = Math.min(x1s.at(-1), x2s.at(-1));
	const xs = Array.from(/* @__PURE__ */ new Set([...x1s, ...x2s])).filter((x) => x >= min && x <= max).sort((a, b) => Number(a) > Number(b) ? 1 : -1);
	const iy1s = sampleAt(x1s, y1s, xs);
	const iy2s = sampleAt(x2s, y2s, xs);
	for (let index = 0; index < xs.length - 1; index++) {
		const y11 = iy1s[index];
		const y21 = iy2s[index];
		const x1 = xs[index];
		if (y11 == y21) return [x1, y11];
		const y12 = iy1s[index + 1];
		const y22 = iy2s[index + 1];
		if (Math.sign(y21 - y11) != Math.sign(y22 - y12)) {
			const width = xs[index + 1] - x1;
			const slope1 = (y12 - y11) / width;
			const slope2 = (y22 - y21) / width;
			const dx = (y21 - y11) / (slope1 - slope2);
			const dy = dx * slope1;
			return [x1 + dx, y11 + dy];
		}
	}
}
/**
* Zips two arrays into an array of tuples.
*
* @param a - The first array.
* @param b - The second array.
* @returns An array of tuples, where each tuple contains an element from `a` and an element from `b` at the same index.
*
* @example
* ```typescript
* zip([1, 2, 3], ['a', 'b', 'c']); // [[1, 'a'], [2, 'b'], [3, 'c']]
* ```
*/
function zip(a, b) {
	return a.map((v, i) => [v, b[i]]);
}
/**
* Creates a linear scale function.
*
* @param from - The range of the input values.
* @param to - The range of the output values.
* @returns A function that scales values linearly.
*
* @example
* ```typescript
* const scale = scaleLinear([0, 10], [0, 100]);
* scale(5); // 50
* scale.invert(50); // 5
* ```
*/
function scaleLinear(from, to) {
	const scale = (v) => sampleAt(from, to, v);
	scale.invert = (v) => sampleAt(to, from, v);
	return scale;
}
/**
* Creates a logarithmic scale function.
*
* @param from - The range of the input values.
* @param to - The range of the output values.
* @returns A function that scales values logarithmically.
*/
function scaleLog(from, to) {
	from = from.map(Math.log);
	const scale = (v) => sampleAt(from, to, Math.log(v));
	scale.invert = (v) => Math.exp(sampleAt(to, from, v));
	return scale;
}
/**
* Creates a composed scale function by applying multiple scales in sequence.
*
* @param scales - The scales to compose.
* @returns A function that applies the scales in sequence.
*/
function composeScales(...scales) {
	const scale = (value) => {
		let result = value;
		for (const scale of scales) result = scale(result);
		return result;
	};
	scale.invert = (value) => {
		let result = value;
		for (let i = scales.length - 1; i >= 0; i--) result = scales[i].invert(result);
		return result;
	};
	return scale;
}
/**
* Creates a function that converts an array of points to an SVG path string.
*
* @param scaleX - A function that scales the x-coordinate of a point.
* @param scaleY - A function that scales the y-coordinate of a point.
* @param numDigits - number of digits in the coordinates.
* @returns A function that takes an array of points and returns an SVG path string.
*/
function svgPath(scaleX, scaleY, numDigits = 0) {
	return (d) => {
		let lastX = 0;
		let lastY = 0;
		const points = d.map(([x, y]) => {
			const scaledX = round(scaleX([x, y]), numDigits);
			const scaledY = round(scaleY([x, y]), numDigits);
			const coordinates = `${scaledX - lastX},${scaledY - lastY}`;
			lastX = scaledX;
			lastY = scaledY;
			return coordinates;
		});
		return points.length > 1 ? "M" + points.join("l") : "";
	};
}
/**
* Linearly interpolates between two values.
*
* @param v0 - The starting value.
* @param v1 - The ending value.
* @param weight - The interpolation weight, between 0 and 1.
* @returns The interpolated value.
*
* @example
* ```typescript
* lerp(0, 10, 0.5); // 5
* ```
*/
function lerp(v0, v1, weight) {
	return v0 + weight * (v1 - v0);
}
/**
* Linearly interpolates between two angles in degrees along the shortest angular distance (shortest arc)
*
* Notes:
* - This function handles wrapping around 360 degrees.
* - The return value is normalized to the range [0, 360).
* *
* @param a - Starting angle in degrees.
* @param b - Ending angle in degrees.
* @param weight - Interpolation weight, where 0 returns `a` and 1 returns `b`.
* @returns The interpolated angle in degrees, normalized to [0, 360).
*/
function lerpAngleDegree(a, b, weight) {
	return ((a + (((b - a) % 360 + 540) % 360 - 180) * weight) % 360 + 360) % 360;
}
/**
* Rounds a number to a specified number of decimal places.
*
* @param value - The number to round.
* @param numDigits - The number of decimal places to round to.
* @returns The rounded number.
*
* @example
* ```typescript
* round(1.2345, 2); // 1.23
* ```
*/
function round(value, numDigits) {
	const multiplier = 10 ** numDigits;
	return Math.round(value * multiplier) / multiplier;
}

// src/util/atmosphere.ts
var Rd = 287;
var Cpd = 1005;
var epsilon = 18.01528 / 28.9644;
var Lv = 2501e3;
var satPressure0c = 6.112;
var CELSIUS_TO_K = 273.15;
var L$1 = -.0065;
var G = 9.80665;
/**
* Computes the temperature at the given pressure assuming dry adiabatic processes.
*
* @param pressure - The pressure.
* @param tempK0 - The starting temperature in Kelvin at pressure0.
* @param pressure0 - The starting pressure.
* @returns The temperature in Kelvin.
*/
function dryLapse(pressure, tempK0, pressure0) {
	return tempK0 * (pressure / pressure0) ** (Rd / Cpd);
}
/**
* Computes the mixing ratio of a gas.
*
* @param partialPressure - The partial pressure of the gas.
* @param totalPressure - The total pressure.
* @param molecularWeightRatio - The ratio of the molecular weight of the gas to the molecular weight of dry air. Defaults to the ratio for water vapor.
* @returns The mixing ratio of the gas.
*/
function mixingRatio(partialPressure, totalPressure, molecularWeightRatio = epsilon) {
	return molecularWeightRatio * partialPressure / (totalPressure - partialPressure);
}
/**
* Computes the saturation mixing ratio of water vapor.
*
* @param pressure - The pressure.
* @param tempK - The temperature in Kelvin.
* @returns The saturation mixing ratio of water vapor.
*/
function saturationMixingRatio(pressure, tempK) {
	return mixingRatio(saturationVaporPressure(tempK), pressure);
}
/**
* Computes the saturation water vapor (partial) pressure.
*
* @param tempK - The temperature in Kelvin.
* @returns The saturation water vapor pressure.
*/
function saturationVaporPressure(tempK) {
	const tC = tempK - CELSIUS_TO_K;
	return satPressure0c * Math.exp(17.67 * tC / (tC + 243.5));
}
/**
* Computes the temperature gradient assuming liquid saturation process.
*
* @param pressure - The pressure.
* @param tempK - The temperature in Kelvin.
* @returns The temperature gradient in Kelvin per hPa.
*/
function wetTempGradient(pressure, tempK) {
	const rs = saturationMixingRatio(pressure, tempK);
	return (Rd * tempK + Lv * rs) / (Cpd + Lv ** 2 * rs * epsilon / (Rd * tempK ** 2)) / pressure;
}
/**
* Computes water vapor (partial) pressure.
*
* @param pressure - The total pressure.
* @param mixing - The mixing ratio of water vapor.
* @returns The water vapor pressure.
*/
function vaporPressure(pressure, mixing) {
	return pressure * mixing / (epsilon + mixing);
}
/**
* Computes the ambient dewpoint given the vapor (partial) pressure.
*
* @param pressure - The vapor pressure.
* @returns The dewpoint in Kelvin.
*/
function dewpoint(pressure) {
	const val = Math.log(pressure / satPressure0c);
	return CELSIUS_TO_K + 243.5 * val / (17.67 - val);
}
/**
* Computes the elevation given the pressure using the barometric formula.
*
* @param pressure - The pressure.
* @param seaLevelPressure - The pressure at sea level. Defaults to 1013.25 hPa.
* @returns The elevation in meters.
*/
function getElevation(pressure, seaLevelPressure = 1013.25) {
	return 288.15 / L$1 * ((pressure / seaLevelPressure) ** (.0065 * Rd / G) - 1);
}
/**
* Computes the trajectory of a parcel of air, considering dry, wet, and isohume processes.
*
* @param levels - The pressure levels, in descending order.
* @param ghByLevel - The geopotential heights in meters corresponding to the pressure levels.
* @param tempByLevel - The temperatures in Kelvin corresponding to the pressure levels.
* @param thermalDeltaTemp - Thermal start temp relative to local temp in Kelvin.
* @param surfaceElevation - The surface elevation in meters.
* @param surfaceDewpoint - The surface dewpoint in Kelvin.
* @param steps - The number of steps in the output.
* @returns The parcel trajectory, or undefined if no intersection is found.
*/
function parcelTrajectory(levels, ghByLevel, tempByLevel, thermalDeltaTemp, surfaceElevation, surfaceDewpoint, steps) {
	const parcel = {
		dry: [],
		wet: [],
		isohume: [],
		thermalTopPressure: 0,
		thermalTopElev: 0,
		cloudTopPressure: 0
	};
	const dryGhs = [];
	const dryPressures = [];
	const dryTemps = [];
	const dryDewpoints = [];
	const pressureToGhScale = scaleLog(levels, ghByLevel);
	const startPressure = Math.min(levels[0], pressureToGhScale.invert(surfaceElevation));
	const startElevation = Math.round(pressureToGhScale(startPressure));
	const endElevation = ghByLevel.at(-1);
	const elevationStep = (endElevation - startElevation) / steps;
	const startTemp = scaleLinear(ghByLevel, tempByLevel)(startElevation) + thermalDeltaTemp;
	const mixRatio = mixingRatio(saturationVaporPressure(surfaceDewpoint), startPressure);
	for (let elevation = startElevation; elevation <= endElevation; elevation += elevationStep) {
		const pressure = pressureToGhScale.invert(elevation);
		dryGhs.push(elevation);
		dryPressures.push(pressure);
		dryTemps.push(dryLapse(pressure, startTemp, startPressure));
		dryDewpoints.push(dewpoint(vaporPressure(pressure, mixRatio)));
	}
	const cloudBase = firstIntersection(dryGhs, dryTemps, dryGhs, dryDewpoints);
	let thermalTop = firstIntersection(dryGhs, dryTemps, ghByLevel, tempByLevel);
	if (!thermalTop) return parcel;
	if (cloudBase && cloudBase[0] < thermalTop[0]) {
		thermalTop = cloudBase;
		const cloudBasePressure = pressureToGhScale.invert(cloudBase[0]);
		const wetGhs = [];
		const wetPressures = [];
		const wetTemps = [];
		let temp = cloudBase[1];
		let previousPressure = cloudBasePressure;
		for (let elevation = cloudBase[0]; elevation < endElevation + elevationStep; elevation += elevationStep) {
			const pressure = pressureToGhScale.invert(elevation);
			temp += (pressure - previousPressure) * wetTempGradient(pressure, temp);
			previousPressure = pressure;
			wetGhs.push(elevation);
			wetPressures.push(pressure);
			wetTemps.push(temp);
		}
		const isohume = zip(dryDewpoints, dryPressures).filter((pt) => pt[1] > cloudBasePressure);
		isohume.push([cloudBase[1], cloudBasePressure]);
		let wet = zip(wetTemps, wetPressures);
		const equilibrium = firstIntersection(wetGhs, wetTemps, ghByLevel, tempByLevel);
		parcel.cloudTopPressure = levels.at(-1);
		if (equilibrium) {
			const pCloudTop = pressureToGhScale.invert(equilibrium[0]);
			wet = wet.filter((pt) => pt[1] >= pCloudTop);
			wet.push([equilibrium[1], pCloudTop]);
			parcel.cloudTopPressure = pCloudTop;
		}
		parcel.wet = wet;
		parcel.isohume = isohume;
	}
	const thermalTopPressure = pressureToGhScale.invert(thermalTop[0]);
	const dry = zip(dryTemps, dryPressures).filter((pt) => pt[1] > thermalTopPressure);
	dry.push([thermalTop[1], thermalTopPressure]);
	parcel.dry = dry;
	parcel.thermalTopPressure = thermalTopPressure;
	parcel.thermalTopElev = thermalTop[0];
	return parcel;
}
/**
* Creates a scale that maps pressure to geopotential height.
*
* Windy models provide multiple atmospheric pressure levels across the troposphere (typically >= 14 levels).
*
* @param levels - The pressure levels, in descending order (at least 2 levels).
* @param ghByLevel - The geopotential heights in meters corresponding to the pressure levels.
* @param seaLevelPressure - The pressure at sea level.
* @returns A scale that maps pressure to geopotential height.
*/
function getPressureToGhScale(levels, ghByLevel, seaLevelPressure) {
	return seaLevelPressure > levels[0] && ghByLevel[0] > 0 ? scaleLog([seaLevelPressure, ...levels], [0, ...ghByLevel]) : scaleLog([...levels], [...ghByLevel]);
}

// src/components/skewt.tsx
init_hooks_module();
function SkewT(props) {
	const { width, height, tempLevels, dewpointLevels, ghLevels, cloudLevels, temps, ghs, dewPoints, minPressure, maxPressure, seaLevelPressure, minTemp, maxTemp, clouds, surfaceElevation, parcel, formatAltitude, formatTemp, tempUnit, ghUnit, ghAxisStep, showUpperClouds, yPointer } = props;
	const { pressureToGhScale, ghMeterToPxScale, ghAxisToPxScale, pressureToPxScale, tempToPxScale, skew, pathGenerator, ySurface } = T$1(() => {
		const pressureToGhScale = getPressureToGhScale(ghLevels, ghs, seaLevelPressure);
		const ghMeterToPxScale = scaleLinear([pressureToGhScale(minPressure), pressureToGhScale(maxPressure)], [0, height]);
		const ghAxisToPxScale = ghUnit === "m" ? ghMeterToPxScale : composeScales(scaleLinear([0, 1], [0, .3048]), ghMeterToPxScale);
		const pressureToPxScale = composeScales(pressureToGhScale, ghMeterToPxScale);
		const tempToPxScale = scaleLinear([minTemp, maxTemp], [0, width]);
		const skew = 75 * (width / height) * Math.log10(maxPressure / minPressure) / (maxTemp - minTemp);
		return {
			pressureToGhScale,
			ghMeterToPxScale,
			ghAxisToPxScale,
			pressureToPxScale,
			tempToPxScale,
			skew,
			pathGenerator: svgPath((point) => tempToPxScale(point[0]) + skew * (height - pressureToPxScale(point[1])), (point) => pressureToPxScale(point[1])),
			ySurface: Math.min(height, Math.round(ghMeterToPxScale(surfaceElevation)))
		};
	}, [
		ghLevels,
		ghs,
		seaLevelPressure,
		minPressure,
		maxPressure,
		height,
		ghUnit,
		minTemp,
		maxTemp,
		width,
		surfaceElevation
	]);
	const axisElement = T$1(() => /* @__PURE__ */ u("g", {
		className: "axis",
		children: [
			/* @__PURE__ */ u("g", {
				className: "dry-adiabatic",
				children: [
					-20,
					-10,
					0,
					10,
					20,
					30,
					40,
					50,
					60,
					70,
					80
				].map((temp) => /* @__PURE__ */ u(DryAdiabatic, {
					temp: temp + 273.15,
					pressure: maxPressure,
					height,
					pressureToPxScale,
					pathGenerator
				}, temp))
			}),
			/* @__PURE__ */ u("g", {
				className: "wet-adiabatic",
				children: [
					-20,
					-10,
					0,
					5,
					10,
					15,
					20,
					25,
					30,
					35
				].map((temp) => /* @__PURE__ */ u(WetAdiabatic, {
					temp: temp + 273.15,
					pressure: maxPressure,
					height,
					pressureToPxScale,
					pathGenerator
				}, temp))
			}),
			/* @__PURE__ */ u("g", {
				className: "isohume",
				children: [
					-20,
					-15,
					-10,
					-5,
					0,
					5,
					10,
					15,
					20
				].map((temp) => /* @__PURE__ */ u(IsoHume, {
					temp: temp + 273.15,
					pressure: maxPressure,
					height,
					pressureToPxScale,
					pathGenerator
				}, temp))
			}),
			/* @__PURE__ */ u("g", {
				className: "isotherm",
				children: [
					-70,
					-60,
					-50,
					-40,
					-30,
					-20,
					-10,
					0,
					10,
					20,
					30,
					40
				].map((temp) => /* @__PURE__ */ u(IsoTherm, {
					temp: temp + 273.15,
					height,
					pressureToPxScale,
					pathGenerator,
					tempToPxScale,
					unit: tempUnit,
					skew,
					surfacePx: ySurface,
					format: formatTemp
				}, temp))
			}),
			/* @__PURE__ */ u(AltitudeAxis, {
				width,
				ghToPxScale: ghAxisToPxScale,
				step: ghAxisStep,
				unit: ghUnit
			})
		]
	}), [
		maxPressure,
		height,
		pressureToPxScale,
		pathGenerator,
		tempToPxScale,
		tempUnit,
		skew,
		ySurface,
		formatTemp,
		width,
		ghAxisToPxScale,
		ghAxisStep,
		ghUnit
	]);
	const cloudsElement = T$1(() => /* @__PURE__ */ u("g", {
		className: "cloud",
		children: /* @__PURE__ */ u(Clouds, {
			width,
			cloudLevels,
			clouds,
			pressureToPxScale,
			surfacePressure: pressureToGhScale.invert(surfaceElevation),
			showUpperClouds
		})
	}), [
		width,
		cloudLevels,
		clouds,
		pressureToPxScale,
		pressureToGhScale,
		surfaceElevation,
		showUpperClouds
	]);
	const linesElement = T$1(() => /* @__PURE__ */ u("g", {
		className: "line",
		children: [
			parcel && /* @__PURE__ */ u(Parcel, {
				parcel,
				width,
				height,
				pathGenerator,
				pressureToPxScale,
				formatAltitude
			}),
			/* @__PURE__ */ u("path", {
				className: "temperature",
				d: pathGenerator(zip(temps, tempLevels))
			}),
			dewpointLevels.length > 0 && /* @__PURE__ */ u("path", {
				className: "dewpoint",
				d: pathGenerator(zip(dewPoints, dewpointLevels))
			})
		]
	}), [
		parcel,
		width,
		height,
		pathGenerator,
		pressureToPxScale,
		formatAltitude,
		temps,
		dewPoints,
		tempLevels,
		dewpointLevels
	]);
	let tempAtCursor = 0;
	let dewPointAtCursor;
	let yOffsetCursor = 4;
	let cursorClass = "top";
	if (yPointer !== void 0) {
		const pointerPressure = pressureToPxScale.invert(yPointer);
		tempAtCursor = sampleAt(tempLevels, temps, pointerPressure);
		if (dewpointLevels.length > 0) dewPointAtCursor = sampleAt(dewpointLevels, dewPoints, pointerPressure);
		if (yPointer > height / 2) {
			yOffsetCursor = -4;
			cursorClass = "bottom";
		}
	}
	return /* @__PURE__ */ u("svg", {
		width,
		height,
		children: [/* @__PURE__ */ u("g", {
			className: "graph skewt",
			children: [
				/* @__PURE__ */ u("rect", {
					width,
					height,
					className: "background"
				}),
				/* @__PURE__ */ u(Watermark, {
					x: Math.round(width / 2),
					y: Math.round(height / 2)
				}),
				axisElement,
				cloudsElement,
				linesElement,
				/* @__PURE__ */ u("rect", {
					className: "surface",
					y: ySurface,
					width,
					height: height - ySurface + 1
				}),
				yPointer !== void 0 && yPointer < ySurface && /* @__PURE__ */ u("g", {
					className: clsx("cursor", cursorClass),
					children: [
						/* @__PURE__ */ u("text", {
							className: "altitude",
							x: width - 7,
							y: yPointer + yOffsetCursor,
							children: formatAltitude(ghMeterToPxScale.invert(yPointer))
						}),
						/* @__PURE__ */ u("text", {
							className: "temperature",
							x: tempToPxScale(tempAtCursor) + skew * (height - yPointer) + 10,
							y: yPointer + yOffsetCursor,
							children: formatTemp(tempAtCursor)
						}),
						dewPointAtCursor !== void 0 && /* @__PURE__ */ u("text", {
							className: "dewpoint",
							x: tempToPxScale(dewPointAtCursor) + skew * (height - yPointer) + 10,
							y: yPointer + yOffsetCursor,
							children: formatTemp(dewPointAtCursor)
						}),
						/* @__PURE__ */ u("line", {
							y1: yPointer,
							y2: yPointer,
							x2: width
						})
					]
				}),
				/* @__PURE__ */ u("rect", {
					width,
					height,
					className: "border"
				})
			]
		}), /* @__PURE__ */ u("g", { children: /* @__PURE__ */ u(LayerSwitcher, {
			width,
			y: 35,
			rainMm: props.rainMm,
			formatLayerAltitude: props.formatLayerAltitude,
			formatRain: props.formatRain
		}) })]
	});
}
/**
* Icons from https://www.svgrepo.com/collection/carbon-design-line-icons/
*/
var LAYERS = [
	{
		name: "clouds",
		label: "Clouds",
		paths: ["m16 7 1.5.2a8 8 0 0 1 6.4 6.3l.2 1.3 1.4.3a5.5 5.5 0 0 1-1 10.9h-17a5.5 5.5 0 0 1-1-11l1.3-.2.3-1.3A8 8 0 0 1 16 7m0-2a10 10 0 0 0-9.8 8.1A7.5 7.5 0 0 0 7.5 28h17a7.5 7.5 0 0 0 1.3-14.9 10 10 0 0 0-8-8z"]
	},
	{
		name: "wind",
		label: "Wind",
		paths: ["M21 15H8v-2h13a3 3 0 1 0-3-3h-2a5 5 0 1 1 5 5m2 13a5 5 0 0 1-5-5h2a3 3 0 1 0 3-3H4v-2h19a5 5 0 0 1 0 10"]
	},
	{
		name: "rain",
		label: "Rain",
		paths: ["M16 24v-2a3.3 3.3 0 0 0 3-3h2a5.3 5.3 0 0 1-5 5", "M16 28a9 9 0 0 1-9-9 10 10 0 0 1 1.5-5l6.7-10.6a1 1 0 0 1 1.6 0L23.5 14a10 10 0 0 1 1.5 5 9 9 0 0 1-9 9m0-22.2-5.8 9.3A8 8 0 0 0 9 19a7 7 0 0 0 14 0 8 8 0 0 0-1.2-4Z"]
	},
	{
		name: "ccl",
		label: "Convective Condensation Level (CCL)",
		paths: ["m11 18 1.4 1.4 2.6-2.6V29h2V16.8l2.6 2.6L21 18l-5-5z", "M23.5 22H23v-2h.5a4.5 4.5 0 0 0 .4-9H23l-.1-.8a7 7 0 0 0-13.9 0v.8h-.9a4.5 4.5 0 0 0 .4 9H9v2h-.5A6.5 6.5 0 0 1 7.2 9.1a9 9 0 0 1 17.6 0A6.5 6.5 0 0 1 23.5 22"]
	}
];
function LayerSwitcher({ width, y, rainMm = 0, formatLayerAltitude, formatRain }) {
	const [overlay, setOverlay] = d(W.store.get("overlay"));
	const [level, setLevel] = d(W.store.get("level"));
	h(() => {
		const handleOverlayChange = (newOverlay) => setOverlay(newOverlay);
		const handleLevelChange = (newLevel) => setLevel(newLevel);
		W.store.on("overlay", handleOverlayChange);
		W.store.on("level", handleLevelChange);
		return () => {
			W.store.off("overlay", handleOverlayChange);
			W.store.off("level", handleLevelChange);
		};
	}, []);
	const compWidth = 32 * LAYERS.length + 16 * (LAYERS.length - 1);
	const startX = width / 2 - compWidth / 2;
	return /* @__PURE__ */ u("g", {
		transform: `translate(0, ${y})`,
		children: LAYERS.map(({ name, label, paths }, idx) => {
			const isActive = overlay === name;
			let sublabel;
			switch (name) {
				case "wind":
					if (isActive) sublabel = formatLayerAltitude(level);
					break;
				case "rain": if (rainMm > 0) sublabel = formatRain(rainMm);
			}
			const hasRain = name === "rain" && rainMm > 0;
			return /* @__PURE__ */ u("g", {
				transform: `translate(${startX + idx * 48})`,
				className: clsx("layer-icon", {
					active: isActive,
					"has-rain": hasRain
				}),
				onPointerDown: () => W.store.set("overlay", name),
				onKeyDown: (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						W.store.set("overlay", name);
					}
				},
				role: "button",
				tabIndex: 0,
				"aria-label": sublabel ? `${label} (${sublabel})` : label,
				"aria-pressed": isActive,
				children: [
					/* @__PURE__ */ u("rect", {
						width: 32,
						height: sublabel ? 48 : 32
					}),
					paths.map((d, pathIdx) => /* @__PURE__ */ u("path", { d }, pathIdx)),
					sublabel && /* @__PURE__ */ u("text", {
						x: 16,
						y: 46,
						className: "sublabel",
						children: sublabel
					})
				]
			}, name);
		})
	});
}
function DryAdiabatic({ temp, pressure, height, pressureToPxScale, pathGenerator: line }) {
	if (height === 0) return;
	const points = [];
	const stepPx = height / 20;
	for (let y = height; y > -stepPx; y -= stepPx) {
		const p = pressureToPxScale.invert(y);
		const t = dryLapse(p, temp, pressure);
		points.push([t, p]);
	}
	return /* @__PURE__ */ u("path", { d: line(points) });
}
function WetAdiabatic({ temp, pressure, height, pressureToPxScale, pathGenerator }) {
	if (height === 0) return;
	const points = [];
	let previousPressure = pressure;
	const stepPx = height / 20;
	for (let y = height; y > -stepPx; y -= stepPx) {
		const p = pressureToPxScale.invert(y);
		temp += (p - previousPressure) * wetTempGradient(p, temp);
		previousPressure = p;
		points.push([temp, p]);
	}
	return /* @__PURE__ */ u("path", { d: pathGenerator(points) });
}
function IsoHume({ temp, pressure, height, pressureToPxScale, pathGenerator }) {
	if (height === 0) return;
	const points = [];
	const mixingRatio$1 = mixingRatio(saturationVaporPressure(temp), pressure);
	const stepPx = height;
	for (let y = height; y > -stepPx; y -= stepPx) {
		const pressure = pressureToPxScale.invert(y);
		const temp = dewpoint(vaporPressure(pressure, mixingRatio$1));
		points.push([temp, pressure]);
	}
	return /* @__PURE__ */ u("path", { d: pathGenerator(points) });
}
function IsoTherm({ temp, height, pressureToPxScale, pathGenerator, unit, tempToPxScale, skew, surfacePx, format }) {
	const isZero = Math.round(temp) == 273;
	const points = [[temp, pressureToPxScale.invert(height)], [temp, pressureToPxScale.invert(0)]];
	const props = isZero ? { className: "zero" } : {};
	const x = Math.round(tempToPxScale(temp));
	const angleDeg = Math.round(180 * Math.atan2(-1, skew) / Math.PI);
	const yText = height - surfacePx + 10;
	return /* @__PURE__ */ u(S, { children: [/* @__PURE__ */ u("path", {
		...props,
		d: pathGenerator(points)
	}), /* @__PURE__ */ u("text", {
		...props,
		transform: `translate(${x} ${height}) rotate(${angleDeg}) translate(${yText} -5)`,
		children: `${format(temp)}${isZero ? ` ${unit}` : ""}`
	})] });
}
function AltitudeAxis({ ghToPxScale, width, unit, step }) {
	const children = [];
	let y = Math.round(ghToPxScale(step));
	for (let elevation = step, isLast; !isLast; elevation += step) {
		const yNext = Math.round(ghToPxScale(elevation + step));
		isLast = yNext < 20;
		children.push(/* @__PURE__ */ u("line", {
			y1: y,
			x2: width,
			y2: y
		}), /* @__PURE__ */ u("text", {
			y: y - 5,
			x: 5,
			children: `${elevation}${isLast ? ` ${unit}` : ""}`
		}));
		y = yNext;
	}
	return /* @__PURE__ */ u("g", {
		className: "altitude",
		children
	});
}
var CLOUD_COLOR = "#666";
var MIN_UPPER_CLOUD_COVER = 5;
var MAX_OPACITY = .75;
/**
* Calculate the opacity of a cloud based on its cloud cover.
* @param cloudCover The cloud cover, as a percentage.
* @returns The opacity of the cloud, as a string between 0.00 and MAX_OPACITY with 2 decimals precision.
*/
function cloudOpacity(cloudCover) {
	return (cloudCover / 100 * MAX_OPACITY).toFixed(2);
}
function Clouds({ width, cloudLevels, clouds, pressureToPxScale, surfacePressure, showUpperClouds }) {
	if (cloudLevels.length === 0 || clouds.length === 0) return null;
	const elements = [];
	const pressureToCloudScale = scaleLog(cloudLevels, clouds);
	let yStart = 0;
	if (showUpperClouds) {
		const upperPressure = pressureToPxScale.invert(0);
		const upperCoverMax = Math.max(0, ...cloudLevels.map((level, i) => level <= upperPressure ? clouds[i] ?? 0 : 0));
		if (upperCoverMax >= MIN_UPPER_CLOUD_COVER) {
			yStart = 30;
			elements.push(/* @__PURE__ */ u("rect", {
				y: 0,
				width,
				height: 30,
				fill: CLOUD_COLOR,
				opacity: cloudOpacity(upperCoverMax)
			}, "upper"), /* @__PURE__ */ u("text", {
				className: "tick",
				y: 18,
				x: width - 28,
				textAnchor: "end",
				children: "Upper"
			}, "upper-text"), /* @__PURE__ */ u(Cirrus, {
				x: width - 20,
				y: 10,
				scale: .4
			}, "upper-cirrus"), /* @__PURE__ */ u("line", {
				y1: "30",
				y2: "30",
				x2: width,
				className: "boundary"
			}, "upper-line"));
		}
	}
	const surfaceY = Math.round(pressureToPxScale(surfacePressure));
	const columnHeight = surfaceY - yStart;
	if (columnHeight > 0) {
		const intermediatePoints = cloudLevels.map((pressure) => ({
			pressure,
			y: pressureToPxScale(pressure)
		})).filter(({ y }) => y >= yStart + 1 && y <= surfaceY - 1).sort((a, b) => a.y - b.y);
		const stops = [
			{
				pressure: pressureToPxScale.invert(yStart),
				y: yStart
			},
			...intermediatePoints,
			{
				pressure: surfacePressure,
				y: surfaceY
			}
		].map(({ pressure, y }) => {
			const cloudCover = Math.max(0, Math.min(100, pressureToCloudScale(pressure)));
			return {
				offset: (y - yStart) / columnHeight,
				opacity: cloudOpacity(cloudCover)
			};
		});
		if (stops.some((s) => s.opacity > 0)) elements.push(/* @__PURE__ */ u("defs", { children: /* @__PURE__ */ u("linearGradient", {
			id: "cloud-gradient",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "100%",
			children: stops.map((stop, idx) => /* @__PURE__ */ u("stop", {
				offset: stop.offset.toFixed(3),
				stopColor: CLOUD_COLOR,
				stopOpacity: stop.opacity
			}, idx))
		}) }, "cloud-gradient-defs"), /* @__PURE__ */ u("rect", {
			y: yStart,
			width,
			height: columnHeight,
			fill: "url(#cloud-gradient)"
		}, "cloud-column"));
	}
	return /* @__PURE__ */ u("g", { children: elements });
}
function Cirrus({ x, y, scale }) {
	return /* @__PURE__ */ u("g", {
		className: "cirrus",
		transform: `translate(${x}, ${y}) scale(${scale})`,
		children: [
			/* @__PURE__ */ u("rect", {
				x: "10",
				y: "10",
				width: "20",
				height: "4"
			}),
			/* @__PURE__ */ u("rect", {
				x: "0",
				y: "10",
				width: "6",
				height: "4"
			}),
			/* @__PURE__ */ u("rect", {
				x: "6",
				y: "0",
				width: "20",
				height: "4"
			}),
			/* @__PURE__ */ u("rect", {
				x: "30",
				y: "0",
				width: "6",
				height: "4"
			}),
			/* @__PURE__ */ u("rect", {
				x: "6",
				y: "20",
				width: "20",
				height: "4"
			}),
			/* @__PURE__ */ u("rect", {
				x: "30",
				y: "20",
				width: "6",
				height: "4"
			})
		]
	});
}

// src/components/wind-profile.tsx
init_hooks_module();
function WindProfile(props) {
	const { width, height, windLevels, ghLevels, ghs, minPressure, maxPressure, seaLevelPressure, speeds, directions, unit, format, surfaceElevation, isFixedRange, yPointer } = props;
	const { maxSpeed, pressureToPxScale, speedToPxScale, pathGenerator, ySurface, surfacePressure } = T$1(() => {
		const maxLevelIndex = windLevels.findIndex((level) => level < minPressure);
		const keepToIndex = maxLevelIndex == -1 ? windLevels.length - 1 : maxLevelIndex;
		const maxSpeed = Math.max(60 / 3.6, ...speeds.slice(0, keepToIndex + 1));
		const pressureToGhScale = getPressureToGhScale(ghLevels, ghs, seaLevelPressure);
		const ghToPxScale = scaleLinear([pressureToGhScale(minPressure), pressureToGhScale(maxPressure)], [0, height]);
		const pressureToPxScale = composeScales(pressureToGhScale, ghToPxScale);
		const speedToPxScale = isFixedRange ? scaleLinear([
			0,
			30 / 3.6,
			maxSpeed
		], [
			0,
			width / 2,
			width
		]) : scaleLinear([0, maxSpeed], [0, width]);
		return {
			maxSpeed,
			pressureToPxScale,
			speedToPxScale,
			pathGenerator: svgPath((v) => speedToPxScale(v[0]), (v) => pressureToPxScale(v[1])),
			ySurface: Math.min(height, Math.round(ghToPxScale(surfaceElevation))),
			surfacePressure: pressureToGhScale.invert(surfaceElevation)
		};
	}, [
		windLevels,
		ghLevels,
		minPressure,
		speeds,
		ghs,
		seaLevelPressure,
		maxPressure,
		height,
		isFixedRange,
		width,
		surfaceElevation
	]);
	const [{ gradientMinSpeed, gradientMaxSpeed, gradientSpeedStops }] = d(() => {
		const gradient = W.colors.wind.getColorGradient();
		const gradientMinSpeed = gradient[0][0];
		const gradientMaxSpeed = gradient[gradient.length - 1][0];
		return {
			gradientMinSpeed,
			gradientMaxSpeed,
			gradientSpeedStops: gradient.map(([speed, color]) => ({
				offset: round((speed - gradientMinSpeed) / (gradientMaxSpeed - gradientMinSpeed), 2),
				color: `rgb(${color[0]}, ${color[1]}, ${color[2]})`
			}))
		};
	});
	const chartElements = T$1(() => /* @__PURE__ */ u(S, { children: [
		/* @__PURE__ */ u("rect", {
			width,
			height,
			className: "background"
		}),
		/* @__PURE__ */ u(WindAxis, {
			speedToPxScale,
			width,
			height,
			maxSpeed,
			unit,
			format,
			isZoomedIn: isFixedRange
		}),
		/* @__PURE__ */ u("defs", { children: /* @__PURE__ */ u("linearGradient", {
			id: "windGrad",
			gradientUnits: "userSpaceOnUse",
			x1: speedToPxScale(gradientMinSpeed),
			y1: "0",
			x2: speedToPxScale(gradientMaxSpeed),
			y2: "0",
			children: gradientSpeedStops.map(({ offset, color }) => /* @__PURE__ */ u("stop", {
				offset,
				"stop-color": color
			}, offset))
		}) }),
		/* @__PURE__ */ u("path", {
			className: "speed line",
			stroke: "url(#windGrad)",
			d: pathGenerator(zip(speeds, windLevels))
		}),
		/* @__PURE__ */ u("g", {
			transform: `translate(${width / 2}, 0)`,
			children: windLevels.map((level, i) => {
				if (level > surfacePressure) return;
				return /* @__PURE__ */ u(WindSymbol, {
					direction: directions[i],
					speed: speeds[i],
					y: pressureToPxScale(level)
				}, level);
			})
		}),
		/* @__PURE__ */ u("rect", {
			className: "surface",
			y: ySurface,
			width,
			height: height - ySurface + 1
		}),
		/* @__PURE__ */ u("rect", {
			width,
			height,
			className: "border"
		})
	] }), [
		width,
		height,
		speedToPxScale,
		maxSpeed,
		unit,
		format,
		isFixedRange,
		pathGenerator,
		speeds,
		windLevels,
		surfacePressure,
		directions,
		pressureToPxScale,
		ySurface
	]);
	let yOffsetCursor = 4;
	let cursorClass = "top";
	let windAtCursor = 0;
	if (yPointer !== void 0) {
		windAtCursor = sampleAt(windLevels, speeds, pressureToPxScale.invert(yPointer));
		if (yPointer > height / 2) {
			yOffsetCursor = -4;
			cursorClass = "bottom";
		}
	}
	return /* @__PURE__ */ u("g", {
		className: "graph wind",
		children: [chartElements, yPointer !== void 0 && yPointer < ySurface && /* @__PURE__ */ u("g", {
			className: clsx("cursor", cursorClass),
			children: [/* @__PURE__ */ u("text", {
				className: "speed",
				x: width - 5,
				y: yPointer + yOffsetCursor,
				children: format(windAtCursor)
			}), /* @__PURE__ */ u("line", {
				y1: yPointer,
				y2: yPointer,
				x2: width
			})]
		})]
	});
}
function WindAxis({ height, width, unit, format, speedToPxScale, maxSpeed, isZoomedIn }) {
	if (isZoomedIn) {
		const x30 = Math.round(speedToPxScale(30 / 3.6));
		const x15 = Math.round(x30 / 2);
		return /* @__PURE__ */ u("g", {
			className: "axis",
			children: [
				/* @__PURE__ */ u("rect", {
					x: width / 2,
					width: width / 2,
					height,
					fill: "red",
					opacity: "0.1"
				}),
				/* @__PURE__ */ u("line", {
					y1: height,
					x1: x15,
					x2: x15,
					className: "speed"
				}),
				/* @__PURE__ */ u("text", {
					transform: `translate(${x15 - 5} 80) rotate(-90)`,
					children: format(15 / 3.6)
				}),
				/* @__PURE__ */ u("text", {
					transform: `translate(${x30 - 5} 80) rotate(-90)`,
					children: format(30 / 3.6)
				}),
				/* @__PURE__ */ u("text", {
					transform: `translate(${width - 5} 80) rotate(-90)`,
					children: `${format(maxSpeed)} ${unit}`
				})
			]
		});
	}
	return /* @__PURE__ */ u("g", {
		className: "axis",
		children: [
			/* @__PURE__ */ u("line", {
				y1: height,
				x1: width / 3,
				x2: width / 3,
				className: "speed"
			}),
			/* @__PURE__ */ u("text", {
				transform: `translate(${width / 3 - 5} 80) rotate(-90)`,
				children: format(maxSpeed / 3)
			}),
			/* @__PURE__ */ u("line", {
				y1: height,
				x1: 2 * width / 3,
				x2: 2 * width / 3,
				className: "speed"
			}),
			/* @__PURE__ */ u("text", {
				transform: `translate(${2 * width / 3 - 5} 80) rotate(-90)`,
				children: format(maxSpeed * 2 / 3)
			}),
			/* @__PURE__ */ u("text", {
				transform: `translate(${width - 5} 80) rotate(-90)`,
				children: `${format(maxSpeed)} ${unit}`
			})
		]
	});
}
var WindSymbol = ({ direction, y, speed }) => {
	return speed > 1 ? /* @__PURE__ */ u("g", {
		transform: `translate(0 ${Math.round(y)}) rotate(${direction})`,
		stroke: "black",
		fill: "none",
		children: [/* @__PURE__ */ u("line", { y2: "-30" }), /* @__PURE__ */ u("path", {
			d: "M-3,-6L0,0L3,-6",
			strokeLinejoin: "round"
		})]
	}) : /* @__PURE__ */ u("g", {
		transform: `translate(${Math.round(y)})`,
		stroke: "black",
		fill: "none",
		children: [/* @__PURE__ */ u("circle", { r: "6" }), /* @__PURE__ */ u("circle", { r: "1" })]
	});
};

// src/img/jumoplane.svg
var jumoplane_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='512'%20height='512'%3e%3cdefs%3e%3clinearGradient%20id='a'%3e%3cstop%20offset='0'%20stop-color='%23259f4a'/%3e%3cstop%20offset='1'%20stop-color='%23124c25'/%3e%3c/linearGradient%3e%3clinearGradient%20xlink:href='%23a'%20id='d'%20x1='74.5'%20x2='83.8'%20y1='64.3'%20y2='75.8'%20gradientTransform='matrix(4.45%200%200%204.45%20-806%20-26)'%20gradientUnits='userSpaceOnUse'/%3e%3clinearGradient%20xlink:href='%23a'%20id='b'%20x1='76.9'%20x2='90.2'%20y1='83.5'%20y2='101.1'%20gradientTransform='matrix(4.45%200%200%204.45%20-806%20-26)'%20gradientUnits='userSpaceOnUse'/%3e%3clinearGradient%20xlink:href='%23a'%20id='c'%20x1='74.5'%20x2='83.8'%20y1='64.3'%20y2='75.8'%20gradientTransform='matrix(4.45%200%200%204.45%20-806%20-26)'%20gradientUnits='userSpaceOnUse'/%3e%3c/defs%3e%3cg%20paint-order='stroke%20markers%20fill'%3e%3cpath%20fill='none'%20stroke='%23ececec'%20stroke-linejoin='round'%20stroke-width='5'%20d='m501%2062-99%2028-13%204-4%201-6%202-75%2021-263%2073-31%2045%20187%2055%2090%2099%2023-34%20114%2093%2063-42%202-49v-5l7-178%201-17z'/%3e%3cpath%20fill='%235e5e5e'%20d='m197%20291%2090%2099L501%2062Z'/%3e%3cpath%20fill='url(%23b)'%20d='m292%20356%208%2062L527%2070z'%20transform='matrix(.94%200%200%20.94%205%20-3)'/%3e%3cpath%20fill='%23d8d8d8'%20d='m10%20236%2031-45L501%2062%20197%20291Z'/%3e%3cpath%20fill='%232fcc5e'%20d='m41%20191%20217%2046L501%2062Z'/%3e%3cpath%20fill='%23d8d8d8'%20d='m280%20332%20144%20117%2063-42%2014-345Z'/%3e%3cpath%20fill='url(%23c)'%20d='m269%20255%2046%2073L527%2070Z'%20transform='matrix(.94%200%200%20.94%205%20-3)'/%3e%3cpath%20fill='url(%23d)'%20d='m328%20282%202%2027L527%2070z'%20transform='matrix(.94%200%200%20.94%205%20-3)'/%3e%3cpath%20fill='%238d7363'%20d='m496%20175-9%20232-173-145%2080-86Z'/%3e%3cpath%20fill='%232799df'%20d='m304%20118%2029%2065%2067-48-21-38z'/%3e%3cpath%20fill='%23e4b119'%20d='m379%2097%2023-7%2018%2031-20%2014z'/%3e%3cpath%20fill='%238d7363'%20d='m402%2090%2018%2031%2081-59z'/%3e%3cpath%20fill='%231b70a4'%20d='m333%20183-34%20118%203%204%2014-17-3-26%2075-79%2012-48z'/%3e%3cpath%20fill='%23a88212'%20d='m400%20135%2020-14-10%2039-22%2023z'/%3e%3cpath%20fill='%2353443a'%20d='m420%20121%2081-59-91%2098Z'/%3e%3cpath%20fill='%23e4b119'%20d='m497%20158-87%202-16%2016%20102-1zm-95%20178%2088-1-1%2023-60%201z'/%3e%3cpath%20fill='%232fcc5e'%20d='m429%20359%2060-1-2%2049z'/%3e%3cpath%20fill-opacity='.7'%20d='m41%20191%20217%2046%2044%2068-3%203-41-63zm275%2097-3-26%20174%20145-163-129z'/%3e%3cpath%20fill='%232fcc5e'%20d='m497%20158%204-96-91%2098Z'/%3e%3c/g%3e%3c/svg%3e";

// ../../node_modules/.pnpm/redux@5.0.1/node_modules/redux/dist/redux.mjs
function formatProdErrorMessage$1(code) {
	return `Minified Redux error #${code}; visit https://redux.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
}
var symbol_observable_default = /* @__PURE__ */ (() => typeof Symbol === "function" && Symbol.observable || "@@observable")();
var randomString = () => Math.random().toString(36).substring(7).split("").join(".");
var actionTypes_default = {
	INIT: `@@redux/INIT${/* @__PURE__ */ randomString()}`,
	REPLACE: `@@redux/REPLACE${/* @__PURE__ */ randomString()}`,
	PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${randomString()}`
};
function isPlainObject$1(obj) {
	if (typeof obj !== "object" || obj === null) return false;
	let proto = obj;
	while (Object.getPrototypeOf(proto) !== null) proto = Object.getPrototypeOf(proto);
	return Object.getPrototypeOf(obj) === proto || Object.getPrototypeOf(obj) === null;
}
function createStore(reducer, preloadedState, enhancer) {
	if (typeof reducer !== "function") throw new Error(formatProdErrorMessage$1(2));
	if (typeof preloadedState === "function" && typeof enhancer === "function" || typeof enhancer === "function" && typeof arguments[3] === "function") throw new Error(formatProdErrorMessage$1(0));
	if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
		enhancer = preloadedState;
		preloadedState = void 0;
	}
	if (typeof enhancer !== "undefined") {
		if (typeof enhancer !== "function") throw new Error(formatProdErrorMessage$1(1));
		return enhancer(createStore)(reducer, preloadedState);
	}
	let currentReducer = reducer;
	let currentState = preloadedState;
	let currentListeners = /* @__PURE__ */ new Map();
	let nextListeners = currentListeners;
	let listenerIdCounter = 0;
	let isDispatching = false;
	function ensureCanMutateNextListeners() {
		if (nextListeners === currentListeners) {
			nextListeners = /* @__PURE__ */ new Map();
			currentListeners.forEach((listener, key) => {
				nextListeners.set(key, listener);
			});
		}
	}
	function getState() {
		if (isDispatching) throw new Error(formatProdErrorMessage$1(3));
		return currentState;
	}
	function subscribe(listener) {
		if (typeof listener !== "function") throw new Error(formatProdErrorMessage$1(4));
		if (isDispatching) throw new Error(formatProdErrorMessage$1(5));
		let isSubscribed = true;
		ensureCanMutateNextListeners();
		const listenerId = listenerIdCounter++;
		nextListeners.set(listenerId, listener);
		return function unsubscribe() {
			if (!isSubscribed) return;
			if (isDispatching) throw new Error(formatProdErrorMessage$1(6));
			isSubscribed = false;
			ensureCanMutateNextListeners();
			nextListeners.delete(listenerId);
			currentListeners = null;
		};
	}
	function dispatch(action) {
		if (!isPlainObject$1(action)) throw new Error(formatProdErrorMessage$1(7));
		if (typeof action.type === "undefined") throw new Error(formatProdErrorMessage$1(8));
		if (typeof action.type !== "string") throw new Error(formatProdErrorMessage$1(17));
		if (isDispatching) throw new Error(formatProdErrorMessage$1(9));
		try {
			isDispatching = true;
			currentState = currentReducer(currentState, action);
		} finally {
			isDispatching = false;
		}
		(currentListeners = nextListeners).forEach((listener) => {
			listener();
		});
		return action;
	}
	function replaceReducer(nextReducer) {
		if (typeof nextReducer !== "function") throw new Error(formatProdErrorMessage$1(10));
		currentReducer = nextReducer;
		dispatch({ type: actionTypes_default.REPLACE });
	}
	function observable() {
		const outerSubscribe = subscribe;
		return {
			/**
			* The minimal observable subscription method.
			* @param observer Any object that can be used as an observer.
			* The observer object should have a `next` method.
			* @returns An object with an `unsubscribe` method that can
			* be used to unsubscribe the observable from the store, and prevent further
			* emission of values from the observable.
			*/
			subscribe(observer) {
				if (typeof observer !== "object" || observer === null) throw new Error(formatProdErrorMessage$1(11));
				function observeState() {
					const observerAsObserver = observer;
					if (observerAsObserver.next) observerAsObserver.next(getState());
				}
				observeState();
				return { unsubscribe: outerSubscribe(observeState) };
			},
			[symbol_observable_default]() {
				return this;
			}
		};
	}
	dispatch({ type: actionTypes_default.INIT });
	return {
		dispatch,
		subscribe,
		getState,
		replaceReducer,
		[symbol_observable_default]: observable
	};
}
function assertReducerShape(reducers) {
	Object.keys(reducers).forEach((key) => {
		const reducer = reducers[key];
		if (typeof reducer(void 0, { type: actionTypes_default.INIT }) === "undefined") throw new Error(formatProdErrorMessage$1(12));
		if (typeof reducer(void 0, { type: actionTypes_default.PROBE_UNKNOWN_ACTION() }) === "undefined") throw new Error(formatProdErrorMessage$1(13));
	});
}
function combineReducers(reducers) {
	const reducerKeys = Object.keys(reducers);
	const finalReducers = {};
	for (let i = 0; i < reducerKeys.length; i++) {
		const key = reducerKeys[i];
		if (typeof reducers[key] === "function") finalReducers[key] = reducers[key];
	}
	const finalReducerKeys = Object.keys(finalReducers);
	let shapeAssertionError;
	try {
		assertReducerShape(finalReducers);
	} catch (e) {
		shapeAssertionError = e;
	}
	return function combination(state = {}, action) {
		if (shapeAssertionError) throw shapeAssertionError;
		let hasChanged = false;
		const nextState = {};
		for (let i = 0; i < finalReducerKeys.length; i++) {
			const key = finalReducerKeys[i];
			const reducer = finalReducers[key];
			const previousStateForKey = state[key];
			const nextStateForKey = reducer(previousStateForKey, action);
			if (typeof nextStateForKey === "undefined") {
				action && action.type;
				throw new Error(formatProdErrorMessage$1(14));
			}
			nextState[key] = nextStateForKey;
			hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
		}
		hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
		return hasChanged ? nextState : state;
	};
}
function compose(...funcs) {
	if (funcs.length === 0) return (arg) => arg;
	if (funcs.length === 1) return funcs[0];
	return funcs.reduce((a, b) => (...args) => a(b(...args)));
}
function applyMiddleware(...middlewares) {
	return (createStore2) => (reducer, preloadedState) => {
		const store = createStore2(reducer, preloadedState);
		let dispatch = () => {
			throw new Error(formatProdErrorMessage$1(15));
		};
		const middlewareAPI = {
			getState: store.getState,
			dispatch: (action, ...args) => dispatch(action, ...args)
		};
		dispatch = compose(...middlewares.map((middleware) => middleware(middlewareAPI)))(store.dispatch);
		return {
			...store,
			dispatch
		};
	};
}
function isAction(action) {
	return isPlainObject$1(action) && "type" in action && typeof action.type === "string";
}

// ../../node_modules/.pnpm/immer@11.2.10/node_modules/immer/dist/immer.mjs
var NOTHING = Symbol.for("immer-nothing");
var DRAFTABLE = Symbol.for("immer-draftable");
var DRAFT_STATE = Symbol.for("immer-state");
function die(error, ...args) {
	throw new Error(`[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`);
}
var O = Object;
var getPrototypeOf = O.getPrototypeOf;
var CONSTRUCTOR = "constructor";
var PROTOTYPE = "prototype";
var CONFIGURABLE = "configurable";
var ENUMERABLE = "enumerable";
var WRITABLE = "writable";
var VALUE = "value";
var isDraft = (value) => !!value && !!value[DRAFT_STATE];
function isDraftable(value) {
	if (!value) return false;
	return isPlainObject(value) || isArray(value) || !!value[DRAFTABLE] || !!value[CONSTRUCTOR]?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = O[PROTOTYPE][CONSTRUCTOR].toString();
var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
function isPlainObject(value) {
	if (!value || !isObjectish(value)) return false;
	const proto = getPrototypeOf(value);
	if (proto === null || proto === O[PROTOTYPE]) return true;
	const Ctor = O.hasOwnProperty.call(proto, CONSTRUCTOR) && proto[CONSTRUCTOR];
	if (Ctor === Object) return true;
	if (!isFunction(Ctor)) return false;
	let ctorString = cachedCtorStrings.get(Ctor);
	if (ctorString === void 0) {
		ctorString = Function.toString.call(Ctor);
		cachedCtorStrings.set(Ctor, ctorString);
	}
	return ctorString === objectCtorString;
}
function each(obj, iter, strict = true) {
	if (getArchtype(obj) === 0) (strict ? Reflect.ownKeys(obj) : O.keys(obj)).forEach((key) => {
		iter(key, obj[key], obj);
	});
	else obj.forEach((entry, index) => iter(index, entry, obj));
}
function getArchtype(thing) {
	const state = thing[DRAFT_STATE];
	return state ? state.type_ : isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
}
var has = (thing, prop, type = getArchtype(thing)) => type === 2 ? thing.has(prop) : O[PROTOTYPE].hasOwnProperty.call(thing, prop);
var get = (thing, prop, type = getArchtype(thing)) => type === 2 ? thing.get(prop) : thing[prop];
var set = (thing, propOrOldValue, value, type = getArchtype(thing)) => {
	if (type === 2) thing.set(propOrOldValue, value);
	else if (type === 3) thing.add(value);
	else thing[propOrOldValue] = value;
};
function is(x, y) {
	if (x === y) return x !== 0 || 1 / x === 1 / y;
	else return x !== x && y !== y;
}
var isArray = Array.isArray;
var isMap = (target) => target instanceof Map;
var isSet = (target) => target instanceof Set;
var isObjectish = (target) => typeof target === "object";
var isFunction = (target) => typeof target === "function";
var isBoolean$1 = (target) => typeof target === "boolean";
function isArrayIndex(value) {
	const n = +value;
	return Number.isInteger(n) && String(n) === value;
}
var latest = (state) => state.copy_ || state.base_;
var getFinalValue = (state) => state.modified_ ? state.copy_ : state.base_;
function shallowCopy(base, strict) {
	if (isMap(base)) return new Map(base);
	if (isSet(base)) return new Set(base);
	if (isArray(base)) return Array[PROTOTYPE].slice.call(base);
	const isPlain = isPlainObject(base);
	if (strict === true || strict === "class_only" && !isPlain) {
		const descriptors = O.getOwnPropertyDescriptors(base);
		delete descriptors[DRAFT_STATE];
		let keys = Reflect.ownKeys(descriptors);
		for (let i = 0; i < keys.length; i++) {
			const key = keys[i];
			const desc = descriptors[key];
			if (desc[WRITABLE] === false) {
				desc[WRITABLE] = true;
				desc[CONFIGURABLE] = true;
			}
			if (desc.get || desc.set) descriptors[key] = {
				[CONFIGURABLE]: true,
				[WRITABLE]: true,
				[ENUMERABLE]: desc[ENUMERABLE],
				[VALUE]: base[key]
			};
		}
		return O.create(getPrototypeOf(base), descriptors);
	} else {
		const proto = getPrototypeOf(base);
		if (proto !== null && isPlain) return { ...base };
		const obj = O.create(proto);
		return O.assign(obj, base);
	}
}
function freeze(obj, deep = false) {
	if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj)) return obj;
	if (getArchtype(obj) > 1) O.defineProperties(obj, {
		set: dontMutateMethodOverride,
		add: dontMutateMethodOverride,
		clear: dontMutateMethodOverride,
		delete: dontMutateMethodOverride
	});
	O.freeze(obj);
	if (deep) each(obj, (_key, value) => {
		freeze(value, true);
	}, false);
	return obj;
}
function dontMutateFrozenCollections() {
	die(2);
}
var dontMutateMethodOverride = { [VALUE]: dontMutateFrozenCollections };
function isFrozen(obj) {
	if (obj === null || !isObjectish(obj)) return true;
	return O.isFrozen(obj);
}
var PluginMapSet = "MapSet";
var PluginPatches = "Patches";
var PluginArrayMethods = "ArrayMethods";
var plugins = {};
function getPlugin(pluginKey) {
	const plugin = plugins[pluginKey];
	if (!plugin) die(0, pluginKey);
	return plugin;
}
var isPluginLoaded = (pluginKey) => !!plugins[pluginKey];
var currentScope;
var getCurrentScope = () => currentScope;
var createScope = (parent_, immer_) => ({
	drafts_: [],
	parent_,
	immer_,
	canAutoFreeze_: true,
	unfinalizedDrafts_: 0,
	handledSet_: /* @__PURE__ */ new Set(),
	processedForPatches_: /* @__PURE__ */ new Set(),
	mapSetPlugin_: isPluginLoaded(PluginMapSet) ? getPlugin(PluginMapSet) : void 0,
	arrayMethodsPlugin_: isPluginLoaded(PluginArrayMethods) ? getPlugin(PluginArrayMethods) : void 0
});
function usePatchesInScope(scope, patchListener) {
	if (patchListener) {
		scope.patchPlugin_ = getPlugin(PluginPatches);
		scope.patches_ = [];
		scope.inversePatches_ = [];
		scope.patchListener_ = patchListener;
	}
}
function revokeScope(scope) {
	leaveScope(scope);
	scope.drafts_.forEach(revokeDraft);
	scope.drafts_ = null;
}
function leaveScope(scope) {
	if (scope === currentScope) currentScope = scope.parent_;
}
var enterScope = (immer2) => currentScope = createScope(currentScope, immer2);
function revokeDraft(draft) {
	const state = draft[DRAFT_STATE];
	if (state.type_ === 0 || state.type_ === 1) state.revoke_();
	else state.revoked_ = true;
}
function processResult(result, scope) {
	scope.unfinalizedDrafts_ = scope.drafts_.length;
	const baseDraft = scope.drafts_[0];
	if (result !== void 0 && result !== baseDraft) {
		if (baseDraft[DRAFT_STATE].modified_) {
			revokeScope(scope);
			die(4);
		}
		if (isDraftable(result)) result = finalize(scope, result);
		const { patchPlugin_ } = scope;
		if (patchPlugin_) patchPlugin_.generateReplacementPatches_(baseDraft[DRAFT_STATE].base_, result, scope);
	} else result = finalize(scope, baseDraft);
	maybeFreeze(scope, result, true);
	revokeScope(scope);
	if (scope.patches_) scope.patchListener_(scope.patches_, scope.inversePatches_);
	return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value) {
	if (isFrozen(value)) return value;
	const state = value[DRAFT_STATE];
	if (!state) return handleValue(value, rootScope.handledSet_, rootScope);
	if (!isSameScope(state, rootScope)) return value;
	if (!state.modified_) return state.base_;
	if (!state.finalized_) {
		const { callbacks_ } = state;
		if (callbacks_) while (callbacks_.length > 0) callbacks_.pop()(rootScope);
		generatePatchesAndFinalize(state, rootScope);
	}
	return state.copy_;
}
function maybeFreeze(scope, value, deep = false) {
	if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) freeze(value, deep);
}
function markStateFinalized(state) {
	state.finalized_ = true;
	state.scope_.unfinalizedDrafts_--;
}
var isSameScope = (state, rootScope) => state.scope_ === rootScope;
var EMPTY_LOCATIONS_RESULT = [];
function updateDraftInParent(parent, draftValue, finalizedValue, originalKey) {
	const parentCopy = latest(parent);
	const parentType = parent.type_;
	if (originalKey !== void 0) {
		if (get(parentCopy, originalKey, parentType) === draftValue) {
			set(parentCopy, originalKey, finalizedValue, parentType);
			return;
		}
	}
	if (!parent.draftLocations_) {
		const draftLocations = parent.draftLocations_ = /* @__PURE__ */ new Map();
		each(parentCopy, (key, value) => {
			if (isDraft(value)) {
				const keys = draftLocations.get(value) || [];
				keys.push(key);
				draftLocations.set(value, keys);
			}
		});
	}
	const locations = parent.draftLocations_.get(draftValue) ?? EMPTY_LOCATIONS_RESULT;
	for (const location of locations) set(parentCopy, location, finalizedValue, parentType);
}
function registerChildFinalizationCallback(parent, child, key) {
	parent.callbacks_.push(function childCleanup(rootScope) {
		const state = child;
		if (!state || !isSameScope(state, rootScope)) return;
		rootScope.mapSetPlugin_?.fixSetContents(state);
		const finalizedValue = getFinalValue(state);
		updateDraftInParent(parent, state.draft_ ?? state, finalizedValue, key);
		generatePatchesAndFinalize(state, rootScope);
	});
}
function generatePatchesAndFinalize(state, rootScope) {
	if (state.modified_ && !state.finalized_ && (state.type_ === 3 || state.type_ === 1 && state.allIndicesReassigned_ || (state.assigned_?.size ?? 0) > 0)) {
		const { patchPlugin_ } = rootScope;
		if (patchPlugin_) {
			const basePath = patchPlugin_.getPath(state);
			if (basePath) patchPlugin_.generatePatches_(state, basePath, rootScope);
		}
		markStateFinalized(state);
	}
}
function handleCrossReference(target, key, value) {
	const { scope_ } = target;
	if (isDraft(value)) {
		const state = value[DRAFT_STATE];
		if (isSameScope(state, scope_)) state.callbacks_.push(function crossReferenceCleanup() {
			prepareCopy(target);
			updateDraftInParent(target, value, getFinalValue(state), key);
		});
	} else if (isDraftable(value)) target.callbacks_.push(function nestedDraftCleanup() {
		const targetCopy = latest(target);
		if (target.type_ === 3) {
			if (targetCopy.has(value)) handleValue(value, scope_.handledSet_, scope_);
		} else if (get(targetCopy, key, target.type_) === value) {
			if (scope_.drafts_.length > 1 && (target.assigned_.get(key) ?? false) === true && target.copy_) handleValue(get(target.copy_, key, target.type_), scope_.handledSet_, scope_);
		}
	});
}
function handleValue(target, handledSet, rootScope) {
	if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) return target;
	if (isDraft(target) || handledSet.has(target) || !isDraftable(target) || isFrozen(target)) return target;
	handledSet.add(target);
	each(target, (key, value) => {
		if (isDraft(value)) {
			const state = value[DRAFT_STATE];
			if (isSameScope(state, rootScope)) {
				set(target, key, getFinalValue(state), target.type_);
				markStateFinalized(state);
			}
		} else if (isDraftable(value)) handleValue(value, handledSet, rootScope);
	});
	return target;
}
function createProxyProxy(base, parent) {
	const baseIsArray = isArray(base);
	const state = {
		type_: baseIsArray ? 1 : 0,
		scope_: parent ? parent.scope_ : getCurrentScope(),
		modified_: false,
		finalized_: false,
		assigned_: void 0,
		parent_: parent,
		base_: base,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: false,
		callbacks_: void 0
	};
	let target = state;
	let traps = objectTraps;
	if (baseIsArray) {
		target = [state];
		traps = arrayTraps;
	}
	const { revoke, proxy } = Proxy.revocable(target, traps);
	state.draft_ = proxy;
	state.revoke_ = revoke;
	return [proxy, state];
}
var objectTraps = {
	get(state, prop) {
		if (prop === DRAFT_STATE) return state;
		let arrayPlugin = state.scope_.arrayMethodsPlugin_;
		const isArrayWithStringProp = state.type_ === 1 && typeof prop === "string";
		if (isArrayWithStringProp) {
			if (arrayPlugin?.isArrayOperationMethod(prop)) return arrayPlugin.createMethodInterceptor(state, prop);
		}
		const source = latest(state);
		if (!has(source, prop, state.type_)) return readPropFromProto(state, source, prop);
		const value = source[prop];
		if (state.finalized_ || !isDraftable(value)) return value;
		if (isArrayWithStringProp && state.operationMethod && arrayPlugin?.isMutatingArrayMethod(state.operationMethod) && isArrayIndex(prop)) return value;
		if (value === peek(state.base_, prop) || isRelocatedBaseRef(state, prop, value)) {
			prepareCopy(state);
			const childKey = state.type_ === 1 ? +prop : prop;
			const childDraft = createProxy(state.scope_, value, state, childKey);
			return state.copy_[childKey] = childDraft;
		}
		return value;
	},
	has(state, prop) {
		return prop in latest(state);
	},
	ownKeys(state) {
		return Reflect.ownKeys(latest(state));
	},
	set(state, prop, value) {
		const desc = getDescriptorFromProto(latest(state), prop);
		if (desc?.set) {
			desc.set.call(state.draft_, value);
			return true;
		}
		if (!state.modified_) {
			const current2 = peek(latest(state), prop);
			const currentState = current2?.[DRAFT_STATE];
			if (currentState && currentState.base_ === value) {
				state.copy_[prop] = value;
				state.assigned_.delete(prop);
				return true;
			}
			if (is(value, current2) && (value !== void 0 || has(state.base_, prop, state.type_))) return true;
			prepareCopy(state);
			markChanged(state);
		}
		if (state.copy_[prop] === value && (value !== void 0 || has(state.copy_, prop, state.type_)) || Number.isNaN(value) && Number.isNaN(state.copy_[prop])) return true;
		state.copy_[prop] = value;
		state.assigned_.set(prop, true);
		handleCrossReference(state, prop, value);
		return true;
	},
	deleteProperty(state, prop) {
		prepareCopy(state);
		if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
			state.assigned_.set(prop, false);
			markChanged(state);
		} else state.assigned_.delete(prop);
		if (state.copy_) delete state.copy_[prop];
		return true;
	},
	getOwnPropertyDescriptor(state, prop) {
		const owner = latest(state);
		const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
		if (!desc) return desc;
		return {
			[WRITABLE]: true,
			[CONFIGURABLE]: state.type_ !== 1 || prop !== "length",
			[ENUMERABLE]: desc[ENUMERABLE],
			[VALUE]: owner[prop]
		};
	},
	defineProperty() {
		die(11);
	},
	getPrototypeOf(state) {
		return getPrototypeOf(state.base_);
	},
	setPrototypeOf() {
		die(12);
	}
};
var arrayTraps = {};
for (let key in objectTraps) {
	let fn = objectTraps[key];
	arrayTraps[key] = function() {
		const args = arguments;
		args[0] = args[0][0];
		return fn.apply(this, args);
	};
}
arrayTraps.deleteProperty = function(state, prop) {
	return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
	return objectTraps.set.call(this, state[0], prop, value, state[0]);
};
function peek(draft, prop) {
	const state = draft[DRAFT_STATE];
	return (state ? latest(state) : draft)[prop];
}
function isRelocatedBaseRef(state, prop, value) {
	if (state.type_ !== 1 || !state.allIndicesReassigned_ || !isDraftable(value) || value[DRAFT_STATE]) return false;
	return state.baseRefs_.has(value);
}
function readPropFromProto(state, source, prop) {
	const desc = getDescriptorFromProto(source, prop);
	return desc ? VALUE in desc ? desc[VALUE] : desc.get?.call(state.draft_) : void 0;
}
function getDescriptorFromProto(source, prop) {
	if (!(prop in source)) return void 0;
	let proto = getPrototypeOf(source);
	while (proto) {
		const desc = Object.getOwnPropertyDescriptor(proto, prop);
		if (desc) return desc;
		proto = getPrototypeOf(proto);
	}
}
function markChanged(state) {
	if (!state.modified_) {
		state.modified_ = true;
		if (state.parent_) markChanged(state.parent_);
	}
}
function prepareCopy(state) {
	if (!state.copy_) {
		state.assigned_ = /* @__PURE__ */ new Map();
		state.copy_ = shallowCopy(state.base_, state.scope_.immer_.useStrictShallowCopy_);
	}
}
var Immer2 = class {
	constructor(config) {
		this.autoFreeze_ = true;
		this.useStrictShallowCopy_ = false;
		this.useStrictIteration_ = false;
		/**
		* The `produce` function takes a value and a "recipe function" (whose
		* return value often depends on the base state). The recipe function is
		* free to mutate its first argument however it wants. All mutations are
		* only ever applied to a __copy__ of the base state.
		*
		* Pass only a function to create a "curried producer" which relieves you
		* from passing the recipe function every time.
		*
		* Only plain objects and arrays are made mutable. All other objects are
		* considered uncopyable.
		*
		* Note: This function is __bound__ to its `Immer` instance.
		*
		* @param {any} base - the initial state
		* @param {Function} recipe - function that receives a proxy of the base state as first argument and which can be freely modified
		* @param {Function} patchListener - optional function that will be called with all the patches produced here
		* @returns {any} a new state, or the initial state if nothing was modified
		*/
		this.produce = (base, recipe, patchListener) => {
			if (isFunction(base) && !isFunction(recipe)) {
				const defaultBase = recipe;
				recipe = base;
				const self = this;
				return function curriedProduce(base2 = defaultBase, ...args) {
					return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
				};
			}
			if (!isFunction(recipe)) die(6);
			if (patchListener !== void 0 && !isFunction(patchListener)) die(7);
			let result;
			if (isDraftable(base)) {
				const scope = enterScope(this);
				const proxy = createProxy(scope, base, void 0);
				let hasError = true;
				try {
					result = recipe(proxy);
					hasError = false;
				} finally {
					if (hasError) revokeScope(scope);
					else leaveScope(scope);
				}
				usePatchesInScope(scope, patchListener);
				return processResult(result, scope);
			} else if (!base || !isObjectish(base)) {
				result = recipe(base);
				if (result === void 0) result = base;
				if (result === NOTHING) result = void 0;
				if (this.autoFreeze_) freeze(result, true);
				if (patchListener) {
					const p = [];
					const ip = [];
					getPlugin(PluginPatches).generateReplacementPatches_(base, result, {
						patches_: p,
						inversePatches_: ip
					});
					patchListener(p, ip);
				}
				return result;
			} else die(1, base);
		};
		this.produceWithPatches = (base, recipe) => {
			if (isFunction(base)) return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
			let patches, inversePatches;
			return [
				this.produce(base, recipe, (p, ip) => {
					patches = p;
					inversePatches = ip;
				}),
				patches,
				inversePatches
			];
		};
		if (isBoolean$1(config?.autoFreeze)) this.setAutoFreeze(config.autoFreeze);
		const strictShallowCopy = config?.useStrictShallowCopy;
		if (isBoolean$1(strictShallowCopy) || strictShallowCopy === "class_only") this.setUseStrictShallowCopy(strictShallowCopy);
		if (isBoolean$1(config?.useStrictIteration)) this.setUseStrictIteration(config.useStrictIteration);
	}
	createDraft(base) {
		if (!isDraftable(base)) die(8);
		if (isDraft(base)) base = current(base);
		const scope = enterScope(this);
		const proxy = createProxy(scope, base, void 0);
		proxy[DRAFT_STATE].isManual_ = true;
		leaveScope(scope);
		return proxy;
	}
	finishDraft(draft, patchListener) {
		const state = draft && draft[DRAFT_STATE];
		if (!state || !state.isManual_) die(9);
		const { scope_: scope } = state;
		usePatchesInScope(scope, patchListener);
		return processResult(void 0, scope);
	}
	/**
	* Pass true to automatically freeze all copies created by Immer.
	*
	* By default, auto-freezing is enabled.
	*/
	setAutoFreeze(value) {
		this.autoFreeze_ = value;
	}
	/**
	* Pass true to enable strict shallow copy.
	*
	* By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
	*/
	setUseStrictShallowCopy(value) {
		this.useStrictShallowCopy_ = value;
	}
	/**
	* Pass false to use faster iteration that skips non-enumerable properties
	* but still handles symbols for compatibility.
	*
	* By default, strict iteration is enabled (includes all own properties).
	*/
	setUseStrictIteration(value) {
		this.useStrictIteration_ = value;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(base, patches) {
		let i;
		for (i = patches.length - 1; i >= 0; i--) {
			const patch = patches[i];
			if (patch.path.length === 0 && patch.op === "replace") {
				base = patch.value;
				break;
			}
		}
		if (i > -1) patches = patches.slice(i + 1);
		const applyPatchesImpl = getPlugin(PluginPatches).applyPatches_;
		if (isDraft(base)) return applyPatchesImpl(base, patches);
		return this.produce(base, (draft) => applyPatchesImpl(draft, patches));
	}
};
function createProxy(rootScope, value, parent, key) {
	const [draft, state] = isMap(value) ? getPlugin(PluginMapSet).proxyMap_(value, parent) : isSet(value) ? getPlugin(PluginMapSet).proxySet_(value, parent) : createProxyProxy(value, parent);
	(parent?.scope_ ?? getCurrentScope()).drafts_.push(draft);
	state.callbacks_ = parent?.callbacks_ ?? [];
	state.key_ = key;
	if (parent && key !== void 0) registerChildFinalizationCallback(parent, state, key);
	else state.callbacks_.push(function rootDraftCleanup(rootScope2) {
		rootScope2.mapSetPlugin_?.fixSetContents(state);
		const { patchPlugin_ } = rootScope2;
		if (state.modified_ && patchPlugin_) patchPlugin_.generatePatches_(state, [], rootScope2);
	});
	return draft;
}
function current(value) {
	if (!isDraft(value)) die(10, value);
	return currentImpl(value);
}
function currentImpl(value) {
	if (!isDraftable(value) || isFrozen(value)) return value;
	const state = value[DRAFT_STATE];
	let copy;
	let strict = true;
	if (state) {
		if (!state.modified_) return state.base_;
		state.finalized_ = true;
		copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
		strict = state.scope_.immer_.shouldUseStrictIteration();
	} else copy = shallowCopy(value, true);
	const source = copy;
	if (isSet(copy)) copy = /* @__PURE__ */ new Set();
	each(source, (key, childValue) => {
		set(copy, key, currentImpl(childValue));
	}, strict);
	if (state) state.finalized_ = false;
	return copy;
}
var _globalIterator = globalThis.Iterator;
var hasIteratorFrom = typeof _globalIterator?.from === "function";
var immer = new Immer2();
var produce = immer.produce;

// ../../node_modules/.pnpm/reselect@5.3.0/node_modules/reselect/dist/reselect.mjs
var StrongRef = class {
	constructor(value) {
		this.value = value;
	}
	deref() {
		return this.value;
	}
};
var getWeakRef = () => typeof WeakRef === "undefined" ? StrongRef : WeakRef;
var Ref = /* @__PURE__ */ getWeakRef();
var UNTERMINATED = 0;
var TERMINATED = 1;
function createCacheNode() {
	return {
		s: UNTERMINATED,
		v: void 0,
		o: null,
		p: null
	};
}
function maybeDeref(r) {
	if (r instanceof Ref) return r.deref();
	return r;
}
function weakMapMemoize(func, options = {}) {
	let fnNode = createCacheNode();
	const { resultEqualityCheck, maxSize } = options;
	const useGenerations = maxSize !== void 0;
	if (useGenerations && (!Number.isInteger(maxSize) || maxSize < 1)) throw new TypeError(`maxSize must be a positive integer, received: ${maxSize}`);
	let prevNode = null;
	let insertionCount = 0;
	let lastResult;
	let resultsCount = 0;
	function maybeFlipGenerations() {
		if (insertionCount >= maxSize) {
			prevNode = fnNode;
			fnNode = createCacheNode();
			insertionCount = 0;
		}
	}
	function memoized() {
		let cacheNode = fnNode;
		const { length } = arguments;
		for (let i = 0, l = length; i < l; i++) {
			const arg = arguments[i];
			if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
				let objectCache = cacheNode.o;
				if (objectCache === null) cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap();
				const objectNode = objectCache.get(arg);
				if (objectNode === void 0) {
					cacheNode = createCacheNode();
					objectCache.set(arg, cacheNode);
				} else cacheNode = objectNode;
			} else {
				let primitiveCache = cacheNode.p;
				if (primitiveCache === null) cacheNode.p = primitiveCache = /* @__PURE__ */ new Map();
				const primitiveNode = primitiveCache.get(arg);
				if (primitiveNode === void 0) {
					cacheNode = createCacheNode();
					primitiveCache.set(arg, cacheNode);
					insertionCount++;
				} else cacheNode = primitiveNode;
			}
		}
		if (cacheNode.s === TERMINATED) return cacheNode.v;
		if (prevNode !== null) {
			let prevCacheNode = prevNode;
			for (let i = 0, l = length; i < l; i++) {
				const arg = arguments[i];
				let next;
				if (typeof arg === "function" || typeof arg === "object" && arg !== null) {
					const prevObjectCache = prevCacheNode.o;
					next = prevObjectCache !== null ? prevObjectCache.get(arg) : void 0;
				} else {
					const prevPrimitiveCache = prevCacheNode.p;
					next = prevPrimitiveCache !== null ? prevPrimitiveCache.get(arg) : void 0;
				}
				if (next === void 0) {
					prevCacheNode = null;
					break;
				}
				prevCacheNode = next;
			}
			if (prevCacheNode !== null && prevCacheNode.s === TERMINATED) {
				const promotedNode = cacheNode;
				promotedNode.s = TERMINATED;
				promotedNode.v = prevCacheNode.v;
				maybeFlipGenerations();
				return prevCacheNode.v;
			}
		}
		const terminatedNode = cacheNode;
		let result = func.apply(null, arguments);
		resultsCount++;
		if (resultEqualityCheck) {
			const lastResultValue = maybeDeref(lastResult);
			if (lastResultValue != null && resultEqualityCheck(lastResultValue, result)) {
				result = lastResultValue;
				resultsCount !== 0 && resultsCount--;
			}
			lastResult = typeof result === "object" && result !== null || typeof result === "function" ? /* @__PURE__ */ new Ref(result) : result;
		}
		terminatedNode.s = TERMINATED;
		terminatedNode.v = result;
		if (useGenerations) maybeFlipGenerations();
		return result;
	}
	memoized.clearCache = () => {
		fnNode = createCacheNode();
		prevNode = null;
		insertionCount = 0;
		memoized.resetResultsCount();
	};
	memoized.resultsCount = () => resultsCount;
	memoized.resetResultsCount = () => {
		resultsCount = 0;
	};
	return memoized;
}
function assertIsFunction(func, errorMessage = `expected a function, instead received ${typeof func}`) {
	if (typeof func !== "function") throw new TypeError(errorMessage);
}
function assertIsArrayOfFunctions(array, errorMessage = `expected all items to be functions, instead received the following types: `) {
	if (!array.every((item) => typeof item === "function")) {
		const itemTypes = array.map((item) => typeof item === "function" ? `function ${item.name || "unnamed"}()` : typeof item).join(", ");
		throw new TypeError(`${errorMessage}[${itemTypes}]`);
	}
}
var ensureIsArray = (item) => {
	return Array.isArray(item) ? item : [item];
};
function getDependencies(createSelectorArgs) {
	const dependencies = Array.isArray(createSelectorArgs[0]) ? createSelectorArgs[0] : createSelectorArgs;
	assertIsArrayOfFunctions(dependencies, `createSelector expects all input-selectors to be functions, but received the following types: `);
	return dependencies;
}
function createSelectorCreator(memoizeOrOptions, ...memoizeOptionsFromArgs) {
	const createSelectorCreatorOptions = typeof memoizeOrOptions === "function" ? {
		memoize: memoizeOrOptions,
		memoizeOptions: memoizeOptionsFromArgs
	} : memoizeOrOptions;
	const createSelector2 = (...createSelectorArgs) => {
		let recomputations = 0;
		let dependencyRecomputations = 0;
		let lastResult;
		let directlyPassedOptions = {};
		let resultFunc = createSelectorArgs.pop();
		if (typeof resultFunc === "object") {
			directlyPassedOptions = resultFunc;
			resultFunc = createSelectorArgs.pop();
		}
		assertIsFunction(resultFunc, `createSelector expects an output function after the inputs, but received: [${typeof resultFunc}]`);
		const { memoize, memoizeOptions = [], argsMemoize = weakMapMemoize, argsMemoizeOptions = [] } = {
			...createSelectorCreatorOptions,
			...directlyPassedOptions
		};
		const finalMemoizeOptions = ensureIsArray(memoizeOptions);
		const finalArgsMemoizeOptions = ensureIsArray(argsMemoizeOptions);
		const dependencies = getDependencies(createSelectorArgs);
		const memoizedResultFunc = memoize(function recomputationWrapper() {
			recomputations++;
			return resultFunc.apply(null, arguments);
		}, ...finalMemoizeOptions);
		const selector = argsMemoize(function dependenciesChecker() {
			dependencyRecomputations++;
			const { length } = dependencies;
			const inputSelectorResults = new Array(length);
			for (let i = 0; i < length; i++) inputSelectorResults[i] = dependencies[i].apply(null, arguments);
			lastResult = memoizedResultFunc.apply(null, inputSelectorResults);
			return lastResult;
		}, ...finalArgsMemoizeOptions);
		return Object.assign(selector, {
			resultFunc,
			memoizedResultFunc,
			dependencies,
			dependencyRecomputations: () => dependencyRecomputations,
			resetDependencyRecomputations: () => {
				dependencyRecomputations = 0;
			},
			lastResult: () => lastResult,
			recomputations: () => recomputations,
			resetRecomputations: () => {
				recomputations = 0;
			},
			memoize,
			argsMemoize
		});
	};
	Object.assign(createSelector2, { withTypes: () => createSelector2 });
	return createSelector2;
}
var createSelector = /* @__PURE__ */ createSelectorCreator(weakMapMemoize);

// ../../node_modules/.pnpm/redux-thunk@3.1.0_redux@5.0.1/node_modules/redux-thunk/dist/redux-thunk.mjs
function createThunkMiddleware(extraArgument) {
	const middleware = ({ dispatch, getState }) => (next) => (action) => {
		if (typeof action === "function") return action(dispatch, getState, extraArgument);
		return next(action);
	};
	return middleware;
}
var thunk = createThunkMiddleware();
var withExtraArgument = createThunkMiddleware;

// ../../node_modules/.pnpm/@reduxjs+toolkit@2.14.0_@types+react@19.3.0_react-redux@9.3.0_@types+react@19.3.0_react@19.2.3_redux@5.0.1__react@19.2.3/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs
var composeWithDevTools = typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
	if (arguments.length === 0) return void 0;
	if (typeof arguments[0] === "object") return compose;
	return compose.apply(null, arguments);
};
typeof window !== "undefined" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
var hasMatchFunction = (v) => {
	return v && typeof v.match === "function";
};
function createAction(type, prepareAction) {
	function actionCreator(...args) {
		if (prepareAction) {
			let prepared = prepareAction(...args);
			if (!prepared) throw new Error(formatProdErrorMessage(0));
			return {
				type,
				payload: prepared.payload,
				..."meta" in prepared && { meta: prepared.meta },
				..."error" in prepared && { error: prepared.error }
			};
		}
		return {
			type,
			payload: args[0]
		};
	}
	actionCreator.toString = () => `${type}`;
	actionCreator.type = type;
	actionCreator.match = (action) => action != null && action.type === type && isAction(action);
	return actionCreator;
}
var Tuple = class Tuple extends Array {
	constructor(...items) {
		super(...items);
		Object.setPrototypeOf(this, Tuple.prototype);
	}
	static get [Symbol.species]() {
		return Tuple;
	}
	concat(...arr) {
		return super.concat.apply(this, arr);
	}
	prepend(...arr) {
		if (arr.length === 1 && Array.isArray(arr[0])) return new Tuple(...arr[0].concat(this));
		return new Tuple(...arr.concat(this));
	}
};
function freezeDraftable(val) {
	return isDraftable(val) ? produce(val, () => {}) : val;
}
function getOrInsertComputed(map, key, compute) {
	if (map.has(key)) return map.get(key);
	return map.set(key, compute(key)).get(key);
}
function isBoolean(x) {
	return typeof x === "boolean";
}
var buildGetDefaultMiddleware = () => function getDefaultMiddleware(options) {
	const { thunk: thunk$1 = true, immutableCheck = true, serializableCheck = true, actionCreatorCheck = true } = options ?? {};
	let middlewareArray = new Tuple();
	if (thunk$1) {
		if (isBoolean(thunk$1)) middlewareArray.push(thunk);
		else middlewareArray.push(withExtraArgument(thunk$1.extraArgument));
	}
	return middlewareArray;
};
var SHOULD_AUTOBATCH = "RTK_autoBatch";
var createQueueWithTimer = (timeout) => {
	return (notify) => {
		setTimeout(notify, timeout);
	};
};
var createRafWithFallbackTimer = (raf, caf, timeout) => {
	return (notify) => {
		let called = false;
		let rafId;
		let timerId;
		const callback = () => {
			if (called) return;
			called = true;
			caf?.(rafId);
			clearTimeout(timerId);
			notify();
		};
		rafId = raf(callback);
		timerId = setTimeout(callback, timeout);
	};
};
var autoBatchEnhancer = (options = { type: "raf" }) => (next) => (...args) => {
	const store = next(...args);
	let notifying = true;
	let shouldNotifyAtEndOfTick = false;
	let notificationQueued = false;
	const listeners = /* @__PURE__ */ new Set();
	const queueCallback = options.type === "tick" ? queueMicrotask : options.type === "raf" ? typeof window !== "undefined" && window.requestAnimationFrame ? createRafWithFallbackTimer(window.requestAnimationFrame, window.cancelAnimationFrame, 100) : createQueueWithTimer(10) : options.type === "callback" ? options.queueNotification : createQueueWithTimer(options.timeout);
	const notifyListeners = () => {
		notificationQueued = false;
		if (shouldNotifyAtEndOfTick) {
			shouldNotifyAtEndOfTick = false;
			listeners.forEach((l) => l());
		}
	};
	return Object.assign({}, store, {
		subscribe(listener) {
			const wrappedListener = () => notifying && listener();
			const unsubscribe = store.subscribe(wrappedListener);
			listeners.add(listener);
			return () => {
				unsubscribe();
				listeners.delete(listener);
			};
		},
		dispatch(action) {
			try {
				notifying = !action?.meta?.[SHOULD_AUTOBATCH];
				shouldNotifyAtEndOfTick = !notifying;
				if (shouldNotifyAtEndOfTick) {
					if (!notificationQueued) {
						notificationQueued = true;
						queueCallback(notifyListeners);
					}
				}
				return store.dispatch(action);
			} finally {
				notifying = true;
			}
		}
	});
};
var buildGetDefaultEnhancers = (middlewareEnhancer) => function getDefaultEnhancers(options) {
	const { autoBatch = true } = options ?? {};
	let enhancerArray = new Tuple(middlewareEnhancer);
	if (autoBatch) enhancerArray.push(autoBatchEnhancer(typeof autoBatch === "object" ? autoBatch : void 0));
	return enhancerArray;
};
function configureStore(options) {
	const getDefaultMiddleware = buildGetDefaultMiddleware();
	const { reducer = void 0, middleware, devTools = true, duplicateMiddlewareCheck = true, preloadedState = void 0, enhancers = void 0 } = options || {};
	let rootReducer;
	if (typeof reducer === "function") rootReducer = reducer;
	else if (isPlainObject$1(reducer)) rootReducer = combineReducers(reducer);
	else throw new Error(formatProdErrorMessage(1));
	let finalMiddleware;
	if (typeof middleware === "function") finalMiddleware = middleware(getDefaultMiddleware);
	else finalMiddleware = getDefaultMiddleware();
	let finalCompose = compose;
	if (devTools) finalCompose = composeWithDevTools({
		trace: false,
		...typeof devTools === "object" && devTools
	});
	const middlewareEnhancer = applyMiddleware(...finalMiddleware);
	const getDefaultEnhancers = buildGetDefaultEnhancers(middlewareEnhancer);
	let storeEnhancers = typeof enhancers === "function" ? enhancers(getDefaultEnhancers) : getDefaultEnhancers();
	const composedEnhancer = finalCompose(...storeEnhancers);
	return createStore(rootReducer, preloadedState, composedEnhancer);
}
function executeReducerBuilderCallback(builderCallback) {
	const actionsMap = {};
	const actionMatchers = [];
	let defaultCaseReducer;
	const builder = {
		addCase(typeOrActionCreator, reducer) {
			const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
			if (!type) throw new Error(formatProdErrorMessage(28));
			if (type in actionsMap) throw new Error(formatProdErrorMessage(29));
			actionsMap[type] = reducer;
			return builder;
		},
		addAsyncThunk(asyncThunk, reducers) {
			if (reducers.pending) actionsMap[asyncThunk.pending.type] = reducers.pending;
			if (reducers.rejected) actionsMap[asyncThunk.rejected.type] = reducers.rejected;
			if (reducers.fulfilled) actionsMap[asyncThunk.fulfilled.type] = reducers.fulfilled;
			if (reducers.settled) actionMatchers.push({
				matcher: asyncThunk.settled,
				reducer: reducers.settled
			});
			return builder;
		},
		addMatcher(matcher, reducer) {
			actionMatchers.push({
				matcher,
				reducer
			});
			return builder;
		},
		addDefaultCase(reducer) {
			defaultCaseReducer = reducer;
			return builder;
		}
	};
	builderCallback(builder);
	return [
		actionsMap,
		actionMatchers,
		defaultCaseReducer
	];
}
function isStateFunction(x) {
	return typeof x === "function";
}
function createReducer(initialState, mapOrBuilderCallback) {
	let [actionsMap, finalActionMatchers, finalDefaultCaseReducer] = executeReducerBuilderCallback(mapOrBuilderCallback);
	let getInitialState;
	if (isStateFunction(initialState)) getInitialState = () => freezeDraftable(initialState());
	else {
		const frozenInitialState = freezeDraftable(initialState);
		getInitialState = () => frozenInitialState;
	}
	function applyCaseReducer(previousState, caseReducer, action) {
		if (isDraft(previousState)) {
			const result = caseReducer(previousState, action);
			if (result === void 0) return previousState;
			return result;
		} else if (!isDraftable(previousState)) {
			const result = caseReducer(previousState, action);
			if (result === void 0) {
				if (previousState === null) return previousState;
				throw new Error(formatProdErrorMessage(9));
			}
			return result;
		} else return produce(previousState, (draft) => {
			return caseReducer(draft, action);
		});
	}
	function reducer(state = getInitialState(), action) {
		const caseReducer = actionsMap[action.type];
		let matchedReducers;
		for (const { matcher, reducer } of finalActionMatchers) if (matcher(action) && reducer) (matchedReducers ??= []).push(reducer);
		if (!caseReducer && !matchedReducers) return finalDefaultCaseReducer ? applyCaseReducer(state, finalDefaultCaseReducer, action) : state;
		if (caseReducer) state = applyCaseReducer(state, caseReducer, action);
		if (matchedReducers) for (const matchedReducer of matchedReducers) state = applyCaseReducer(state, matchedReducer, action);
		return state;
	}
	reducer.getInitialState = getInitialState;
	return reducer;
}
var matches = (matcher, action) => {
	if (hasMatchFunction(matcher)) return matcher.match(action);
	else return matcher(action);
};
function isAnyOf(...matchers) {
	return (action) => {
		return matchers.some((matcher) => matches(matcher, action));
	};
}
var urlAlphabet = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW";
var nanoid = (size = 21) => {
	let id = "";
	let i = size;
	while (i--) id += urlAlphabet[Math.random() * 64 | 0];
	return id;
};
var commonProperties = [
	"name",
	"message",
	"stack",
	"code"
];
var RejectWithValue = class {
	payload;
	meta;
	_type;
	constructor(payload, meta) {
		this.payload = payload;
		this.meta = meta;
	}
};
var FulfillWithMeta = class {
	payload;
	meta;
	_type;
	constructor(payload, meta) {
		this.payload = payload;
		this.meta = meta;
	}
};
var miniSerializeError = (value) => {
	if (typeof value === "object" && value !== null) {
		const simpleError = {};
		for (const property of commonProperties) if (typeof value[property] === "string") simpleError[property] = value[property];
		return simpleError;
	}
	return { message: String(value) };
};
var externalAbortMessage = "External signal was aborted";
var createAsyncThunk = /* @__PURE__ */ (() => {
	function createAsyncThunk(typePrefix, payloadCreator, options) {
		const fulfilled = createAction(typePrefix + "/fulfilled", (payload, requestId, arg, meta) => ({
			payload,
			meta: {
				...meta || {},
				arg,
				requestId,
				requestStatus: "fulfilled"
			}
		}));
		const pending = createAction(typePrefix + "/pending", (requestId, arg, meta) => ({
			payload: void 0,
			meta: {
				...meta || {},
				arg,
				requestId,
				requestStatus: "pending"
			}
		}));
		const rejected = createAction(typePrefix + "/rejected", (error, requestId, arg, payload, meta) => ({
			payload,
			error: (options && options.serializeError || miniSerializeError)(error || "Rejected"),
			meta: {
				...meta || {},
				arg,
				requestId,
				rejectedWithValue: payload !== void 0,
				requestStatus: "rejected",
				aborted: error?.name === "AbortError",
				condition: error?.name === "ConditionError"
			}
		}));
		function actionCreator(arg, { signal } = {}) {
			return (dispatch, getState, extra) => {
				const requestId = options?.idGenerator ? options.idGenerator(arg) : nanoid();
				const abortController = new AbortController();
				let abortHandler;
				let abortReason;
				function abort(reason) {
					abortReason = reason;
					abortController.abort();
				}
				if (signal) {
					if (signal.aborted) abort(externalAbortMessage);
					else signal.addEventListener("abort", () => abort(externalAbortMessage), { once: true });
				}
				const promise = async function() {
					let finalAction;
					try {
						let conditionResult = options?.condition?.(arg, {
							getState,
							extra
						});
						if (isThenable(conditionResult)) conditionResult = await conditionResult;
						if (conditionResult === false) throw {
							name: "ConditionError",
							message: "Aborted due to condition callback returning false."
						};
						if (abortController.signal.aborted) throw {
							name: "AbortError",
							message: abortReason || "Aborted"
						};
						const abortedPromise = new Promise((_, reject) => {
							abortHandler = () => {
								reject({
									name: "AbortError",
									message: abortReason || "Aborted"
								});
							};
							abortController.signal.addEventListener("abort", abortHandler, { once: true });
						});
						dispatch(pending(requestId, arg, options?.getPendingMeta?.({
							requestId,
							arg
						}, {
							getState,
							extra
						})));
						finalAction = await Promise.race([abortedPromise, Promise.resolve(payloadCreator(arg, {
							dispatch,
							getState,
							extra,
							requestId,
							signal: abortController.signal,
							abort,
							rejectWithValue: ((value, meta) => {
								return new RejectWithValue(value, meta);
							}),
							fulfillWithValue: ((value, meta) => {
								return new FulfillWithMeta(value, meta);
							})
						})).then((result) => {
							if (result instanceof RejectWithValue) throw result;
							if (result instanceof FulfillWithMeta) return fulfilled(result.payload, requestId, arg, result.meta);
							return fulfilled(result, requestId, arg);
						})]);
					} catch (err) {
						finalAction = err instanceof RejectWithValue ? rejected(null, requestId, arg, err.payload, err.meta) : rejected(err, requestId, arg);
					} finally {
						if (abortHandler) abortController.signal.removeEventListener("abort", abortHandler);
					}
					if (!(options && !options.dispatchConditionRejection && rejected.match(finalAction) && finalAction.meta.condition)) dispatch(finalAction);
					return finalAction;
				}();
				return Object.assign(promise, {
					abort,
					requestId,
					arg,
					unwrap() {
						return promise.then(unwrapResult);
					}
				});
			};
		}
		return Object.assign(actionCreator, {
			pending,
			rejected,
			fulfilled,
			settled: isAnyOf(rejected, fulfilled),
			typePrefix
		});
	}
	createAsyncThunk.withTypes = () => createAsyncThunk;
	return createAsyncThunk;
})();
function unwrapResult(action) {
	if (action.meta && action.meta.rejectedWithValue) throw action.payload;
	if (action.error) throw action.error;
	return action.payload;
}
function isThenable(value) {
	return value !== null && typeof value === "object" && typeof value.then === "function";
}
var asyncThunkSymbol = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function getType(slice, actionKey) {
	return `${slice}/${actionKey}`;
}
function buildCreateSlice({ creators } = {}) {
	const cAT = creators?.asyncThunk?.[asyncThunkSymbol];
	return function createSlice(options) {
		const { name, reducerPath = name } = options;
		if (!name) throw new Error(formatProdErrorMessage(11));
		const reducers = (typeof options.reducers === "function" ? options.reducers(buildReducerCreators()) : options.reducers) || {};
		const reducerNames = Object.keys(reducers);
		const context = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: []
		};
		const contextMethods = {
			addCase(typeOrActionCreator, reducer) {
				const type = typeof typeOrActionCreator === "string" ? typeOrActionCreator : typeOrActionCreator.type;
				if (!type) throw new Error(formatProdErrorMessage(12));
				if (type in context.sliceCaseReducersByType) throw new Error(formatProdErrorMessage(13));
				context.sliceCaseReducersByType[type] = reducer;
				return contextMethods;
			},
			addMatcher(matcher, reducer) {
				context.sliceMatchers.push({
					matcher,
					reducer
				});
				return contextMethods;
			},
			exposeAction(name, actionCreator) {
				context.actionCreators[name] = actionCreator;
				return contextMethods;
			},
			exposeCaseReducer(name, reducer) {
				context.sliceCaseReducersByName[name] = reducer;
				return contextMethods;
			}
		};
		reducerNames.forEach((reducerName) => {
			const reducerDefinition = reducers[reducerName];
			const reducerDetails = {
				reducerName,
				type: getType(name, reducerName),
				createNotation: typeof options.reducers === "function"
			};
			if (isAsyncThunkSliceReducerDefinition(reducerDefinition)) handleThunkCaseReducerDefinition(reducerDetails, reducerDefinition, contextMethods, cAT);
			else handleNormalReducerDefinition(reducerDetails, reducerDefinition, contextMethods);
		});
		function buildReducer() {
			const [extraReducers = {}, actionMatchers = [], defaultCaseReducer = void 0] = typeof options.extraReducers === "function" ? executeReducerBuilderCallback(options.extraReducers) : [options.extraReducers];
			const finalCaseReducers = {
				...extraReducers,
				...context.sliceCaseReducersByType
			};
			return createReducer(options.initialState, (builder) => {
				for (let key in finalCaseReducers) builder.addCase(key, finalCaseReducers[key]);
				for (let sM of context.sliceMatchers) builder.addMatcher(sM.matcher, sM.reducer);
				for (let m of actionMatchers) builder.addMatcher(m.matcher, m.reducer);
				if (defaultCaseReducer) builder.addDefaultCase(defaultCaseReducer);
			});
		}
		const selectSelf = (state) => state;
		const injectedSelectorCache = /* @__PURE__ */ new Map();
		const injectedStateCache = /* @__PURE__ */ new WeakMap();
		let _reducer;
		function reducer(state, action) {
			if (!_reducer) _reducer = buildReducer();
			return _reducer(state, action);
		}
		function getInitialState() {
			if (!_reducer) _reducer = buildReducer();
			return _reducer.getInitialState();
		}
		function makeSelectorProps(reducerPath, injected = false) {
			function selectSlice(state) {
				let sliceState = state[reducerPath];
				if (typeof sliceState === "undefined") {
					if (injected) sliceState = getOrInsertComputed(injectedStateCache, selectSlice, getInitialState);
				}
				return sliceState;
			}
			function getSelectors(selectState = selectSelf) {
				return getOrInsertComputed(getOrInsertComputed(injectedSelectorCache, injected, () => /* @__PURE__ */ new WeakMap()), selectState, () => {
					const map = {};
					for (const [name, selector] of Object.entries(options.selectors ?? {})) map[name] = wrapSelector(selector, selectState, () => getOrInsertComputed(injectedStateCache, selectState, getInitialState), injected);
					return map;
				});
			}
			return {
				reducerPath,
				getSelectors,
				get selectors() {
					return getSelectors(selectSlice);
				},
				selectSlice
			};
		}
		const slice = {
			name,
			reducer,
			actions: context.actionCreators,
			caseReducers: context.sliceCaseReducersByName,
			getInitialState,
			...makeSelectorProps(reducerPath),
			injectInto(injectable, { reducerPath: pathOpt, ...config } = {}) {
				const newReducerPath = pathOpt ?? reducerPath;
				injectable.inject({
					reducerPath: newReducerPath,
					reducer
				}, config);
				return {
					...slice,
					...makeSelectorProps(newReducerPath, true)
				};
			}
		};
		return slice;
	};
}
function wrapSelector(selector, selectState, getInitialState, injected) {
	function wrapper(rootState, ...args) {
		let sliceState = selectState(rootState);
		if (typeof sliceState === "undefined") {
			if (injected) sliceState = getInitialState();
		}
		return selector(sliceState, ...args);
	}
	wrapper.unwrapped = selector;
	return wrapper;
}
var createSlice = /* @__PURE__ */ buildCreateSlice();
function buildReducerCreators() {
	function asyncThunk(payloadCreator, config) {
		return {
			_reducerDefinitionType: "asyncThunk",
			payloadCreator,
			...config
		};
	}
	asyncThunk.withTypes = () => asyncThunk;
	return {
		reducer(caseReducer) {
			return Object.assign({ [caseReducer.name](...args) {
				return caseReducer(...args);
			} }[caseReducer.name], { _reducerDefinitionType: "reducer" });
		},
		preparedReducer(prepare, reducer) {
			return {
				_reducerDefinitionType: "reducerWithPrepare",
				prepare,
				reducer
			};
		},
		asyncThunk
	};
}
function handleNormalReducerDefinition({ type, reducerName, createNotation }, maybeReducerWithPrepare, context) {
	let caseReducer;
	let prepareCallback;
	if ("reducer" in maybeReducerWithPrepare) {
		if (createNotation && !isCaseReducerWithPrepareDefinition(maybeReducerWithPrepare)) throw new Error(formatProdErrorMessage(17));
		caseReducer = maybeReducerWithPrepare.reducer;
		prepareCallback = maybeReducerWithPrepare.prepare;
	} else caseReducer = maybeReducerWithPrepare;
	context.addCase(type, caseReducer).exposeCaseReducer(reducerName, caseReducer).exposeAction(reducerName, prepareCallback ? createAction(type, prepareCallback) : createAction(type));
}
function isAsyncThunkSliceReducerDefinition(reducerDefinition) {
	return reducerDefinition._reducerDefinitionType === "asyncThunk";
}
function isCaseReducerWithPrepareDefinition(reducerDefinition) {
	return reducerDefinition._reducerDefinitionType === "reducerWithPrepare";
}
function handleThunkCaseReducerDefinition({ type, reducerName }, reducerDefinition, context, cAT) {
	if (!cAT) throw new Error(formatProdErrorMessage(18));
	const { payloadCreator, fulfilled, pending, rejected, settled, options } = reducerDefinition;
	const thunk = cAT(type, payloadCreator, options);
	context.exposeAction(reducerName, thunk);
	if (fulfilled) context.addCase(thunk.fulfilled, fulfilled);
	if (pending) context.addCase(thunk.pending, pending);
	if (rejected) context.addCase(thunk.rejected, rejected);
	if (settled) context.addMatcher(thunk.settled, settled);
	context.exposeCaseReducer(reducerName, {
		fulfilled: fulfilled || noop$1,
		pending: pending || noop$1,
		rejected: rejected || noop$1,
		settled: settled || noop$1
	});
}
function noop$1() {}
var { assign } = Object;
function formatProdErrorMessage(code) {
	return `Minified Redux Toolkit error #${code}; visit https://redux-toolkit.js.org/Errors?code=${code} for the full message or use the non-minified dev environment for full errors. `;
}

// src/redux/plugin-slice.ts
var plugin_slice_exports = /* @__PURE__ */ __exportAll({
	PluginStatus: () => PluginStatus,
	fetchLocationName: () => fetchLocationName,
	reducer: () => reducer$2,
	selFavorites: () => selFavorites,
	selHeight: () => selHeight,
	selIsZoomedIn: () => selIsZoomedIn,
	selLocation: () => selLocation,
	selLocationLabel: () => selLocationLabel,
	selLocationName: () => selLocationName,
	selMatchingFavorite: () => selMatchingFavorite,
	selModelName: () => selModelName,
	selStatus: () => selStatus,
	selTimeMs: () => selTimeMs$1,
	selWidth: () => selWidth,
	setFavorites: () => setFavorites,
	setHeight: () => setHeight,
	setIsZoomedIn: () => setIsZoomedIn,
	setLocation: () => setLocation,
	setLocationName: () => setLocationName,
	setModelName: () => setModelName,
	setStatus: () => setStatus,
	setTimeMs: () => setTimeMs,
	setWidth: () => setWidth,
	slice: () => slice$2
});
var windyStore$2 = W.store;
var PluginStatus = /* @__PURE__ */ function(PluginStatus) {
	PluginStatus["Idle"] = "idle";
	PluginStatus["Booting"] = "booting";
	PluginStatus["Ready"] = "ready";
	return PluginStatus;
}({});
var initialState$2 = {
	favorites: [],
	isZoomedIn: true,
	width: 100,
	height: 100,
	location: {
		lat: 0,
		lon: 0
	},
	locationName: null,
	modelName: "ecmwf",
	timeMs: windyStore$2.get("timestamp"),
	status: "idle"
};
/**
* Asynchronously fetches a reverse-geocoded place name from Windy for non-favorite locations.
* Uses a 200ms debounce delay cancellable via AbortSignal to avoid flooding requests during map dragging.
*/
var fetchLocationName = createAsyncThunk("plugin/fetchLocationName", async (location, { signal }) => {
	await new Promise((resolve, reject) => {
		const timer = setTimeout(resolve, 200);
		signal.addEventListener("abort", () => {
			clearTimeout(timer);
			reject(new DOMException("Aborted", "AbortError"));
		});
	});
	const lat = Number(location.lat);
	const lon = Number(location.lon);
	if (isNaN(lat) || isNaN(lon)) return null;
	const result = await W.reverseName.get({
		lat,
		lon
	}, 10);
	if (signal.aborted) return null;
	return result?.nameValid ? result.name.trim() : W.geolocation.getFallbackName(lat, lon);
}, { condition: (location, { getState }) => {
	const state = getState();
	return !selMatchingFavorite(state) && (location.lat !== 0 || location.lon !== 0);
} });
var slice$2 = createSlice({
	name: "plugin",
	initialState: initialState$2,
	reducers: {
		setIsZoomedIn: (state, action) => {
			state.isZoomedIn = action.payload;
		},
		setFavorites: (state, action) => {
			state.favorites = action.payload.toSorted((favA, favB) => getFavLabel(favA) > getFavLabel(favB) ? 1 : -1);
		},
		setModelName: (state, action) => {
			state.modelName = getSupportedModelName(action.payload);
		},
		setTimeMs: (state, action) => {
			state.timeMs = Math.round(action.payload);
		},
		setWidth: (state, action) => {
			state.width = action.payload;
		},
		setHeight: (state, action) => {
			state.height = action.payload;
		},
		setLocation: (state, action) => {
			if (state.location.lat !== action.payload.lat || state.location.lon !== action.payload.lon) {
				state.location = action.payload;
				state.locationName = null;
			}
		},
		setLocationName: (state, action) => {
			state.locationName = action.payload;
		},
		setStatus: (state, action) => {
			state.status = action.payload;
		}
	},
	extraReducers: (builder) => {
		builder.addCase(fetchLocationName.pending, (state) => {
			state.locationName = null;
		});
		builder.addCase(fetchLocationName.fulfilled, (state, action) => {
			state.locationName = action.payload;
		});
		builder.addCase(fetchLocationName.rejected, (state, action) => {
			if (!action.meta.condition && !action.meta.aborted) state.locationName = null;
		});
	}
});
var selWidth = (state) => state[slice$2.name].width;
var selHeight = (state) => state[slice$2.name].height;
var selModelName = (state) => state[slice$2.name].modelName;
var selTimeMs$1 = (state) => state[slice$2.name].timeMs;
var selIsZoomedIn = (state) => state[slice$2.name].isZoomedIn;
var selLocation = (state) => state[slice$2.name].location;
var selLocationName = (state) => state[slice$2.name].locationName;
var selFavorites = (state) => state[slice$2.name].favorites;
var selStatus = (state) => state[slice$2.name].status;
/**
* Returns the user favorite matching the current location (if any).
*/
var selMatchingFavorite = createSelector([selFavorites, selLocation], (favorites, location) => {
	const locationStr = latLon2Str(location);
	return favorites.find((fav) => latLon2Str(fav) === locationStr);
});
/**
* Computes the location label: matching favorite title > reverse-geocoded place name > GPS coordinates fallback.
*/
var selLocationLabel = createSelector([
	selMatchingFavorite,
	selLocationName,
	selLocation
], (matchingFav, locationName, location) => {
	if (matchingFav) return getFavLabel(matchingFav);
	if (locationName) return locationName;
	return W.geolocation.getFallbackName(location.lat, location.lon);
});
var { setIsZoomedIn, setFavorites, setModelName, setTimeMs, setWidth, setHeight, setLocation, setLocationName, setStatus } = slice$2.actions;
var { reducer: reducer$2 } = slice$2;

// src/redux/forecast-slice.ts
var windyUtils$1 = W.utils;
var windyFetch = W.fetch;
var windySubscription = W.subscription;
var windyProducts = W.products;
var STALE_WINDY_DATA_CACHE_MIN = 10;
var FetchStatus = /* @__PURE__ */ function(FetchStatus) {
	FetchStatus["Idle"] = "idle";
	FetchStatus["Loading"] = "loading";
	FetchStatus["Loaded"] = "loaded";
	FetchStatus["Error"] = "error";
	FetchStatus["ErrorOutOfBounds"] = "errorOutOfBounds";
	return FetchStatus;
}({});
var _tempLevelProps = ["temp", "dewpoint"];
var _windLevelProps = ["wind", "windDir"];
var _ghLevelProps = ["gh"];
[
	..._tempLevelProps,
	..._windLevelProps,
	..._ghLevelProps
];
var initialState$1 = { data: {} };
var slice$1 = createSlice({
	name: "forecast",
	initialState: initialState$1,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(fetchForecast.pending, (state, action) => {
			const { modelName, location } = action.meta.arg;
			const key = windyDataKey(modelName, location);
			state.data[key] = {
				forecastKey: key,
				modelName,
				location,
				fetchStatus: "loading",
				loadedMs: Date.now()
			};
		});
		builder.addCase(fetchForecast.fulfilled, (state, action) => {
			const { modelName, location } = action.meta.arg;
			const key = windyDataKey(modelName, location);
			state.data[key] = {
				...state.data[key],
				...action.payload
			};
		});
		builder.addCase(fetchForecast.rejected, (state, action) => {
			const { modelName, location } = action.meta.arg;
			const key = windyDataKey(modelName, location);
			state.data[key] = {
				forecastKey: key,
				modelName,
				location,
				fetchStatus: action.error.name === "OutOfBoundsError" ? "errorOutOfBounds" : "error",
				loadedMs: Date.now()
			};
		});
	}
});
var OutOfBoundsError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "OutOfBoundsError";
	}
};
var fetchForecast = createAsyncThunk("forecast/fetch", async (modelAndLocation) => {
	const { modelName, location } = modelAndLocation;
	const forecastKey = windyDataKey(modelName, location);
	try {
		const forecast = await windyFetch.getPointForecastData(modelName, {
			...location,
			days: 15,
			step: 1
		}, {
			header: true,
			celestial: true,
			sounding: true
		});
		const updateMs = new Date(forecast.data.header.update).getTime();
		const product = windyProducts[modelName];
		const updateIntervalMin = product ? (windySubscription.hasAny() ? product.intervalPremium ?? product.interval : product.interval) ?? 360 : 360;
		return {
			forecastKey,
			modelName,
			location,
			loadedMs: Date.now(),
			updateMs,
			nextUpdateMs: updateMs + updateIntervalMin * 60 * 1e3,
			fetchStatus: "loaded",
			forecast: forecast.data
		};
	} catch (err) {
		const error = err;
		if (error?.status === 400 && error.responseText) try {
			if (JSON.parse(error.responseText)?.message === "Out of model bounds") throw new OutOfBoundsError("Out of model bounds");
		} catch (e) {
			if (e instanceof OutOfBoundsError) throw e;
		}
		throw new Error("Failed to fetch forecast data", { cause: err });
	}
}, { condition: (modelAndLocation, api) => {
	const { modelName, location } = modelAndLocation;
	if (location.lat === 0 && location.lon === 0) return false;
	const state = api.getState();
	if (selStatus(state) !== PluginStatus.Ready) return false;
	const key = windyDataKey(modelName, location);
	const forecast = state[slice$1.name].data[key];
	if (forecast) {
		if (forecast.fetchStatus === "loading" || forecast.fetchStatus === "errorOutOfBounds") return false;
		if (forecast.fetchStatus === "loaded" && isWindyDataCached(state[slice$1.name], key)) return false;
	}
	return true;
} });
function windyDataKey(modelName, location) {
	return `${modelName}-${latLon2Str(location)}`;
}
/**
* Checks if the data for a specific key is cached and up-to-date.
*
* Note that data are still cached when they are out of bounds.
*
* @param state - The state object containing forecast data.
* @param key - The key to identify the forecast data.
* */
function isWindyDataCached(state, key) {
	const forecast = state.data[key];
	if (forecast == null) return false;
	if (forecast.fetchStatus === "errorOutOfBounds") return true;
	if (forecast.fetchStatus === "loaded") {
		const nowMs = Date.now();
		const dataAgeMin = (nowMs - forecast.loadedMs) / 6e4;
		return nowMs < forecast.nextUpdateMs || dataAgeMin < 10;
	}
	return false;
}
/**
* Extracts atmospheric values across pressure levels for a given parameter and time index from sounding data.
*
* Automatically computes dew point from relative humidity and temperature when direct dew point series are unavailable,
* and approximates geopotential height (gh) from the barometric formula if omitted by the model.
*
* @param sounding - Sounding data payload.
* @param paramName - Parameter to extract ('temp', 'dewpoint', 'gh', 'wind', or 'windDir').
* @param levels - Pressure levels in descending order (in hPa).
* @param tsIndex - Timestamp index in the time series.
* @returns Array of parameter values corresponding to each level.
*/
function extractSoundingParamByLevel(sounding, paramName, levels, tsIndex) {
	return levels.map((level) => {
		const levelKey = `${level}h`;
		if (paramName === "dewpoint") {
			const dew = sounding[`dewpoint-${levelKey}`]?.[tsIndex] ?? sounding[`dewPoint-${levelKey}`]?.[tsIndex];
			if (dew != null) return dew;
			const temp = sounding[`temp-${levelKey}`]?.[tsIndex];
			const rh = sounding[`rh-${levelKey}`]?.[tsIndex];
			if (temp != null && rh != null) return windyUtils$1.computeDewPointKelvin(rh, temp);
		}
		let value;
		switch (paramName) {
			case "temp":
				value = sounding[`temp-${levelKey}`]?.[tsIndex];
				break;
			case "gh":
				value = sounding[`gh-${levelKey}`]?.[tsIndex];
				break;
			case "wind":
				value = sounding[`wind-${levelKey}`]?.[tsIndex];
				break;
			case "windDir":
				value = sounding[`windDir-${levelKey}`]?.[tsIndex];
				break;
			case "cloud": value = sounding[`cloud-${levelKey}`]?.[tsIndex];
		}
		if (value == null) {
			if (paramName === "gh") return Math.round(getElevation(level));
			throw new Error(`Unexpected null value for ${paramName}-${levelKey}`);
		}
		return value;
	});
}
/**
* Returns the upper-air sounding timestamps.
*
* In most models, all sounding and surface series have identical lengths matching `sounding.ts`.
* However, some models (e.g. Meteoblue AI / `mblue`) provide surface data for an extended horizon
* (e.g. 15 days) while upper-air sounding data is only computed for a shorter horizon (e.g. 7 days).
* Windy maintains uniform array lengths across all upper-air levels (subterranean entries are padded
* with nulls rather than truncated), so checking the first available temperature level is sufficient.
*/
function getSoundingTimesMs(sounding) {
	if (!sounding?.ts || sounding.ts.length === 0) return [];
	for (const key of Object.keys(sounding)) if (key.startsWith("temp-") && key.endsWith("h")) {
		const arr = sounding[key];
		if (Array.isArray(arr) && arr.length > 0) return sounding.ts.slice(0, Math.min(sounding.ts.length, arr.length));
	}
	return [];
}
/**
* Extracts available pressure levels in descending order for a parameter prefix (e.g. 'temp', 'wind', 'gh', 'cloud').
* Only levels with complete, non-null data across all valid sounding timestamps are kept.
*/
function extractLevels(sounding, prefix, numTimestamps) {
	return Object.keys(sounding).filter((key) => key.startsWith(`${prefix}-`) && key.endsWith("h")).filter((key) => {
		const values = sounding[key];
		return Array.isArray(values) && values.length >= numTimestamps && values.slice(0, numTimestamps).every((v) => v != null);
	}).map((key) => parseInt(key.slice(prefix.length + 1, -1), 10)).sort((a, b) => b - a);
}
/**
* Computes aggregated period values across all forecast sounding timestamps.
*
* Extracts vertical atmospheric profiles across pressure levels, cloud profiles,
* and surface parameters for each time step, and determines period extrema
* (min/max temperature and max sea level pressure).
*
* @param windyData - Loaded Windy forecast data containing sounding and surface weather information.
* @param tempLevels - Pressure levels (in hPa) for temperature, dew point, and relative humidity.
* @param windLevels - Pressure levels (in hPa) for wind speed and direction.
* @param ghLevels - Pressure levels (in hPa) for geopotential height.
* @param cloudLevels - Pressure levels (in hPa) for cloud cover properties.
* @returns Aggregated period values including time series by level and period-wide extrema.
* @throws {Error} If the forecast does not contain sounding timestamps.
*/
function computePeriodValues(windyData, soundingTimeMs, tempLevels, dewpointLevels, windLevels, ghLevels, cloudLevels) {
	if (!windyData.forecast.sounding?.ts) throw new Error("Invalid forecast data: No sounding timestamps found.");
	const soundingData = windyData.forecast.sounding;
	const dataTs = windyData.forecast.data.ts;
	let maxTemp = Number.MIN_VALUE;
	let minTemp = Number.MAX_VALUE;
	let maxSeaLevelPressure = Number.MIN_VALUE;
	const values = {
		dewpointByTime: [],
		ghByTime: [],
		tempByTime: [],
		windByTime: [],
		windDirByTime: [],
		cloudByTime: [],
		rainMmByTime: [],
		seaLevelPressureByTime: []
	};
	for (let tsIndex = 0; tsIndex < soundingTimeMs.length; tsIndex++) {
		const timeMs = soundingTimeMs[tsIndex];
		const tempByLevel = extractSoundingParamByLevel(soundingData, "temp", tempLevels, tsIndex);
		maxTemp = Math.max(maxTemp, ...tempByLevel);
		minTemp = Math.min(minTemp, ...tempByLevel);
		const seaLevelPressure = sampleAt(dataTs, windyData.forecast.data.pressure, timeMs) / 100;
		maxSeaLevelPressure = Math.max(maxSeaLevelPressure, seaLevelPressure);
		values.tempByTime.push(tempByLevel);
		values.dewpointByTime.push(extractSoundingParamByLevel(soundingData, "dewpoint", dewpointLevels, tsIndex));
		values.ghByTime.push(extractSoundingParamByLevel(soundingData, "gh", ghLevels, tsIndex));
		values.windByTime.push(extractSoundingParamByLevel(soundingData, "wind", windLevels, tsIndex));
		values.windDirByTime.push(extractSoundingParamByLevel(soundingData, "windDir", windLevels, tsIndex));
		values.cloudByTime.push(extractSoundingParamByLevel(soundingData, "cloud", cloudLevels, tsIndex));
		values.rainMmByTime.push(sampleAt(dataTs, windyData.forecast.data.precipAmount, timeMs));
		values.seaLevelPressureByTime.push(Math.round(seaLevelPressure));
	}
	return {
		timesMs: soundingTimeMs,
		tempLevels,
		dewpointLevels,
		windLevels,
		ghLevels,
		cloudLevels,
		maxTemp,
		minTemp,
		maxSeaLevelPressure,
		...values
	};
}
var selTimeMs = (state, modelName, location, timeMs) => timeMs;
/**
* Note: returned data could be loading, loaded, errored.
*
* @returns windy data or undefined.
*/
var selMaybeWindyData = (state, modelName, location) => state[slice$1.name].data[windyDataKey(modelName, location)];
var selMaybeLoadedWindyData = (state, modelName, location) => {
	const key = windyDataKey(modelName, location);
	const forecast = state[slice$1.name].data[key];
	return forecast?.fetchStatus === "loaded" ? forecast : void 0;
};
/**
* Throws when accessing data that are not loaded yet.
*
* @param state
*/
var selLoadedWindyDataOrThrow = (state, modelName, location) => {
	const windyData = selMaybeLoadedWindyData(state, modelName, location);
	if (windyData === void 0 || windyData.fetchStatus !== "loaded") throw new Error("Data not loaded");
	return windyData;
};
/**
* Note: The data can be available but in error state.
*/
var selIsWindyDataAvailable = (state, modelName, location) => {
	return selMaybeLoadedWindyData(state, modelName, location) !== void 0;
};
var selFetchStatus = (state, modelName, location) => {
	const windyData = selMaybeWindyData(state, modelName, location);
	return windyData === void 0 ? "error" : windyData.fetchStatus;
};
var selModelUpdateTimeMs = (state, modelName, location) => {
	return selLoadedWindyDataOrThrow(state, modelName, location).updateMs;
};
var selModelNextUpdateTimeMs = (state, modelName, location) => {
	return selLoadedWindyDataOrThrow(state, modelName, location).nextUpdateMs;
};
var selTzOffsetH = (state, modelName, location) => {
	return selLoadedWindyDataOrThrow(state, modelName, location).forecast.celestial.TZoffset;
};
var selSunriseMs = (state, modelName, location) => {
	return selLoadedWindyDataOrThrow(state, modelName, location).forecast.celestial.sunriseTs;
};
var selSunsetMs = (state, modelName, location) => {
	return selLoadedWindyDataOrThrow(state, modelName, location).forecast.celestial.sunsetTs;
};
/**
* Upper-air sounding timestamps in milliseconds.
*/
var selSoundingTimesMs = createSelector(selLoadedWindyDataOrThrow, (windyData) => getSoundingTimesMs(windyData.forecast.sounding));
/**
* Available temperature and moisture pressure levels in the model in descending order in hPa (e.g. [1000, 950, 925, ...]).
*
* Note:
* - `windyData.forecast.header.availableLevels` might contain levels not present on the sounding.
* - In some high-resolution models (e.g. ICON-D2), near-surface pressure levels (like 975h or 1000h)
*   can contain `null` entries when the level is subterranean (below ground due to terrain elevation
*   or diurnal pressure drops). We only include levels that have complete, non-null data across all
*   sounding timestamps to avoid runtime errors during sounding calculations.
*/
var selTempDescendingLevels = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, (windyData, soundingTimesMs) => {
	const sounding = windyData.forecast.sounding;
	if (!sounding?.ts) return [];
	return extractLevels(sounding, "temp", soundingTimesMs.length);
});
/**
* Available dew point pressure levels in the model in descending order in hPa.
* Includes levels with direct dew point data or both temperature and relative humidity.
*/
var selDewpointDescendingLevels = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, selTempDescendingLevels, (windyData, soundingTimesMs, tempLevels) => {
	const sounding = windyData.forecast.sounding;
	if (!sounding?.ts) return [];
	const levels = /* @__PURE__ */ new Set([...extractLevels(sounding, "dewpoint", soundingTimesMs.length), ...extractLevels(sounding, "dewPoint", soundingTimesMs.length)]);
	const rhLevels = new Set(extractLevels(sounding, "rh", soundingTimesMs.length));
	for (const level of tempLevels) if (rhLevels.has(level)) levels.add(level);
	return Array.from(levels).sort((a, b) => b - a);
});
/**
* Available wind pressure levels in the model in descending order in hPa.
* Requires both wind speed and wind direction to be complete across all valid sounding timestamps.
*/
var selWindDescendingLevels = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, (windyData, soundingTimesMs) => {
	const sounding = windyData.forecast.sounding;
	if (!sounding?.ts) return [];
	const windSpeedLevels = extractLevels(sounding, "wind", soundingTimesMs.length);
	const windDirLevels = new Set(extractLevels(sounding, "windDir", soundingTimesMs.length));
	return windSpeedLevels.filter((level) => windDirLevels.has(level));
});
/**
* Available geopotential height pressure levels in the model in descending order in hPa.
* Note: some models (e.g. Meteoblue AI / `mblue`) provide extra 50-hPa levels for `gh` while omitting others (e.g. 925h).
* Falls back to `tempLevels` if gh levels are not explicitly present.
*/
var selGhDescendingLevels = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, selTempDescendingLevels, (windyData, soundingTimesMs, tempLevels) => {
	const sounding = windyData.forecast.sounding;
	if (!sounding?.ts) return [];
	const levels = extractLevels(sounding, "gh", soundingTimesMs.length);
	return levels.length > 0 ? levels : tempLevels;
});
/**
* Available cloud cover pressure levels in the model in descending order in hPa.
*/
var selCloudDescendingLevels = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, (windyData, soundingTimesMs) => {
	const sounding = windyData.forecast.sounding;
	if (!sounding?.ts) return [];
	return extractLevels(sounding, "cloud", soundingTimesMs.length);
});
var selMinModelPressure = createSelector(selTempDescendingLevels, (tempLevels) => tempLevels.at(-1) ?? 150);
var selPeriodValues = createSelector(selLoadedWindyDataOrThrow, selSoundingTimesMs, selTempDescendingLevels, selDewpointDescendingLevels, selWindDescendingLevels, selGhDescendingLevels, selCloudDescendingLevels, (windyData, soundingTimesMs, tempLevels, dewpointLevels, windLevels, ghLevels, cloudLevels) => computePeriodValues(windyData, soundingTimesMs, tempLevels, dewpointLevels, windLevels, ghLevels, cloudLevels));
var selMaxPeriodTemp = createSelector(selPeriodValues, (periodValues) => periodValues.maxTemp);
var selMinPeriodTemp = createSelector(selPeriodValues, (periodValues) => periodValues.minTemp);
var selMaxSeaLevelPressure = createSelector(selPeriodValues, (periodValues) => periodValues.maxSeaLevelPressure);
var selIsWindyDataAvailableAt = (state, modelName, location, timeMs) => {
	const windyData = selMaybeLoadedWindyData(state, modelName, location);
	if (!windyData || windyData.fetchStatus !== "loaded" || !windyData.forecast.sounding?.ts) return false;
	const soundingTimesMs = selSoundingTimesMs(state, modelName, location);
	if (soundingTimesMs.length === 0) return false;
	const maxTimeMs = Math.min(...[soundingTimesMs.at(-1), windyData.forecast.data.ts.at(-1)].filter((v) => v !== void 0));
	return timeMs >= soundingTimesMs[0] && timeMs <= maxTimeMs;
};
var selValuesAt = createSelector(selLoadedWindyDataOrThrow, selPeriodValues, selTimeMs, (windyData, periodValues, timeMs) => {
	const { timesMs } = periodValues;
	timeMs = Math.max(timeMs, timesMs[0], windyData.forecast.data.ts[0]);
	timeMs = Math.min(timeMs, timesMs.at(-1) ?? timeMs, windyData.forecast.data.ts.at(-1) ?? timeMs);
	return {
		temp: sampleAt(timesMs, periodValues.tempByTime, timeMs),
		dewpoint: sampleAt(timesMs, periodValues.dewpointByTime, timeMs),
		gh: sampleAt(timesMs, periodValues.ghByTime, timeMs),
		wind: sampleAt(timesMs, periodValues.windByTime, timeMs),
		windDir: sampleAt(timesMs, periodValues.windDirByTime, timeMs, lerpAngleDegree),
		cloud: sampleAt(timesMs, periodValues.cloudByTime, timeMs),
		rainMm: sampleAt(timesMs, periodValues.rainMmByTime, timeMs),
		seaLevelPressure: sampleAt(timesMs, periodValues.seaLevelPressureByTime, timeMs)
	};
});
var selElevation = (state, modelName, location) => {
	const { header } = selLoadedWindyDataOrThrow(state, modelName, location).forecast;
	return header.elevation ?? header.modelElevation ?? 0;
};
var selPressureToGhScale = createSelector(selGhDescendingLevels, selValuesAt, (ghLevels, values) => getPressureToGhScale(ghLevels, values.gh, values.seaLevelPressure));
var selDisplayParcel = createSelector(selSunriseMs, selSunsetMs, selTimeMs, selDewpointDescendingLevels, (sunriseMs, sunsetMs, timeMs, dewpointLevels) => {
	if (dewpointLevels.length === 0) return false;
	const startMs = sunriseMs + 72e5;
	const durationMs = sunsetMs - 36e5 - startMs;
	return timeMs > startMs && (timeMs - startMs) % 864e5 < durationMs;
});
var selParcel = createSelector(selValuesAt, selPeriodValues, selPressureToGhScale, selElevation, (timeValues, periodValues, pressureToGhScale, elevation) => {
	const pressureToDewpointScale = scaleLinear(periodValues.dewpointLevels, timeValues.dewpoint);
	const tempGhs = periodValues.tempLevels.map((p) => pressureToGhScale(p));
	return parcelTrajectory(periodValues.tempLevels, tempGhs, timeValues.temp, 3, elevation, pressureToDewpointScale(pressureToGhScale.invert(elevation)), 40);
});
var { reducer: reducer$1 } = slice$1;

// src/util/settings.ts
var PLUGIN_NAMESPACE = "fxc-sounding:";
var Settings = {
	location: 1,
	model: 2
};
function loadSetting(key) {
	const value = localStorage.getItem(`${PLUGIN_NAMESPACE}${key}`);
	return value === null ? void 0 : value;
}
function saveSetting(key, value) {
	localStorage.setItem(`${PLUGIN_NAMESPACE}${key}`, value);
}

// src/redux/meta.ts
var { map: windyMap$1, markers } = W.map;
var windyRootScope$1 = W.rootScope;
var inFlightLocationPromise;
/**
* Dispatches fetchLocationName to retrieve reverse-geocoded name, aborting any prior pending request.
*/
var updateLocationName = (location) => (dispatch) => {
	inFlightLocationPromise?.abort();
	inFlightLocationPromise = dispatch(fetchLocationName(location));
};
var updateTime = (step) => (dispatch, getState) => {
	const stepDays = step.size === "day";
	const windyStore = W.store;
	let timeMs = windyStore.get("timestamp");
	const stepHour = 36e5 * (step.direction === "forward" ? 1 : -1);
	if (stepDays) {
		const state = getState();
		const modelName = selModelName(state);
		const location = selLocation(state);
		if (selIsWindyDataAvailable(state, modelName, location)) {
			const date = new Date(timeMs);
			date.setUTCMinutes(0);
			timeMs = date.getTime();
			const utcOffset = selTzOffsetH(state, modelName, location);
			const deltaHours = (13 - (date.getUTCHours() + utcOffset) % 24) * (step.direction === "forward" ? 1 : -1);
			timeMs += stepHour * (deltaHours > 0 ? deltaHours : 24 + deltaHours);
		} else timeMs += stepHour * 24;
	} else timeMs += stepHour;
	windyStore.set("timestamp", timeMs);
};
/**
* Thunk to set the location.
*
* - Update the location
* - Move the marker
* - Fetch the forecast
*/
var changeLocation = (location) => (dispatch, getState) => {
	let modelName = selModelName(getState());
	const availableModels = getAvailableModels(location);
	if (availableModels.length > 0 && !availableModels.includes(modelName)) {
		modelName = availableModels.includes("ecmwf") ? DEFAULT_MODEL : availableModels[0];
		dispatch(setModelName(modelName));
		saveSetting(Settings.model, modelName);
	}
	const tileProduct = modelName === "mblue" ? DEFAULT_MODEL : modelName;
	if (W.store.get("product") !== tileProduct) W.store.set("product", tileProduct);
	dispatch(fetchForecast({
		modelName,
		location
	}));
	dispatch(setLocation(location));
	saveSetting(Settings.location, JSON.stringify(location));
	maybeCreateAndMoveMarker(location);
	updateUrl(getState());
};
var changeModel = (modelName) => (dispatch, getState) => {
	const currentModel = selModelName(getState());
	const supportedModel = getSupportedModelName(modelName);
	if (currentModel === supportedModel) return;
	saveSetting(Settings.model, supportedModel);
	const tileProduct = supportedModel === "mblue" ? DEFAULT_MODEL : supportedModel;
	if (W.store.get("product") !== tileProduct) W.store.set("product", tileProduct);
	const location = selLocation(getState());
	dispatch(fetchForecast({
		modelName: supportedModel,
		location
	}));
	dispatch(setModelName(supportedModel));
	updateUrl(getState());
};
function updateUrl(state) {
	const location = selLocation(state);
	const modelName = selModelName(state);
	W.location.setUrl(pluginConfig.name, {
		modelName,
		...location
	});
}
var marker;
function maybeCreateAndMoveMarker(location) {
	if (location.lat === 0 && location.lon === 0) return;
	const { lon: lng, lat } = location;
	if (marker) {
		marker.setLatLng({
			lat,
			lng
		});
		return;
	}
	marker = L.marker({
		lat,
		lng
	}, {
		icon: markers.pulsatingIcon,
		zIndexOffset: -300
	}).addTo(windyMap$1);
}
function maybeRemoveMarker() {
	if (marker) {
		windyMap$1.removeLayer(marker);
		marker = void 0;
	}
}
/**
* Centers the map view at a specified location, adjusting for mobile/tablet view if necessary.
* @param location - The latitude and longitude coordinates to center the map at.
*/
function centerMap(location) {
	if (windyRootScope$1.isMobileOrTablet) {
		const pluginContent = document.querySelector(`#plugin-${pluginConfig.name}`);
		if (!pluginContent) return;
		const pluginHeight = pluginContent.offsetHeight;
		const mapHeight = windyMap$1.getSize().y;
		const bounds = windyMap$1.getBounds();
		const deltaLat = bounds.getSouth() - bounds.getNorth();
		const centerLat = location.lat + deltaLat / mapHeight * pluginHeight / 2;
		windyMap$1.panTo({
			lng: location.lon,
			lat: centerLat
		});
	} else windyMap$1.panTo({
		lng: location.lon,
		lat: location.lat
	});
}
var subscriptions = [];
function addSubscription(fn) {
	subscriptions.push(fn);
}
function cancelAllSubscriptions() {
	if (inFlightLocationPromise) {
		inFlightLocationPromise.abort();
		inFlightLocationPromise = void 0;
	}
	for (const fn of subscriptions) fn();
	subscriptions.length = 0;
}

// src/redux/units-slice.ts
var windyStore$1 = W.store;
var windyMetrics = W.metrics;
var initialState = {
	tempUnit: windyStore$1.get("metric_temp"),
	altitudeUnit: windyStore$1.get("metric_altitude") ?? "m",
	windSpeedUnit: windyStore$1.get("metric_wind"),
	pressureUnit: windyStore$1.get("metric_pressure"),
	rainUnit: windyStore$1.get("metric_rain") ?? "mm"
};
var slice = createSlice({
	name: "units",
	initialState,
	reducers: {
		setTempUnit: (state, action) => {
			state.tempUnit = action.payload;
		},
		setAltitudeUnit: (state, action) => {
			state.altitudeUnit = action.payload;
		},
		setWindSpeedUnit: (state, action) => {
			state.windSpeedUnit = action.payload;
		},
		setPressureUnit: (state, action) => {
			state.pressureUnit = action.payload;
		},
		setRainUnit: (state, action) => {
			state.rainUnit = action.payload;
		}
	}
});
var selTempUnit = (state) => state[slice.name].tempUnit;
var selAltitudeUnit = (state) => state[slice.name].altitudeUnit;
var selWindSpeedUnit = (state) => state[slice.name].windSpeedUnit;
var selPressureUnit = (state) => state[slice.name].pressureUnit;
var selRainUnit = (state) => state[slice.name].rainUnit;
var { setTempUnit, setAltitudeUnit, setWindSpeedUnit, setPressureUnit, setRainUnit } = slice.actions;
var selTempFormatter = createSelector(selTempUnit, (unit) => (temp) => Math.round(windyMetrics.temp.conv[unit].conversion(temp)));
var selAltitudeFormatter = createSelector(selAltitudeUnit, (unit) => (altitude) => Math.round(windyMetrics.altitude.conv[unit].conversion(Math.round(altitude / 100) * 100)));
var selPressureFormatter = createSelector(selPressureUnit, (unit) => (pressure) => Math.round(windyMetrics.pressure.conv[unit].conversion(pressure)));
var selWindSpeedFormatter = createSelector(selWindSpeedUnit, (unit) => (windSpeed) => Math.round(windyMetrics.wind.conv[unit].conversion(windSpeed)));
var selLayerAltitudeFormatter = createSelector(selAltitudeUnit, (unit) => (level) => formatLayerAltitude(level, unit));
var selRainFormatter = createSelector(selRainUnit, (unit) => (rainMm) => formatRainAmount(rainMm, unit));
var { reducer } = slice;
var selectors = slice.getSelectors((state) => state.units);

// src/containers/containers.tsx
init_compat_module();
init_hooks_module();
var FIFTEEN_MINUTES_MS = 9e5;
function Plugin$1() {
	const { width, startHeight, modelName, location } = useSelector((state) => {
		return {
			width: selWidth(state),
			startHeight: selHeight(state),
			modelName: selModelName(state),
			location: selLocation(state)
		};
	}, shallowEqual);
	if (startHeight === 0) return;
	const [mobileHeight, setMobileHeight] = d();
	const height = mobileHeight ?? startHeight;
	const dragRef = A$1({
		isDragging: false,
		yOnStartDrag: 0,
		heightOnStartDrag: 0
	});
	const dispatch = useDispatch();
	h(() => {
		if (location.lat === 0 && location.lon === 0) return;
		dispatch(fetchForecast({
			modelName,
			location
		}));
		const interval = setInterval(() => {
			dispatch(fetchForecast({
				modelName,
				location
			}));
		}, FIFTEEN_MINUTES_MS);
		const onVisibilityChange = () => {
			if (document.visibilityState === "visible") dispatch(fetchForecast({
				modelName,
				location
			}));
		};
		document.addEventListener("visibilitychange", onVisibilityChange);
		return () => {
			clearInterval(interval);
			document.removeEventListener("visibilitychange", onVisibilityChange);
		};
	}, [
		dispatch,
		modelName,
		location
	]);
	const selectFavorite = q$1((location) => {
		dispatch(changeLocation(location));
		centerMap(location);
	}, []);
	const startResize = q$1((e) => {
		dragRef.current = {
			isDragging: true,
			yOnStartDrag: e.screenY,
			heightOnStartDrag: height
		};
		e.preventDefault();
		e.stopImmediatePropagation();
	}, [height]);
	const resize = q$1((e) => {
		if (dragRef.current.isDragging) {
			const height = Math.min(Math.max(dragRef.current.heightOnStartDrag + dragRef.current.yOnStartDrag - e.screenY, startHeight / 3), startHeight * 1.2);
			setMobileHeight(Math.round(height));
		}
		e.preventDefault();
		e.stopImmediatePropagation();
	}, [startHeight]);
	const endResize = q$1((e) => {
		dragRef.current.isDragging = false;
		e.preventDefault();
		e.stopImmediatePropagation();
	}, []);
	const ignoreWheelEventUntilMsRef = A$1(0);
	const handleWheelEvent = q$1((e) => {
		const timeMs = Date.now();
		if (timeMs > ignoreWheelEventUntilMsRef.current) {
			const size = e.shiftKey || e.ctrlKey ? "day" : "hour";
			const step = {
				direction: Math.sign(e.deltaY) > 0 ? "forward" : "backward",
				size
			};
			dispatch(updateTime(step));
			ignoreWheelEventUntilMsRef.current = timeMs + (size === "day" ? 600 : 50);
		} else if (ignoreWheelEventUntilMsRef.current < timeMs + 50) ignoreWheelEventUntilMsRef.current += 10;
		e.stopImmediatePropagation();
		e.preventDefault();
	}, [dispatch]);
	return /* @__PURE__ */ u(S, { children: [/* @__PURE__ */ u("div", {
		id: "wsp-title",
		className: "plugin__title plugin__title--chevron-back desktop-only",
		onClick: openMenu,
		onKeyDown: openMenu,
		role: "button",
		tabIndex: 0,
		children: [
			/* @__PURE__ */ u("img", {
				id: "wsp-icon",
				src: jumoplane_default,
				width: "30",
				height: "30",
				alt: "flyXC"
			}),
			false,
			pluginConfig.title,
			/* @__PURE__ */ u("span", {
				id: "wsp-version",
				className: "size-s",
				children: ["v", pluginConfig.version]
			})
		]
	}), /* @__PURE__ */ u("div", {
		id: "wsp-sounding",
		children: [
			/* @__PURE__ */ u("section", {
				onWheel: handleWheelEvent,
				children: [/* @__PURE__ */ u(SoundingDiagram, {
					width,
					height,
					startResize,
					resize,
					endResize
				}), /* @__PURE__ */ u(Details, {})]
			}),
			/* @__PURE__ */ u("section", { children: /* @__PURE__ */ u(ConnectedFavorites, { onSelected: selectFavorite }) }),
			/* @__PURE__ */ u("div", {
				id: "wsp-sponsor",
				className: "bg-red desktop-only",
				children: [/* @__PURE__ */ u("p", { children: "Please consider sponsoring the development of this plugin" }), /* @__PURE__ */ u("a", {
					href: "https://www.buymeacoffee.com/vic.b",
					target: "_blank",
					children: /* @__PURE__ */ u("img", {
						src: "https://cdn.buymeacoffee.com/buttons/default-orange.png",
						alt: "Buy Me A Coffee",
						height: "30",
						width: "150"
					})
				})]
			})
		]
	})] });
}
function SoundingDiagram({ width, height, startResize, resize, endResize }) {
	const { status, fetchStatus, isWindyDataAvailableAtCurrentTime } = useSelector((state) => {
		const modelName = selModelName(state);
		const location = selLocation(state);
		const timeMs = selTimeMs$1(state);
		const fetchStatus = selFetchStatus(state, modelName, location);
		const isWindyDataAvailableAtCurrentTime = selIsWindyDataAvailableAt(state, modelName, location, timeMs);
		return {
			status: selStatus(state),
			fetchStatus,
			isWindyDataAvailableAtCurrentTime
		};
	}, shallowEqual);
	const isLoading = status !== PluginStatus.Ready || fetchStatus === FetchStatus.Idle || fetchStatus === FetchStatus.Loading;
	let errorMessage;
	switch (true) {
		case fetchStatus === FetchStatus.ErrorOutOfBounds:
			errorMessage = /* @__PURE__ */ u("p", { children: "The selected location is out of model bounds." });
			break;
		case fetchStatus === FetchStatus.Error:
			errorMessage = /* @__PURE__ */ u("p", { children: "Error :(" });
			break;
		case !isWindyDataAvailableAtCurrentTime: errorMessage = /* @__PURE__ */ u(S, { children: [/* @__PURE__ */ u("p", { children: "Weather data not available." }), /* @__PURE__ */ u("p", { children: [
			"Windy ",
			/* @__PURE__ */ u("a", {
				href: "/subscription",
				children: "premium users"
			}),
			" have access to extended forecasts."
		] })] });
	}
	if (errorMessage && !isLoading) return /* @__PURE__ */ u(Message, {
		width,
		height,
		message: errorMessage
	});
	return /* @__PURE__ */ u("svg", {
		height,
		width,
		children: [/* @__PURE__ */ u("defs", { children: [/* @__PURE__ */ u(CumulusPattern, {}), /* @__PURE__ */ u("filter", {
			id: "outline",
			colorInterpolationFilters: "sRGB",
			children: [
				/* @__PURE__ */ u("feMorphology", {
					in: "SourceAlpha",
					result: "morph",
					operator: "dilate",
					radius: "2"
				}),
				/* @__PURE__ */ u("feColorMatrix", {
					in: "morph",
					result: "whitened",
					type: "matrix",
					values: "-1 0 0 0 1, 0 -1 0 0 1, 0 0 -1 0 1, 0 0 0 1 0"
				}),
				/* @__PURE__ */ u("feMerge", { children: [/* @__PURE__ */ u("feMergeNode", { in: "whitened" }), /* @__PURE__ */ u("feMergeNode", { in: "SourceGraphic" })] })
			]
		})] }), isLoading ? /* @__PURE__ */ u(LoadingIndicator, {
			width,
			height
		}) : /* @__PURE__ */ u(S, { children: [/* @__PURE__ */ u(Graph, {
			width,
			height,
			skewTWidthPercent: 80
		}), W.rootScope.isMobileOrTablet && /* @__PURE__ */ u("g", {
			id: "wsp-resize",
			onPointerDown: (e) => startResize(e),
			onPointerUp: (e) => endResize(e),
			onPointerLeave: (e) => endResize(e),
			onPointerMove: (e) => resize(e),
			children: [
				/* @__PURE__ */ u("rect", {
					width: "50",
					height: "20",
					x: Math.round((width - 50) / 2),
					y: "-5",
					rx: "5",
					ry: "5"
				}),
				/* @__PURE__ */ u("line", {
					x1: "-18",
					x2: "18",
					y1: "5",
					y2: "5",
					transform: `translate(${Math.round(width / 2)} 0)`
				}),
				/* @__PURE__ */ u("line", {
					x1: "-18",
					x2: "18",
					y1: "10",
					y2: "10",
					transform: `translate(${Math.round(width / 2)} 0)`
				})
			]
		})] })]
	});
}
function Graph({ width, height, skewTWidthPercent }) {
	const [yPointer, setYpointer] = d();
	const dispatch = useDispatch();
	const setIsZoomedIn$1 = q$1((expanded) => dispatch(setIsZoomedIn(expanded)), []);
	const { minPressure, maxPressure, isZoomedIn, ghLevels, ghs, seaLevelPressure } = useSelector((state) => {
		const timeMs = selTimeMs$1(state);
		const isZoomedIn = selIsZoomedIn(state);
		const modelName = selModelName(state);
		const location = selLocation(state);
		const elevation = selElevation(state, modelName, location);
		const minModelPressure = selMinModelPressure(state, modelName, location);
		const pressureToGhScale = selPressureToGhScale(state, modelName, location, timeMs);
		const minPressure = isZoomedIn ? Math.round(Math.max(pressureToGhScale.invert(5200 + elevation * 2 / 5), minModelPressure)) : minModelPressure;
		const maxPressure = Math.min(1e3, Math.round(pressureToGhScale.invert(elevation * 4 / 5)));
		const periodValues = selPeriodValues(state, modelName, location);
		const timeValues = selValuesAt(state, modelName, location, timeMs);
		return {
			isZoomedIn,
			minPressure,
			maxPressure,
			ghLevels: periodValues.ghLevels,
			ghs: timeValues.gh,
			seaLevelPressure: timeValues.seaLevelPressure
		};
	}, shallowEqual);
	const skewTWidth = Math.round(width * skewTWidthPercent / 100);
	const windWidth = width - skewTWidth - 5;
	const cursorContextRef = A$1({
		ghLevels,
		ghs,
		seaLevelPressure,
		minPressure,
		maxPressure,
		height
	});
	cursorContextRef.current = {
		ghLevels,
		ghs,
		seaLevelPressure,
		minPressure,
		maxPressure,
		height
	};
	const moveCursor = q$1((y) => {
		if (y === void 0) {
			if (!W.rootScope.isMobileOrTablet) setYpointer(void 0);
		} else {
			setYpointer(y);
			const overlay = W.store.get("overlay");
			const supportsLevels = W.overlays[overlay].hasMoreLevels;
			const availLevels = W.store.get("availLevels");
			if (supportsLevels && availLevels.length > 1) {
				const { ghLevels, ghs, seaLevelPressure, minPressure, maxPressure, height } = cursorContextRef.current;
				const pressureToGhScale = getPressureToGhScale(ghLevels, ghs, seaLevelPressure);
				const yMeters = scaleLinear([pressureToGhScale(minPressure), pressureToGhScale(maxPressure)], [0, height]).invert(y);
				const levelsWithElev = availLevels.filter((level) => level.endsWith("h")).map((level) => {
					const levelPressure = parseInt(level.slice(0, -1), 10);
					return {
						level,
						elev: getElevation(levelPressure)
					};
				});
				levelsWithElev.sort((a, b) => a.elev - b.elev);
				let selectedLevel = levelsWithElev[0].level;
				for (const item of levelsWithElev) if (yMeters >= item.elev) selectedLevel = item.level;
				if (selectedLevel && W.store.get("level") !== selectedLevel) W.store.set("level", selectedLevel);
			}
		}
	}, []);
	return /* @__PURE__ */ u("g", {
		onPointerMove: (e) => moveCursor(e.offsetY),
		onPointerDown: (e) => moveCursor(e.offsetY),
		onPointerLeave: () => moveCursor(void 0),
		children: [
			/* @__PURE__ */ u(ConnectedSkewT, {
				width: skewTWidth,
				height,
				yPointer,
				minPressure,
				maxPressure
			}),
			/* @__PURE__ */ u("g", {
				transform: `translate(${width - windWidth}, 0)`,
				children: /* @__PURE__ */ u(ConnectedWind, {
					width: windWidth,
					height,
					yPointer,
					minPressure,
					maxPressure
				})
			}),
			/* @__PURE__ */ u("g", {
				id: "wsp-zoom",
				onClick: () => setIsZoomedIn$1(!isZoomedIn),
				children: [/* @__PURE__ */ u("rect", {
					x: "4",
					y: "4",
					width: "16",
					height: "16"
				}), /* @__PURE__ */ u("path", { d: isZoomedIn ? "M3 4v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1Zm2 1h14v14h-9v-4a1 1 0 0 0-1-1H5Zm6.3 7.7a1 1 0 0 1 0-1.4L14 8.5h-1a1 1 0 0 1 0-2h3.5a1 1 0 0 1 .4 0 1 1 0 0 1 .6 1V11a1 1 0 0 1-2 0v-1l-2.8 2.7a1 1 0 0 1-1.4 0Z" : "M20 21a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1ZM5 5h14v14h-9v-4a1 1 0 0 0-1-1H5Zm6 7.4a1 1 0 0 1 0-.4V8.5a1 1 0 0 1 2 0v1l2.8-2.7a1 1 0 1 1 1.4 1.4L14.4 11h1.1a1 1 0 0 1 0 2H12a1 1 0 0 1-.4 0 1 1 0 0 1-.5-.6Z" })]
			})
		]
	});
}
var ConnectedSkewT = N(function ConnectedSkewT(props) {
	const stateProps = useSelector((state) => {
		const modelName = selModelName(state);
		const location = selLocation(state);
		const timeMs = selTimeMs$1(state);
		const periodValues = selPeriodValues(state, modelName, location);
		const timeValues = selValuesAt(state, modelName, location, timeMs);
		const isZoomedIn = selIsZoomedIn(state);
		const periodMaxTemp = selMaxPeriodTemp(state, modelName, location);
		const maxTemp = periodMaxTemp + 8;
		const minTemp = periodMaxTemp - 60;
		const formatTemp = selTempFormatter(state);
		return {
			tempLevels: periodValues.tempLevels,
			dewpointLevels: periodValues.dewpointLevels,
			ghLevels: periodValues.ghLevels,
			cloudLevels: periodValues.cloudLevels,
			temps: timeValues.temp,
			dewPoints: timeValues.dewpoint,
			ghs: timeValues.gh,
			seaLevelPressure: timeValues.seaLevelPressure,
			minTemp,
			maxTemp,
			surfaceElevation: selElevation(state, modelName, location),
			parcel: selDisplayParcel(state, modelName, location, timeMs) ? selParcel(state, modelName, location, timeMs) : void 0,
			formatAltitude: selAltitudeFormatter(state),
			formatLayerAltitude: selLayerAltitudeFormatter(state),
			formatTemp,
			tempUnit: selTempUnit(state),
			tempAxisStep: selTempUnit(state) === "°C" ? 10 : 20,
			ghUnit: selAltitudeUnit(state),
			ghAxisStep: selAltitudeUnit(state) === "m" ? 1e3 : 3e3,
			showUpperClouds: isZoomedIn,
			clouds: timeValues.cloud,
			rainMm: timeValues.rainMm,
			formatRain: selRainFormatter(state)
		};
	}, shallowEqual);
	return /* @__PURE__ */ u(SkewT, {
		...props,
		...stateProps
	});
});
var ConnectedWind = N(function ConnectedWind(props) {
	const stateProps = useSelector((state) => {
		const modelName = selModelName(state);
		const location = selLocation(state);
		const timeMs = selTimeMs$1(state);
		if (selFetchStatus(state, modelName, location) === FetchStatus.Loading) return { isLoading: true };
		const periodValues = selPeriodValues(state, modelName, location);
		const timeValues = selValuesAt(state, modelName, location, timeMs);
		return {
			seaLevelPressure: timeValues.seaLevelPressure,
			windLevels: periodValues.windLevels,
			ghLevels: periodValues.ghLevels,
			ghs: timeValues.gh,
			speeds: timeValues.wind,
			directions: timeValues.windDir,
			format: selWindSpeedFormatter(state),
			unit: selWindSpeedUnit(state),
			surfaceElevation: selElevation(state, modelName, location),
			isFixedRange: selIsZoomedIn(state)
		};
	}, shallowEqual);
	return /* @__PURE__ */ u(WindProfile, {
		...props,
		...stateProps
	});
});
function ConnectedFavorites({ onSelected }) {
	const dispatch = useDispatch();
	const selectModel = q$1((modelName) => {
		dispatch(changeModel(modelName));
	}, [dispatch]);
	const props = useSelector((state) => {
		const S = plugin_slice_exports;
		return {
			favorites: S.selFavorites(state),
			location: S.selLocation(state),
			locationLabel: S.selLocationLabel(state),
			isMobile: W.rootScope.isMobileOrTablet,
			modelName: S.selModelName(state)
		};
	}, shallowEqual);
	h(() => {
		if (props.isMobile) dispatch(updateLocationName(props.location));
	}, [
		dispatch,
		props.isMobile,
		props.location
	]);
	return /* @__PURE__ */ u(Favorites, {
		...props,
		onSelected,
		onSelectModel: selectModel
	});
}
/**
* Periodically provides the current timestamp to keep relative time strings
* (e.g. "next in X min", "overdue") fresh when the plugin is kept open for long sessions.
*/
function useCurrentTimeMs(intervalMs = FIFTEEN_MINUTES_MS) {
	const [nowMs, setNowMs] = d(() => Date.now());
	h(() => {
		const timer = setInterval(() => {
			setNowMs(Date.now());
		}, intervalMs);
		return () => clearInterval(timer);
	}, [intervalMs]);
	return nowMs;
}
/**
* Display sounding details
*
* - Weather model select
* - Run timestamp and duration before next run (refreshed periodically)
* - Current time
*/
var Details = N(function Details() {
	const nowMs = useCurrentTimeMs();
	const dispatch = useDispatch();
	const { modelName, location, updateMs, nextUpdateMs, timeMs, isWindyDataAvailable } = useSelector((state) => {
		const modelName = selModelName(state);
		const location = selLocation(state);
		const timeMs = selTimeMs$1(state);
		const isWindyDataAvailable = selIsWindyDataAvailable(state, modelName, location);
		return {
			modelName,
			location,
			updateMs: isWindyDataAvailable ? selModelUpdateTimeMs(state, modelName, location) : 0,
			nextUpdateMs: isWindyDataAvailable ? selModelNextUpdateTimeMs(state, modelName, location) : 0,
			timeMs,
			isWindyDataAvailable
		};
	}, shallowEqual);
	const models = T$1(() => getAvailableModels(location), [location.lat, location.lon]);
	const distanceString = isWindyDataAvailable ? intlFormatDistance(nextUpdateMs, nowMs) : "";
	return /* @__PURE__ */ u("div", {
		id: "wsp-model",
		className: "desktop-only",
		children: /* @__PURE__ */ u("dl", { children: [
			/* @__PURE__ */ u("dt", { children: "Sounding time" }),
			/* @__PURE__ */ u("dd", { children: formatTimestamp(timeMs) }),
			" ",
			/* @__PURE__ */ u("dt", { children: "Model" }),
			/* @__PURE__ */ u("dd", { children: /* @__PURE__ */ u("select", {
				value: modelName,
				onChange: (e) => {
					const nextModel = e.target.value;
					dispatch(changeModel(nextModel));
				},
				children: models.map((model) => /* @__PURE__ */ u("option", {
					value: model,
					children: W.products[model]?.modelName ?? model
				}, model))
			}) }),
			/* @__PURE__ */ u("dt", { children: "Run" }),
			/* @__PURE__ */ u("dd", { children: isWindyDataAvailable ? `${formatTimestamp(updateMs)}, next ${nextUpdateMs > nowMs ? distanceString : `overdue (${distanceString})`}` : `...` })
		] })
	});
});
/**
* Display watermark with model run and next run timestamps (refreshed periodically).
*/
var Watermark = N(function Watermark({ x, y }) {
	const nowMs = useCurrentTimeMs();
	const { updateMs, nextUpdateMs } = useSelector((state) => {
		const modelName = selModelName(state);
		const location = selLocation(state);
		return {
			updateMs: selModelUpdateTimeMs(state, modelName, location),
			nextUpdateMs: selModelNextUpdateTimeMs(state, modelName, location)
		};
	}, shallowEqual);
	const distanceString = intlFormatDistance(nextUpdateMs, nowMs);
	return /* @__PURE__ */ u("g", {
		id: "wsp-watermark",
		transform: `translate(${x} ${y})`,
		children: [/* @__PURE__ */ u("text", {
			className: "title",
			children: "flyXC Soundings"
		}), /* @__PURE__ */ u("text", {
			className: "subtitle",
			dy: "7",
			children: [
				"Run ",
				formatTimestamp(updateMs),
				", next",
				" ",
				nextUpdateMs > nowMs ? `${distanceString}` : `overdue (${distanceString})`
			]
		})]
	});
});
function openMenu(e) {
	if (!("key" in e) || e.key == "Enter") W.broadcast.emit("rqstOpen", "menu");
}

// src/redux/store.ts
var devTools = false;
var store = configureStore({
	reducer: combineReducers({
		[slice$2.name]: reducer$2,
		[slice.name]: reducer,
		[slice$1.name]: reducer$1
	}),
	middleware: (getDefaultMiddleware) => getDefaultMiddleware({
		serializableCheck: false,
		immutableCheck: false
	}),
	devTools
});

// src/sounding.tsx
init_preact_module();
var windyStore = W.store;
var windyUtils = W.utils;
var { map: windyMap } = W.map;
var { emitter: windyPicker } = W.picker;
var windyRootScope = W.rootScope;
var { singleclick } = W.singleclick;
var favs = W.userFavs;
var broadcast = W.broadcast;
var appContainer;
var resizeObserver;
var mountPlugin = (container) => {
	const { dispatch } = store;
	appContainer = container;
	injectStyles();
	const tempUnit = windyStore.get("metric_temp");
	if (tempUnit) dispatch(setTempUnit(tempUnit));
	const altUnit = windyStore.get("metric_altitude") ?? "m";
	if (altUnit) dispatch(setAltitudeUnit(altUnit));
	const windUnit = windyStore.get("metric_wind");
	if (windUnit) dispatch(setWindSpeedUnit(windUnit));
	const pressureUnit = windyStore.get("metric_pressure");
	if (pressureUnit) dispatch(setPressureUnit(pressureUnit));
	const rainUnit = windyStore.get("metric_rain") ?? "mm";
	if (rainUnit) dispatch(setRainUnit(rainUnit));
	const timestamp = windyStore.get("timestamp");
	if (timestamp) dispatch(setTimeMs(timestamp));
	R$1(/* @__PURE__ */ u(Provider_default, {
		store,
		children: /* @__PURE__ */ u(Plugin$1, {})
	}), container);
	if (windyRootScope.isMobileOrTablet) {
		const controller = new AbortController();
		windyUtils.loadScript("https://unpkg.com/swipe-listener@1.3.0/dist/swipe-listener.min.js").then(() => {
			SwipeListener(appContainer, {
				minHorizontal: appContainer.offsetWidth / 6,
				mouse: false
			});
			appContainer.addEventListener("swipe", (e) => {
				const { right, left } = e.detail.directions;
				const direction = left ? "backward" : right ? "forward" : void 0;
				if (direction !== void 0) store.dispatch(updateTime({
					direction,
					size: "day"
				}));
			}, { signal: controller.signal });
			addSubscription(() => controller.abort());
		}).catch((e) => console.error(e));
	} else {
		const container = typeof document !== "undefined" ? document.querySelector(`#plugin-${pluginConfig.name}`) : null;
		if (container) {
			resizeObserver = new ResizeObserver(() => {
				setSizeFrom(appContainer);
			});
			resizeObserver.observe(container);
			addSubscription(() => resizeObserver?.unobserve(container));
		}
	}
	const timeChangedEventId = windyStore.on("timestamp", () => {
		dispatch(setTimeMs(windyStore.get("timestamp")));
	});
	addSubscription(() => windyStore.off(timeChangedEventId));
	const productChangedEventId = windyStore.on("product", () => {
		const product = windyStore.get("product");
		const currentModel = selModelName(store.getState());
		const supportedProduct = getSupportedModelName(product);
		if (currentModel === supportedProduct || currentModel === "mblue" && supportedProduct === "ecmwf") return;
		dispatch(changeModel(product));
	});
	addSubscription(() => windyStore.off(productChangedEventId));
	const singleClickIdEventId = singleclick.on(pluginConfig.name, (location) => {
		dispatch(changeLocation(location));
	});
	addSubscription(() => singleclick.off(singleClickIdEventId));
	const pickerOpenedEventId = windyPicker.on("pickerOpened", (location) => {
		dispatch(changeLocation(location));
	});
	addSubscription(() => windyPicker.off(pickerOpenedEventId));
	const pickerMovedEventId = windyPicker.on("pickerMoved", (location) => {
		dispatch(changeLocation(location));
	});
	addSubscription(() => windyPicker.off(pickerMovedEventId));
	const favChangedEventId = broadcast.on("favChanged", async () => {
		dispatch(setFavorites(await favs.getAll()));
	});
	addSubscription(() => broadcast.off(favChangedEventId));
	const tempUnitEventId = windyStore.on("metric_temp", (unit) => {
		dispatch(setTempUnit(unit));
	});
	addSubscription(() => windyStore.off(tempUnitEventId));
	const altUnitEventId = windyStore.on("metric_altitude", (unit) => {
		dispatch(setAltitudeUnit(unit));
	});
	addSubscription(() => windyStore.off(altUnitEventId));
	const windUnitEventId = windyStore.on("metric_wind", (unit) => {
		dispatch(setWindSpeedUnit(unit));
	});
	addSubscription(() => windyStore.off(windUnitEventId));
	const pressureUnitEventId = windyStore.on("metric_pressure", (unit) => {
		dispatch(setPressureUnit(unit));
	});
	addSubscription(() => windyStore.off(pressureUnitEventId));
	const rainUnitEventId = windyStore.on("metric_rain", (unit) => {
		dispatch(setRainUnit(unit));
	});
	addSubscription(() => windyStore.off(rainUnitEventId));
};
var openPlugin = ({ lat, lon, modelName }) => {
	const { dispatch } = store;
	const location = {
		lat,
		lon
	};
	windyMap.setZoom(10, { animate: false });
	centerMap(location);
	const tileProduct = modelName === "mblue" ? DEFAULT_MODEL : modelName;
	if (windyStore.get("product") !== tileProduct) windyStore.set("product", tileProduct);
	dispatch(setTimeMs(windyStore.get("timestamp")));
	dispatch(setModelName(modelName));
	saveSetting(Settings.model, modelName);
	dispatch(changeLocation(location));
	setSizeFrom(appContainer);
	if (selStatus(store.getState()) === PluginStatus.Idle) dispatch(setStatus(PluginStatus.Ready));
	favs.getAll().then((favorites) => dispatch(setFavorites(favorites)));
};
var destroyPlugin = () => {
	cancelAllSubscriptions();
	maybeRemoveMarker();
	if (appContainer) R$1(null, appContainer);
};
function setSizeFrom(container) {
	const padding = W.rootScope.isMobileOrTablet ? 0 : 50;
	const width = container.clientWidth - padding;
	const height = Math.round(Math.min(width, window.innerHeight * .7));
	store.dispatch(setWidth(width));
	store.dispatch(setHeight(height));
}

// src/plugin.ts
var Plugin = class {
	contentEl;
	/**
	* Called once when Windy mounts the plugin pane into the DOM.
	* @param options.target The parent DOM element provided by Windy.
	*/
	constructor(options) {
		this.contentEl = document.createElement("section");
		this.contentEl.className = "plugin__content";
		options.target.appendChild(this.contentEl);
		mountPlugin(this.contentEl);
	}
	/**
	* Called whenever the plugin is opened (via URL router or context menu).
	* Note: This method can be called multiple times during the plugin's lifecycle.
	*
	* @see https://docs.windy-plugins.com/getting-started/#opening-plugin-with-parameters
	*/
	onopen(parameters = {}) {
		if (isValidNumber(parameters?.modelName) && isValidNumber(parameters?.lat)) [parameters.lat, parameters.lon, parameters.modelName] = [
			parameters.modelName,
			parameters.lat,
			W.store.get("product")
		];
		let lat = parameters?.lat;
		let lon = parameters?.lon;
		if (!isValidNumber(lat) || !isValidNumber(lon)) try {
			const location = JSON.parse(loadSetting(Settings.location) ?? "{}");
			lat ??= location.lat;
			lon ??= location.lon;
		} catch {}
		const mapCenter = W.map.map.getCenter();
		openPlugin({
			lat: Number(lat ?? mapCenter.lat),
			lon: Number(lon ?? mapCenter.lng),
			modelName: parameters?.modelName ?? loadSetting(Settings.model) ?? W.store.get("product")
		});
	}
	/**
	* Called once when the plugin is closed or unloaded by Windy.
	*/
	$destroy() {
		destroyPlugin();
		this.contentEl.remove();
	}
};

export { pluginConfig as __pluginConfig, Plugin as default };
//# sourceMappingURL=plugin.js.map