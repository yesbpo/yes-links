import me, { createContext as Ot, useRef as tt, useEffect as ue, useContext as Lt, forwardRef as zt, createElement as Je, useState as A, useMemo as Mt, useCallback as rt } from "react";
import { Sidebar as Qt, Input as Fe, Modal as er, Button as pt, Toolbar as tr, KPICard as Me, Badge as rr, ActionMenu as sr, Card as ht, Skeleton as ar, EmptyState as nr, Widget as gt, Toast as or } from "@yesbpo/ui";
import "react-dom";
function ir(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Pe = { exports: {} }, Ee = {};
var yt;
function lr() {
  if (yt) return Ee;
  yt = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
  function t(n, a, i) {
    var c = null;
    if (i !== void 0 && (c = "" + i), a.key !== void 0 && (c = "" + a.key), "key" in a) {
      i = {};
      for (var h in a)
        h !== "key" && (i[h] = a[h]);
    } else i = a;
    return a = i.ref, {
      $$typeof: e,
      type: n,
      key: c,
      ref: a !== void 0 ? a : null,
      props: i
    };
  }
  return Ee.Fragment = r, Ee.jsx = t, Ee.jsxs = t, Ee;
}
var Se = {};
var mt;
function cr() {
  return mt || (mt = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(o) {
      if (o == null) return null;
      if (typeof o == "function")
        return o.$$typeof === v ? null : o.displayName || o.name || null;
      if (typeof o == "string") return o;
      switch (o) {
        case H:
          return "Fragment";
        case X:
          return "Portal";
        case K:
          return "Profiler";
        case L:
          return "StrictMode";
        case pe:
          return "Suspense";
        case oe:
          return "SuspenseList";
      }
      if (typeof o == "object")
        switch (typeof o.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), o.$$typeof) {
          case fe:
            return (o.displayName || "Context") + ".Provider";
          case U:
            return (o._context.displayName || "Context") + ".Consumer";
          case te:
            var b = o.render;
            return o = o.displayName, o || (o = b.displayName || b.name || "", o = o !== "" ? "ForwardRef(" + o + ")" : "ForwardRef"), o;
          case re:
            return b = o.displayName || null, b !== null ? b : e(o.type) || "Memo";
          case ee:
            b = o._payload, o = o._init;
            try {
              return e(o(b));
            } catch {
            }
        }
      return null;
    }
    function r(o) {
      return "" + o;
    }
    function t(o) {
      try {
        r(o);
        var b = !1;
      } catch {
        b = !0;
      }
      if (b) {
        b = console;
        var w = b.error, M = typeof Symbol == "function" && Symbol.toStringTag && o[Symbol.toStringTag] || o.constructor.name || "Object";
        return w.call(
          b,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          M
        ), r(o);
      }
    }
    function n() {
    }
    function a() {
      if (F === 0) {
        x = console.log, E = console.info, z = console.warn, V = console.error, he = console.group, ke = console.groupCollapsed, B = console.groupEnd;
        var o = {
          configurable: !0,
          enumerable: !0,
          value: n,
          writable: !0
        };
        Object.defineProperties(console, {
          info: o,
          log: o,
          warn: o,
          error: o,
          group: o,
          groupCollapsed: o,
          groupEnd: o
        });
      }
      F++;
    }
    function i() {
      if (F--, F === 0) {
        var o = { configurable: !0, enumerable: !0, writable: !0 };
        Object.defineProperties(console, {
          log: P({}, o, { value: x }),
          info: P({}, o, { value: E }),
          warn: P({}, o, { value: z }),
          error: P({}, o, { value: V }),
          group: P({}, o, { value: he }),
          groupCollapsed: P({}, o, { value: ke }),
          groupEnd: P({}, o, { value: B })
        });
      }
      0 > F && console.error(
        "disabledDepth fell below zero. This is a bug in React. Please file an issue."
      );
    }
    function c(o) {
      if (J === void 0)
        try {
          throw Error();
        } catch (w) {
          var b = w.stack.trim().match(/\n( *(at )?)/);
          J = b && b[1] || "", ie = -1 < w.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < w.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + J + o + ie;
    }
    function h(o, b) {
      if (!o || xe) return "";
      var w = le.get(o);
      if (w !== void 0) return w;
      xe = !0, w = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
      var M = null;
      M = j.H, j.H = null, a();
      try {
        var q = {
          DetermineComponentFrameRoot: function() {
            try {
              if (b) {
                var de = function() {
                  throw Error();
                };
                if (Object.defineProperty(de.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(de, []);
                  } catch (ae) {
                    var ze = ae;
                  }
                  Reflect.construct(o, [], de);
                } else {
                  try {
                    de.call();
                  } catch (ae) {
                    ze = ae;
                  }
                  o.call(de.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (ae) {
                  ze = ae;
                }
                (de = o()) && typeof de.catch == "function" && de.catch(function() {
                });
              }
            } catch (ae) {
              if (ae && ze && typeof ae.stack == "string")
                return [ae.stack, ze.stack];
            }
            return [null, null];
          }
        };
        q.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var W = Object.getOwnPropertyDescriptor(
          q.DetermineComponentFrameRoot,
          "name"
        );
        W && W.configurable && Object.defineProperty(
          q.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var T = q.DetermineComponentFrameRoot(), se = T[0], be = T[1];
        if (se && be) {
          var G = se.split(`
`), ye = be.split(`
`);
          for (T = W = 0; W < G.length && !G[W].includes(
            "DetermineComponentFrameRoot"
          ); )
            W++;
          for (; T < ye.length && !ye[T].includes(
            "DetermineComponentFrameRoot"
          ); )
            T++;
          if (W === G.length || T === ye.length)
            for (W = G.length - 1, T = ye.length - 1; 1 <= W && 0 <= T && G[W] !== ye[T]; )
              T--;
          for (; 1 <= W && 0 <= T; W--, T--)
            if (G[W] !== ye[T]) {
              if (W !== 1 || T !== 1)
                do
                  if (W--, T--, 0 > T || G[W] !== ye[T]) {
                    var _e = `
` + G[W].replace(
                      " at new ",
                      " at "
                    );
                    return o.displayName && _e.includes("<anonymous>") && (_e = _e.replace("<anonymous>", o.displayName)), typeof o == "function" && le.set(o, _e), _e;
                  }
                while (1 <= W && 0 <= T);
              break;
            }
        }
      } finally {
        xe = !1, j.H = M, i(), Error.prepareStackTrace = w;
      }
      return G = (G = o ? o.displayName || o.name : "") ? c(G) : "", typeof o == "function" && le.set(o, G), G;
    }
    function f(o) {
      if (o == null) return "";
      if (typeof o == "function") {
        var b = o.prototype;
        return h(
          o,
          !(!b || !b.isReactComponent)
        );
      }
      if (typeof o == "string") return c(o);
      switch (o) {
        case pe:
          return c("Suspense");
        case oe:
          return c("SuspenseList");
      }
      if (typeof o == "object")
        switch (o.$$typeof) {
          case te:
            return o = h(o.render, !1), o;
          case re:
            return f(o.type);
          case ee:
            b = o._payload, o = o._init;
            try {
              return f(o(b));
            } catch {
            }
        }
      return "";
    }
    function u() {
      var o = j.A;
      return o === null ? null : o.getOwner();
    }
    function d(o) {
      if (S.call(o, "key")) {
        var b = Object.getOwnPropertyDescriptor(o, "key").get;
        if (b && b.isReactWarning) return !1;
      }
      return o.key !== void 0;
    }
    function p(o, b) {
      function w() {
        je || (je = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          b
        ));
      }
      w.isReactWarning = !0, Object.defineProperty(o, "key", {
        get: w,
        configurable: !0
      });
    }
    function y() {
      var o = e(this.type);
      return ce[o] || (ce[o] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), o = this.props.ref, o !== void 0 ? o : null;
    }
    function m(o, b, w, M, q, W) {
      return w = W.ref, o = {
        $$typeof: N,
        type: o,
        key: b,
        props: W,
        _owner: q
      }, (w !== void 0 ? w : null) !== null ? Object.defineProperty(o, "ref", {
        enumerable: !1,
        get: y
      }) : Object.defineProperty(o, "ref", { enumerable: !1, value: null }), o._store = {}, Object.defineProperty(o._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(o, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.freeze && (Object.freeze(o.props), Object.freeze(o)), o;
    }
    function _(o, b, w, M, q, W) {
      if (typeof o == "string" || typeof o == "function" || o === H || o === K || o === L || o === pe || o === oe || o === l || typeof o == "object" && o !== null && (o.$$typeof === ee || o.$$typeof === re || o.$$typeof === fe || o.$$typeof === U || o.$$typeof === te || o.$$typeof === Y || o.getModuleId !== void 0)) {
        var T = b.children;
        if (T !== void 0)
          if (M)
            if (R(T)) {
              for (M = 0; M < T.length; M++)
                k(T[M], o);
              Object.freeze && Object.freeze(T);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else k(T, o);
      } else
        T = "", (o === void 0 || typeof o == "object" && o !== null && Object.keys(o).length === 0) && (T += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), o === null ? M = "null" : R(o) ? M = "array" : o !== void 0 && o.$$typeof === N ? (M = "<" + (e(o.type) || "Unknown") + " />", T = " Did you accidentally export a JSX literal instead of a component?") : M = typeof o, console.error(
          "React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s",
          M,
          T
        );
      if (S.call(b, "key")) {
        T = e(o);
        var se = Object.keys(b).filter(function(G) {
          return G !== "key";
        });
        M = 0 < se.length ? "{key: someKey, " + se.join(": ..., ") + ": ...}" : "{key: someKey}", ge[T + M] || (se = 0 < se.length ? "{" + se.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          M,
          T,
          se,
          T
        ), ge[T + M] = !0);
      }
      if (T = null, w !== void 0 && (t(w), T = "" + w), d(b) && (t(b.key), T = "" + b.key), "key" in b) {
        w = {};
        for (var be in b)
          be !== "key" && (w[be] = b[be]);
      } else w = b;
      return T && p(
        w,
        typeof o == "function" ? o.displayName || o.name || "Unknown" : o
      ), m(o, T, W, q, u(), w);
    }
    function k(o, b) {
      if (typeof o == "object" && o && o.$$typeof !== Le) {
        if (R(o))
          for (var w = 0; w < o.length; w++) {
            var M = o[w];
            I(M) && O(M, b);
          }
        else if (I(o))
          o._store && (o._store.validated = 1);
        else if (o === null || typeof o != "object" ? w = null : (w = g && o[g] || o["@@iterator"], w = typeof w == "function" ? w : null), typeof w == "function" && w !== o.entries && (w = w.call(o), w !== o))
          for (; !(o = w.next()).done; )
            I(o.value) && O(o.value, b);
      }
    }
    function I(o) {
      return typeof o == "object" && o !== null && o.$$typeof === N;
    }
    function O(o, b) {
      if (o._store && !o._store.validated && o.key == null && (o._store.validated = 1, b = $(b), !ft[b])) {
        ft[b] = !0;
        var w = "";
        o && o._owner != null && o._owner !== u() && (w = null, typeof o._owner.tag == "number" ? w = e(o._owner.type) : typeof o._owner.name == "string" && (w = o._owner.name), w = " It was passed a child from " + w + ".");
        var M = j.getCurrentStack;
        j.getCurrentStack = function() {
          var q = f(o.type);
          return M && (q += M() || ""), q;
        }, console.error(
          'Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.',
          b,
          w
        ), j.getCurrentStack = M;
      }
    }
    function $(o) {
      var b = "", w = u();
      return w && (w = e(w.type)) && (b = `

Check the render method of \`` + w + "`."), b || (o = e(o)) && (b = `

Check the top-level render call using <` + o + ">."), b;
    }
    var C = me, N = /* @__PURE__ */ Symbol.for("react.transitional.element"), X = /* @__PURE__ */ Symbol.for("react.portal"), H = /* @__PURE__ */ Symbol.for("react.fragment"), L = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), U = /* @__PURE__ */ Symbol.for("react.consumer"), fe = /* @__PURE__ */ Symbol.for("react.context"), te = /* @__PURE__ */ Symbol.for("react.forward_ref"), pe = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), re = /* @__PURE__ */ Symbol.for("react.memo"), ee = /* @__PURE__ */ Symbol.for("react.lazy"), l = /* @__PURE__ */ Symbol.for("react.offscreen"), g = Symbol.iterator, v = /* @__PURE__ */ Symbol.for("react.client.reference"), j = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, S = Object.prototype.hasOwnProperty, P = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.client.reference"), R = Array.isArray, F = 0, x, E, z, V, he, ke, B;
    n.__reactDisabledLog = !0;
    var J, ie, xe = !1, le = new (typeof WeakMap == "function" ? WeakMap : Map)(), Le = /* @__PURE__ */ Symbol.for("react.client.reference"), je, ce = {}, ge = {}, ft = {};
    Se.Fragment = H, Se.jsx = function(o, b, w, M, q) {
      return _(o, b, w, !1, M, q);
    }, Se.jsxs = function(o, b, w, M, q) {
      return _(o, b, w, !0, M, q);
    };
  })()), Se;
}
var vt;
function dr() {
  return vt || (vt = 1, process.env.NODE_ENV === "production" ? Pe.exports = lr() : Pe.exports = cr()), Pe.exports;
}
var s = dr();
const ur = (e, r) => {
  if (!e) return;
  const t = r ?? (typeof document < "u" ? document.querySelector(".yes-link-root") ?? document.documentElement : null);
  if (!t) return;
  const n = (a, i) => t.style.setProperty(a, i);
  if (e.colors) {
    const a = e.colors;
    a.primary && n("--yl-primary", a.primary), a.primaryForeground && n("--yl-primary-foreground", a.primaryForeground), a.secondary && n("--yl-secondary", a.secondary), a.secondaryForeground && n("--yl-secondary-foreground", a.secondaryForeground), a.background && (n("--background", a.background), n("--yl-background", a.background)), a.foreground && (n("--foreground", a.foreground), n("--yl-foreground", a.foreground)), a.muted && n("--yl-muted", a.muted), a.mutedForeground && n("--yl-muted-foreground", a.mutedForeground), a.accent && n("--yl-accent", a.accent), a.accentForeground && n("--yl-accent-foreground", a.accentForeground), a.destructive && n("--yl-destructive", a.destructive), a.warning && n("--yl-warning", a.warning), a.info && n("--yl-info", a.info), a.border && n("--yl-border", a.border);
  }
  if (e.radius && n("--yl-radius", e.radius), e.spacing) {
    const a = e.spacing;
    a.unit && n("--yl-spacing-unit", a.unit), a.container && n("--yl-spacing-container", a.container);
  }
  if (e.typography) {
    const a = e.typography;
    a.sans && n("--font-yl-sans", a.sans), a.baseSize && n("--yl-font-size-base", a.baseSize), a.headingWeight && n("--yl-font-weight-bold", a.headingWeight);
  }
}, fr = {
  corporate: {
    colors: {
      primary: "#0f172a",
      // Slate 900
      primaryForeground: "#ffffff",
      secondary: "#f1f5f9",
      secondaryForeground: "#0f172a",
      background: "#ffffff",
      foreground: "#0f172a",
      muted: "#f1f5f9",
      mutedForeground: "#64748b",
      accent: "#f1f5f9",
      accentForeground: "#0f172a",
      destructive: "#ef4444",
      warning: "#f59e0b",
      info: "#3b82f6",
      border: "#e2e8f0"
    },
    radius: "6px",
    spacing: { unit: "4px", container: "32px" },
    typography: {
      sans: '"Inter", sans-serif',
      baseSize: "14px",
      headingWeight: "600"
    }
  },
  dark: {
    colors: {
      primary: "#3b82f6",
      // Blue 500
      primaryForeground: "#ffffff",
      secondary: "#1e293b",
      secondaryForeground: "#f1f5f9",
      background: "#0f172a",
      foreground: "#f1f5f9",
      muted: "#1e293b",
      mutedForeground: "#94a3b8",
      accent: "#334155",
      accentForeground: "#f1f5f9",
      destructive: "#f87171",
      warning: "#fbbf24",
      info: "#60a5fa",
      border: "#334155"
    },
    radius: "8px",
    spacing: { unit: "4px", container: "32px" },
    typography: {
      sans: '"Inter", sans-serif',
      baseSize: "14px",
      headingWeight: "600"
    }
  },
  midnight: {
    colors: {
      primary: "#ffffff",
      primaryForeground: "#000000",
      secondary: "#111111",
      secondaryForeground: "#ffffff",
      background: "#000000",
      foreground: "#ffffff",
      muted: "#111111",
      mutedForeground: "#888888",
      accent: "#222222",
      accentForeground: "#ffffff",
      destructive: "#ff4444",
      warning: "#ffaa00",
      info: "#00aaff",
      border: "#333333"
    },
    radius: "0px",
    // Ultra minimalista / Brutalista
    spacing: { unit: "2px", container: "40px" },
    typography: {
      sans: '"JetBrains Mono", monospace',
      baseSize: "13px",
      headingWeight: "700"
    }
  }
}, Pt = Ot(null), Qs = ({ token: e, theme: r = "corporate", children: t }) => {
  const n = tt(null);
  return ue(() => {
    if (n.current)
      try {
        const a = typeof r == "string" ? fr[r] : r;
        a && ur(a, n.current);
      } catch (a) {
        console.error("Failed to inject theme:", a);
      }
  }, [r]), /* @__PURE__ */ s.jsx(Pt.Provider, { value: { token: e, theme: r }, children: /* @__PURE__ */ s.jsx("div", { ref: n, className: "yes-link-root", children: t }) });
}, ea = () => {
  const e = Lt(Pt);
  if (!e)
    throw new Error("useYesLinks must be used within a YesLinksProvider");
  return e;
};
const It = (...e) => e.filter((r, t, n) => !!r && r.trim() !== "" && n.indexOf(r) === t).join(" ").trim();
const pr = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const hr = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (r, t, n) => n ? n.toUpperCase() : t.toLowerCase()
);
const xt = (e) => {
  const r = hr(e);
  return r.charAt(0).toUpperCase() + r.slice(1);
};
var Ue = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const gr = (e) => {
  for (const r in e)
    if (r.startsWith("aria-") || r === "role" || r === "title")
      return !0;
  return !1;
}, yr = Ot({}), mr = () => Lt(yr), vr = zt(
  ({ color: e, size: r, strokeWidth: t, absoluteStrokeWidth: n, className: a = "", children: i, iconNode: c, ...h }, f) => {
    const {
      size: u = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: p = !1,
      color: y = "currentColor",
      className: m = ""
    } = mr() ?? {}, _ = n ?? p ? Number(t ?? d) * 24 / Number(r ?? u) : t ?? d;
    return Je(
      "svg",
      {
        ref: f,
        ...Ue,
        width: r ?? u ?? Ue.width,
        height: r ?? u ?? Ue.height,
        stroke: e ?? y,
        strokeWidth: _,
        className: It("lucide", m, a),
        ...!i && !gr(h) && { "aria-hidden": "true" },
        ...h
      },
      [
        ...c.map(([k, I]) => Je(k, I)),
        ...Array.isArray(i) ? i : [i]
      ]
    );
  }
);
const D = (e, r) => {
  const t = zt(
    ({ className: n, ...a }, i) => Je(vr, {
      ref: i,
      iconNode: r,
      className: It(
        `lucide-${pr(xt(e))}`,
        `lucide-${e}`,
        n
      ),
      ...a
    })
  );
  return t.displayName = xt(e), t;
};
const xr = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
], st = D("chart-column", xr);
const br = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], bt = D("check", br);
const wr = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], kr = D("circle-alert", wr);
const jr = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
], _r = D("circle-plus", jr);
const Er = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], wt = D("copy", Er);
const Sr = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
], $t = D("download", Sr);
const Cr = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
], Tr = D("external-link", Cr);
const Nr = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
], Rr = D("funnel", Nr);
const Ar = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
], Or = D("layout-grid", Ar);
const Lr = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
], Ye = D("link-2", Lr);
const zr = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], Mr = D("list", zr);
const Pr = [
  ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
  ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
  ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
  ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
  [
    "path",
    {
      d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
      key: "s0h3yz"
    }
  ]
], Ir = D("mouse-pointer-click", Pr);
const $r = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], Fr = D("pencil", $r);
const Vr = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Ft = D("plus", Vr);
const Wr = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Vt = D("refresh-cw", Wr);
const Dr = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
], Yr = D("tag", Dr);
const Br = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
], Ur = D("target", Br);
const qr = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], Gr = D("trash-2", qr);
const Hr = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
], Kr = D("trending-up", Hr);
const Xr = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Jr = D("x", Xr), Zr = [
  {
    key: "links",
    label: "Enlaces Activos",
    icon: Ye
  },
  {
    key: "stats",
    label: "Estadísticas Globales",
    icon: st
  }
], Qr = {
  name: "YES Links",
  role: "Precision SDK"
}, at = ({
  activeTab: e,
  onNavigate: r = () => {
  },
  children: t
}) => {
  const n = e === "stats" ? "stats" : "links";
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: "yes-link-root",
      style: {
        display: "flex",
        minHeight: "100vh",
        background: "var(--yl-bg, var(--yes-color-bg))"
      },
      children: [
        /* @__PURE__ */ s.jsx(
          Qt,
          {
            product: "YES Links",
            navItems: Zr,
            activeKey: n,
            onNavigate: r,
            user: Qr,
            onLogout: () => {
            },
            "data-testid": "yes-links-sidebar"
          }
        ),
        /* @__PURE__ */ s.jsx(
          "main",
          {
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "var(--yes-space-6, 24px)"
            },
            children: t
          }
        )
      ]
    }
  );
};
function es({
  tags: e,
  onTagAdd: r,
  onTagRemove: t,
  placeholder: n = "Añadir etiqueta...",
  disabled: a = !1
}) {
  const [i, c] = A("");
  function h(d) {
    const p = d.trim();
    p && r(p), c("");
  }
  function f(d) {
    d.key === "Enter" && (d.preventDefault(), h(i));
  }
  function u(d) {
    const p = d.target.value;
    p.endsWith(",") ? h(p.slice(0, -1)) : c(p);
  }
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--yes-space-2)"
      },
      children: [
        e.length > 0 && /* @__PURE__ */ s.jsx(
          "ul",
          {
            role: "list",
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: "var(--yes-space-1)",
              listStyle: "none",
              margin: 0,
              padding: 0
            },
            children: e.map((d) => /* @__PURE__ */ s.jsxs(
              "li",
              {
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "2px 8px",
                  borderRadius: "var(--yes-radius-badge)",
                  background: "var(--yes-color-badge-blue)",
                  color: "var(--yes-color-badge-blue-fg)",
                  fontFamily: "var(--yes-font-sans)",
                  fontSize: "var(--yes-text-xs)",
                  fontWeight: 600,
                  lineHeight: 1,
                  whiteSpace: "nowrap"
                },
                children: [
                  /* @__PURE__ */ s.jsx("span", { children: d }),
                  /* @__PURE__ */ s.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `eliminar ${d}`,
                      disabled: a,
                      onClick: () => t(d),
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: a ? "not-allowed" : "pointer",
                        color: "inherit",
                        lineHeight: 1,
                        fontSize: "0.75rem"
                      },
                      children: "×"
                    }
                  )
                ]
              },
              d
            ))
          }
        ),
        /* @__PURE__ */ s.jsx(
          Fe,
          {
            label: "Etiquetas",
            hideLabel: !0,
            placeholder: n,
            value: i,
            onChange: u,
            onKeyDown: f,
            disabled: a
          }
        )
      ]
    }
  );
}
const Wt = ({
  isOpen: e,
  onClose: r,
  onSubmit: t
}) => {
  const [n, a] = A(""), [i, c] = A(""), [h, f] = A(""), [u, d] = A([]), [p, y] = A(!1);
  function m(O) {
    d(($) => $.includes(O) ? $ : [...$, O]);
  }
  function _(O) {
    d(($) => $.filter((C) => C !== O));
  }
  async function k(O) {
    O.preventDefault(), y(!0);
    try {
      await (t ? t({
        target_url: n,
        short_code: i || void 0,
        campaign: h || void 0,
        tags: u
      }) : new Promise(($) => setTimeout($, 500))), r();
    } finally {
      y(!1);
    }
  }
  const I = /* @__PURE__ */ s.jsx(
    pt,
    {
      type: "button",
      tone: "secondary",
      disabled: p,
      onClick: r,
      children: "Cancelar"
    }
  );
  return /* @__PURE__ */ s.jsx(
    er,
    {
      open: e,
      onClose: r,
      title: "Crear Enlace Nuevo",
      size: "md",
      footer: I,
      children: /* @__PURE__ */ s.jsxs(
        "form",
        {
          onSubmit: k,
          style: { display: "flex", flexDirection: "column", gap: "var(--yes-space-4)" },
          children: [
            /* @__PURE__ */ s.jsx(
              Fe,
              {
                label: "URL de Destino",
                name: "target_url",
                type: "url",
                placeholder: "https://ejemplo.com/pagina-destino",
                value: n,
                onChange: (O) => a(O.target.value),
                disabled: p,
                required: !0,
                hint: "Ingresa la URL completa a la que apuntará el enlace corto"
              }
            ),
            /* @__PURE__ */ s.jsx(
              Fe,
              {
                label: "Código Corto",
                name: "short_code",
                placeholder: "mi-enlace (opcional — se genera automáticamente)",
                value: i,
                onChange: (O) => c(O.target.value),
                disabled: p,
                hint: "Opcional — se generará automáticamente si se deja vacío"
              }
            ),
            /* @__PURE__ */ s.jsx(
              Fe,
              {
                label: "Campaña",
                name: "campaign",
                placeholder: "Ej: Q1 2024 Marketing / Lanzamiento Producto",
                value: h,
                onChange: (O) => f(O.target.value),
                disabled: p
              }
            ),
            /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "4px" }, children: [
              /* @__PURE__ */ s.jsx(
                "span",
                {
                  style: {
                    fontSize: "var(--yes-text-xs)",
                    fontWeight: "var(--yes-weight-semibold)",
                    lineHeight: 1.4
                  },
                  children: "Etiquetas"
                }
              ),
              /* @__PURE__ */ s.jsx(
                es,
                {
                  tags: u,
                  onTagAdd: m,
                  onTagRemove: _,
                  placeholder: "Añadir etiqueta...",
                  disabled: p
                }
              )
            ] }),
            /* @__PURE__ */ s.jsx("div", { style: { display: "flex", justifyContent: "flex-end", gap: "var(--yes-space-2)", paddingTop: "var(--yes-space-4)" }, children: /* @__PURE__ */ s.jsx(pt, { type: "submit", tone: "primary", disabled: p, isLoading: p, children: p ? "Creando..." : "Crear Enlace" }) })
          ]
        }
      )
    }
  );
}, Dt = ({
  campaigns: e,
  tags: r,
  onFilterChange: t,
  viewMode: n = "list",
  onViewModeChange: a,
  onCreateClick: i,
  showTagsFilter: c = !0,
  showCampaignFilter: h = !0
}) => {
  const [f, u] = A(""), [d, p] = A(""), [y, m] = A([]), [_, k] = A(!1), [I, O] = A(!1), $ = tt(!0);
  ue(() => {
    if ($.current) {
      $.current = !1;
      return;
    }
    const L = setTimeout(() => {
      t({
        search: f,
        campaign: d,
        tags: y.join(",")
      });
    }, 500);
    return () => clearTimeout(L);
  }, [f, d, y, t]);
  const C = (L) => {
    m(
      (K) => K.includes(L) ? K.filter((U) => U !== L) : [...K, L]
    );
  }, N = () => {
    u(""), p(""), m([]);
  }, X = f || d || y.length > 0, H = /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "var(--yes-space-2)", flexWrap: "wrap" }, children: [
    c && /* @__PURE__ */ s.jsxs("div", { style: { position: "relative" }, children: [
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            k(!_), O(!1);
          },
          "aria-expanded": _,
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--yes-space-1)",
            height: "var(--yes-size-height-sm)",
            padding: "0 var(--yes-space-3)",
            borderRadius: "var(--yes-radius-btn)",
            border: y.length > 0 ? "1px solid var(--yes-color-primary)" : "1px solid var(--yes-color-border)",
            background: "var(--yes-color-surface)",
            fontFamily: "var(--yes-font-sans)",
            fontSize: "var(--yes-text-sm)",
            fontWeight: 600,
            color: y.length > 0 ? "var(--yes-color-primary)" : "var(--yes-color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap"
          },
          children: [
            /* @__PURE__ */ s.jsx(Yr, { size: 14 }),
            /* @__PURE__ */ s.jsx("span", { children: "Tags" }),
            y.length > 0 && /* @__PURE__ */ s.jsx(
              "span",
              {
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 16,
                  height: 16,
                  borderRadius: "var(--yes-radius-badge)",
                  background: "var(--yes-color-primary)",
                  color: "var(--yes-primitive-white)",
                  fontSize: "var(--yes-text-xs)",
                  fontWeight: 700
                },
                children: y.length
              }
            )
          ]
        }
      ),
      _ && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(
          "div",
          {
            style: { position: "fixed", inset: 0, zIndex: 40 },
            onClick: () => k(!1)
          }
        ),
        /* @__PURE__ */ s.jsxs(
          "div",
          {
            style: {
              position: "absolute",
              right: 0,
              top: "calc(100% + 4px)",
              zIndex: 50,
              minWidth: 200,
              background: "var(--yes-color-surface)",
              border: "1px solid var(--yes-color-border)",
              borderRadius: "var(--yes-radius-card)",
              padding: "var(--yes-space-2)",
              boxShadow: "var(--yes-shadow-md)"
            },
            children: [
              /* @__PURE__ */ s.jsx(
                "div",
                {
                  style: {
                    paddingBottom: "var(--yes-space-1)",
                    marginBottom: "var(--yes-space-1)",
                    fontSize: "var(--yes-text-xs)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--yes-color-text-muted)"
                  },
                  children: "Filtrar por Etiquetas"
                }
              ),
              r.map((L) => /* @__PURE__ */ s.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => C(L),
                  style: {
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "var(--yes-space-1-5) var(--yes-space-2)",
                    border: "none",
                    background: "transparent",
                    borderRadius: "var(--yes-radius-btn)",
                    fontFamily: "var(--yes-font-sans)",
                    fontSize: "var(--yes-text-sm)",
                    color: "var(--yes-color-text)",
                    cursor: "pointer",
                    textAlign: "left"
                  },
                  children: [
                    L,
                    y.includes(L) && /* @__PURE__ */ s.jsx("span", { style: { color: "var(--yes-color-primary)", fontSize: "var(--yes-text-xs)" }, children: "✓" })
                  ]
                },
                L
              )),
              y.length > 0 && /* @__PURE__ */ s.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => m([]),
                  style: {
                    display: "block",
                    width: "100%",
                    padding: "var(--yes-space-1-5) var(--yes-space-2)",
                    marginTop: "var(--yes-space-1)",
                    borderTop: "1px solid var(--yes-color-border-faint)",
                    border: "none",
                    background: "transparent",
                    fontFamily: "var(--yes-font-sans)",
                    fontSize: "var(--yes-text-sm)",
                    fontWeight: 600,
                    color: "var(--yes-color-primary)",
                    cursor: "pointer",
                    textAlign: "left"
                  },
                  children: "Limpiar Etiquetas"
                }
              )
            ]
          }
        )
      ] })
    ] }),
    h && /* @__PURE__ */ s.jsxs("div", { style: { position: "relative" }, children: [
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            O(!I), k(!1);
          },
          "aria-expanded": I,
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--yes-space-1)",
            height: "var(--yes-size-height-sm)",
            padding: "0 var(--yes-space-3)",
            borderRadius: "var(--yes-radius-btn)",
            border: d ? "1px solid var(--yes-color-primary)" : "1px solid var(--yes-color-border)",
            background: "var(--yes-color-surface)",
            fontFamily: "var(--yes-font-sans)",
            fontSize: "var(--yes-text-sm)",
            fontWeight: 600,
            color: d ? "var(--yes-color-primary)" : "var(--yes-color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap",
            maxWidth: 180
          },
          children: [
            /* @__PURE__ */ s.jsx(Rr, { size: 14 }),
            /* @__PURE__ */ s.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: d || "Campaña" })
          ]
        }
      ),
      I && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(
          "div",
          {
            style: { position: "fixed", inset: 0, zIndex: 40 },
            onClick: () => O(!1)
          }
        ),
        /* @__PURE__ */ s.jsxs(
          "div",
          {
            style: {
              position: "absolute",
              right: 0,
              top: "calc(100% + 4px)",
              zIndex: 50,
              minWidth: 240,
              background: "var(--yes-color-surface)",
              border: "1px solid var(--yes-color-border)",
              borderRadius: "var(--yes-radius-card)",
              padding: "var(--yes-space-2)",
              boxShadow: "var(--yes-shadow-md)"
            },
            children: [
              /* @__PURE__ */ s.jsx(
                "div",
                {
                  style: {
                    paddingBottom: "var(--yes-space-1)",
                    marginBottom: "var(--yes-space-1)",
                    fontSize: "var(--yes-text-xs)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--yes-color-text-muted)"
                  },
                  children: "Filtrar por Campaña"
                }
              ),
              e.map((L) => /* @__PURE__ */ s.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    p(d === L ? "" : L), O(!1);
                  },
                  style: {
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "var(--yes-space-1-5) var(--yes-space-2)",
                    border: "none",
                    background: "transparent",
                    borderRadius: "var(--yes-radius-btn)",
                    fontFamily: "var(--yes-font-sans)",
                    fontSize: "var(--yes-text-sm)",
                    color: "var(--yes-color-text)",
                    cursor: "pointer",
                    textAlign: "left"
                  },
                  children: [
                    /* @__PURE__ */ s.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: L }),
                    d === L && /* @__PURE__ */ s.jsx("span", { style: { color: "var(--yes-color-primary)", fontSize: "var(--yes-text-xs)", flexShrink: 0 }, children: "✓" })
                  ]
                },
                L
              ))
            ]
          }
        )
      ] })
    ] }),
    X && /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        onClick: N,
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--yes-space-1)",
          height: "var(--yes-size-height-sm)",
          padding: "0 var(--yes-space-2)",
          borderRadius: "var(--yes-radius-btn)",
          border: "none",
          background: "var(--yes-color-danger-subtle)",
          color: "var(--yes-color-danger)",
          fontFamily: "var(--yes-font-sans)",
          fontSize: "var(--yes-text-xs)",
          fontWeight: 700,
          cursor: "pointer",
          textTransform: "uppercase",
          letterSpacing: "0.04em"
        },
        children: [
          /* @__PURE__ */ s.jsx(Jr, { size: 12 }),
          "Limpiar"
        ]
      }
    ),
    a && /* @__PURE__ */ s.jsxs(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          borderRadius: "var(--yes-radius-btn)",
          padding: 2,
          background: "var(--yes-color-surface)",
          border: "1px solid var(--yes-color-border)"
        },
        children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              onClick: () => a("list"),
              "aria-label": "Vista de lista",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "var(--yes-radius-btn)",
                border: "none",
                cursor: "pointer",
                background: n === "list" ? "var(--yes-color-primary)" : "transparent",
                color: n === "list" ? "var(--yes-primitive-white)" : "var(--yes-color-text-muted)",
                transition: "background 150ms, color 150ms"
              },
              children: /* @__PURE__ */ s.jsx(Mr, { size: 14 })
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              onClick: () => a("grid"),
              "aria-label": "Vista de cuadrícula",
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "var(--yes-radius-btn)",
                border: "none",
                cursor: "pointer",
                background: n === "grid" ? "var(--yes-color-primary)" : "transparent",
                color: n === "grid" ? "var(--yes-primitive-white)" : "var(--yes-color-text-muted)",
                transition: "background 150ms, color 150ms"
              },
              children: /* @__PURE__ */ s.jsx(Or, { size: 14 })
            }
          )
        ]
      }
    ),
    i && /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        onClick: i,
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--yes-space-1)",
          height: "var(--yes-size-height-sm)",
          padding: "0 var(--yes-space-3)",
          borderRadius: "var(--yes-radius-btn)",
          border: "none",
          background: "var(--yes-color-primary)",
          color: "var(--yes-primitive-white)",
          fontFamily: "var(--yes-font-sans)",
          fontSize: "var(--yes-text-sm)",
          fontWeight: 600,
          cursor: "pointer",
          whiteSpace: "nowrap"
        },
        children: [
          /* @__PURE__ */ s.jsx("span", { style: { fontSize: "var(--yes-text-base)", lineHeight: 1 }, children: "+" }),
          /* @__PURE__ */ s.jsx("span", { children: "Crear" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ s.jsx("div", { className: "yes-link-root", children: /* @__PURE__ */ s.jsx(
    tr,
    {
      value: f,
      onChange: u,
      searchPlaceholder: "Buscar enlaces, URLs, campañas...",
      actions: H
    }
  ) });
}, nt = {
  links: {
    list: {
      emptyTitle: "No se encontraron enlaces",
      emptySubtitle: "Comienza creando tu primer enlace corto para tu campaña.",
      createFirst: "Crear tu primer enlace",
      errorTitle: "Error al cargar los enlaces",
      errorSubtitle: "Ocurrió un error inesperado al obtener los datos.",
      retry: "Reintentar",
      edit: "Editar",
      delete: "Eliminar"
    }
  },
  analytics: {
    failed: "Error al cargar analíticas"
  }
};
function kt(e) {
  if (e !== void 0)
    return e >= 0 ? `+${e}%` : `${e}%`;
}
const Yt = ({ state: e, data: r, error: t }) => {
  const n = nt.analytics;
  return e === "loading" ? /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4", children: [1, 2, 3, 4].map((a) => /* @__PURE__ */ s.jsx(
    "div",
    {
      "data-testid": "kpi-skeleton",
      className: "h-[112px] animate-pulse",
      style: {
        borderRadius: "var(--yes-radius-xl)",
        background: "var(--yl-surface-primary)",
        border: "1px solid var(--yl-border-subtle)"
      }
    },
    a
  )) }) : e === "error" ? /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: "yes-link-root flex items-center gap-3 p-6",
      style: {
        borderRadius: "var(--yes-radius-xl)",
        background: "var(--yl-error-light)",
        border: "1px solid color-mix(in srgb, var(--yl-error) 18%, white)"
      },
      children: [
        /* @__PURE__ */ s.jsx(kr, { className: "h-5 w-5 text-[var(--yl-error)]" }),
        /* @__PURE__ */ s.jsx("p", { className: "text-sm font-medium text-[var(--yl-error)]", children: t || n.failed })
      ]
    }
  ) : /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4", children: [
    /* @__PURE__ */ s.jsx(
      Me,
      {
        label: "TOTAL CLICKS",
        value: r?.total_clicks.toLocaleString() ?? "0",
        icon: Ir,
        delta: kt(r?.trends?.clicks),
        deltaLabel: "últimos 30 días"
      }
    ),
    /* @__PURE__ */ s.jsx(
      Me,
      {
        label: "TOTAL LINKS",
        value: r?.total_links.toLocaleString() ?? "0",
        icon: Ye
      }
    ),
    /* @__PURE__ */ s.jsx(
      Me,
      {
        label: "ACTIVE LINKS",
        value: r?.active_links.toLocaleString() ?? "0",
        icon: Ur
      }
    ),
    /* @__PURE__ */ s.jsx(
      Me,
      {
        label: "CTR",
        value: `${r?.ctr ?? 0}%`,
        icon: Kr,
        delta: kt(r?.trends?.ctr),
        deltaLabel: "promedio"
      }
    )
  ] });
};
var Ce = { exports: {} }, qe, jt;
function ts() {
  if (jt) return qe;
  jt = 1;
  function e(t) {
    try {
      return JSON.stringify(t);
    } catch {
      return '"[Circular]"';
    }
  }
  qe = r;
  function r(t, n, a) {
    var i = a && a.stringify || e, c = 1;
    if (typeof t == "object" && t !== null) {
      var h = n.length + c;
      if (h === 1) return t;
      var f = new Array(h);
      f[0] = i(t);
      for (var u = 1; u < h; u++)
        f[u] = i(n[u]);
      return f.join(" ");
    }
    if (typeof t != "string")
      return t;
    var d = n.length;
    if (d === 0) return t;
    for (var p = "", y = 1 - c, m = -1, _ = t && t.length || 0, k = 0; k < _; ) {
      if (t.charCodeAt(k) === 37 && k + 1 < _) {
        switch (m = m > -1 ? m : 0, t.charCodeAt(k + 1)) {
          case 100:
          // 'd'
          case 102:
            if (y >= d || n[y] == null) break;
            m < k && (p += t.slice(m, k)), p += Number(n[y]), m = k + 2, k++;
            break;
          case 105:
            if (y >= d || n[y] == null) break;
            m < k && (p += t.slice(m, k)), p += Math.floor(Number(n[y])), m = k + 2, k++;
            break;
          case 79:
          // 'O'
          case 111:
          // 'o'
          case 106:
            if (y >= d || n[y] === void 0) break;
            m < k && (p += t.slice(m, k));
            var I = typeof n[y];
            if (I === "string") {
              p += "'" + n[y] + "'", m = k + 2, k++;
              break;
            }
            if (I === "function") {
              p += n[y].name || "<anonymous>", m = k + 2, k++;
              break;
            }
            p += i(n[y]), m = k + 2, k++;
            break;
          case 115:
            if (y >= d)
              break;
            m < k && (p += t.slice(m, k)), p += String(n[y]), m = k + 2, k++;
            break;
          case 37:
            m < k && (p += t.slice(m, k)), p += "%", m = k + 2, k++, y--;
            break;
        }
        ++y;
      }
      ++k;
    }
    return m === -1 ? t : (m < _ && (p += t.slice(m)), p);
  }
  return qe;
}
var _t;
function rs() {
  if (_t) return Ce.exports;
  _t = 1;
  const e = ts();
  Ce.exports = d;
  const r = re().console || {}, t = {
    mapHttpRequest: L,
    mapHttpResponse: L,
    wrapRequestSerializer: K,
    wrapResponseSerializer: K,
    wrapErrorSerializer: K,
    req: L,
    res: L,
    err: X,
    errWithCause: X
  };
  function n(l, g) {
    return l === "silent" ? 1 / 0 : g.levels.values[l];
  }
  const a = /* @__PURE__ */ Symbol("pino.logFuncs"), i = /* @__PURE__ */ Symbol("pino.hierarchy"), c = {
    error: "log",
    fatal: "error",
    warn: "error",
    info: "log",
    debug: "log",
    trace: "log"
  };
  function h(l, g) {
    const v = {
      logger: g,
      parent: l[i]
    };
    g[i] = v;
  }
  function f(l, g, v) {
    const j = {};
    g.forEach((S) => {
      j[S] = v[S] ? v[S] : r[S] || r[c[S] || "log"] || U;
    }), l[a] = j;
  }
  function u(l, g) {
    return Array.isArray(l) ? l.filter(function(j) {
      return j !== "!stdSerializers.err";
    }) : l === !0 ? Object.keys(g) : !1;
  }
  function d(l) {
    l = l || {}, l.browser = l.browser || {};
    const g = l.browser.transmit;
    if (g && typeof g.send != "function")
      throw Error("pino: transmit option must have a send function");
    const v = l.browser.write || r;
    l.browser.write && (l.browser.asObject = !0);
    const j = l.serializers || {}, S = u(l.browser.serialize, j);
    let P = l.browser.serialize;
    Array.isArray(l.browser.serialize) && l.browser.serialize.indexOf("!stdSerializers.err") > -1 && (P = !1);
    const Y = Object.keys(l.customLevels || {}), R = ["error", "fatal", "warn", "info", "debug", "trace"].concat(Y);
    typeof v == "function" && R.forEach(function(B) {
      v[B] = v;
    }), (l.enabled === !1 || l.browser.disabled) && (l.level = "silent");
    const F = l.level || "info", x = Object.create(v);
    x.log || (x.log = U), f(x, R, v), h({}, x), Object.defineProperty(x, "levelVal", {
      get: z
    }), Object.defineProperty(x, "level", {
      get: V,
      set: he
    });
    const E = {
      transmit: g,
      serialize: S,
      asObject: l.browser.asObject,
      asObjectBindingsOnly: l.browser.asObjectBindingsOnly,
      formatters: l.browser.formatters,
      reportCaller: l.browser.reportCaller,
      levels: R,
      timestamp: H(l),
      messageKey: l.messageKey || "msg",
      onChild: l.onChild || U
    };
    x.levels = p(l), x.level = F, x.isLevelEnabled = function(B) {
      return this.levels.values[B] ? this.levels.values[B] >= this.levels.values[this.level] : !1;
    }, x.setMaxListeners = x.getMaxListeners = x.emit = x.addListener = x.on = x.prependListener = x.once = x.prependOnceListener = x.removeListener = x.removeAllListeners = x.listeners = x.listenerCount = x.eventNames = x.write = x.flush = U, x.serializers = j, x._serialize = S, x._stdErrSerialize = P, x.child = function(...B) {
      return ke.call(this, E, ...B);
    }, g && (x._logEvent = N());
    function z() {
      return n(this.level, this);
    }
    function V() {
      return this._level;
    }
    function he(B) {
      if (B !== "silent" && !this.levels.values[B])
        throw Error("unknown level " + B);
      this._level = B, _(this, E, x, "error"), _(this, E, x, "fatal"), _(this, E, x, "warn"), _(this, E, x, "info"), _(this, E, x, "debug"), _(this, E, x, "trace"), Y.forEach((J) => {
        _(this, E, x, J);
      });
    }
    function ke(B, J, ie) {
      if (!J)
        throw new Error("missing bindings for child Pino");
      ie = ie || {}, S && J.serializers && (ie.serializers = J.serializers);
      const xe = ie.serializers;
      if (S && xe) {
        var le = Object.assign({}, j, xe), Le = l.browser.serialize === !0 ? Object.keys(le) : S;
        delete J.serializers, $([J], Le, le, this._stdErrSerialize);
      }
      function je(ge) {
        this._childLevel = (ge._childLevel | 0) + 1, this.bindings = J, le && (this.serializers = le, this._serialize = Le), g && (this._logEvent = N(
          [].concat(ge._logEvent.bindings, J)
        ));
      }
      je.prototype = this;
      const ce = new je(this);
      return h(this, ce), ce.child = function(...ge) {
        return ke.call(this, B, ...ge);
      }, ce.level = ie.level || this.level, B.onChild(ce), ce;
    }
    return x;
  }
  function p(l) {
    const g = l.customLevels || {}, v = Object.assign({}, d.levels.values, g), j = Object.assign({}, d.levels.labels, y(g));
    return {
      values: v,
      labels: j
    };
  }
  function y(l) {
    const g = {};
    return Object.keys(l).forEach(function(v) {
      g[l[v]] = v;
    }), g;
  }
  d.levels = {
    values: {
      fatal: 60,
      error: 50,
      warn: 40,
      info: 30,
      debug: 20,
      trace: 10
    },
    labels: {
      10: "trace",
      20: "debug",
      30: "info",
      40: "warn",
      50: "error",
      60: "fatal"
    }
  }, d.stdSerializers = t, d.stdTimeFunctions = Object.assign({}, { nullTime: fe, epochTime: te, unixTime: pe, isoTime: oe });
  function m(l) {
    const g = [];
    l.bindings && g.push(l.bindings);
    let v = l[i];
    for (; v.parent; )
      v = v.parent, v.logger.bindings && g.push(v.logger.bindings);
    return g.reverse();
  }
  function _(l, g, v, j) {
    if (Object.defineProperty(l, j, {
      value: n(l.level, v) > n(j, v) ? U : v[a][j],
      writable: !0,
      enumerable: !0,
      configurable: !0
    }), l[j] === U) {
      if (!g.transmit) return;
      const P = g.transmit.level || l.level, Y = n(P, v);
      if (n(j, v) < Y) return;
    }
    l[j] = I(l, g, v, j);
    const S = m(l);
    S.length !== 0 && (l[j] = k(S, l[j]));
  }
  function k(l, g) {
    return function() {
      return g.apply(this, [...l, ...arguments]);
    };
  }
  function I(l, g, v, j) {
    return /* @__PURE__ */ (function(S) {
      return function() {
        const Y = g.timestamp(), R = new Array(arguments.length), F = Object.getPrototypeOf && Object.getPrototypeOf(this) === r ? r : this;
        for (var x = 0; x < R.length; x++) R[x] = arguments[x];
        var E = !1;
        if (g.serialize && ($(R, this._serialize, this.serializers, this._stdErrSerialize), E = !0), g.asObject || g.formatters) {
          const z = O(this, j, R, Y, g);
          if (g.reportCaller && z && z.length > 0 && z[0] && typeof z[0] == "object")
            try {
              const V = ee();
              V && (z[0].caller = V);
            } catch {
            }
          S.call(F, ...z);
        } else {
          if (g.reportCaller)
            try {
              const z = ee();
              z && R.push(z);
            } catch {
            }
          S.apply(F, R);
        }
        if (g.transmit) {
          const z = g.transmit.level || l._level, V = n(z, v), he = n(j, v);
          if (he < V) return;
          C(this, {
            ts: Y,
            methodLevel: j,
            methodValue: he,
            transmitValue: v.levels.values[g.transmit.level || l._level],
            send: g.transmit.send,
            val: n(l._level, v)
          }, R, E);
        }
      };
    })(l[a][j]);
  }
  function O(l, g, v, j, S) {
    const {
      level: P,
      log: Y = (z) => z
    } = S.formatters || {}, R = v.slice();
    let F = R[0];
    const x = {};
    let E = (l._childLevel | 0) + 1;
    if (E < 1 && (E = 1), j && (x.time = j), P) {
      const z = P(g, l.levels.values[g]);
      Object.assign(x, z);
    } else
      x.level = l.levels.values[g];
    if (S.asObjectBindingsOnly) {
      if (F !== null && typeof F == "object")
        for (; E-- && typeof R[0] == "object"; )
          Object.assign(x, R.shift());
      return [Y(x), ...R];
    } else {
      if (F !== null && typeof F == "object") {
        for (; E-- && typeof R[0] == "object"; )
          Object.assign(x, R.shift());
        F = R.length ? e(R.shift(), R) : void 0;
      } else typeof F == "string" && (F = e(R.shift(), R));
      return F !== void 0 && (x[S.messageKey] = F), [Y(x)];
    }
  }
  function $(l, g, v, j) {
    for (const S in l)
      if (j && l[S] instanceof Error)
        l[S] = d.stdSerializers.err(l[S]);
      else if (typeof l[S] == "object" && !Array.isArray(l[S]) && g)
        for (const P in l[S])
          g.indexOf(P) > -1 && P in v && (l[S][P] = v[P](l[S][P]));
  }
  function C(l, g, v, j = !1) {
    const S = g.send, P = g.ts, Y = g.methodLevel, R = g.methodValue, F = g.val, x = l._logEvent.bindings;
    j || $(
      v,
      l._serialize || Object.keys(l.serializers),
      l.serializers,
      l._stdErrSerialize === void 0 ? !0 : l._stdErrSerialize
    ), l._logEvent.ts = P, l._logEvent.messages = v.filter(function(E) {
      return x.indexOf(E) === -1;
    }), l._logEvent.level.label = Y, l._logEvent.level.value = R, S(Y, l._logEvent, F), l._logEvent = N(x);
  }
  function N(l) {
    return {
      ts: 0,
      messages: [],
      bindings: l || [],
      level: { label: "", value: 0 }
    };
  }
  function X(l) {
    const g = {
      type: l.constructor.name,
      msg: l.message,
      stack: l.stack
    };
    for (const v in l)
      g[v] === void 0 && (g[v] = l[v]);
    return g;
  }
  function H(l) {
    return typeof l.timestamp == "function" ? l.timestamp : l.timestamp === !1 ? fe : te;
  }
  function L() {
    return {};
  }
  function K(l) {
    return l;
  }
  function U() {
  }
  function fe() {
    return !1;
  }
  function te() {
    return Date.now();
  }
  function pe() {
    return Math.round(Date.now() / 1e3);
  }
  function oe() {
    return new Date(Date.now()).toISOString();
  }
  function re() {
    function l(g) {
      return typeof g < "u" && g;
    }
    try {
      return typeof globalThis < "u" || Object.defineProperty(Object.prototype, "globalThis", {
        get: function() {
          return delete Object.prototype.globalThis, this.globalThis = this;
        },
        configurable: !0
      }), globalThis;
    } catch {
      return l(self) || l(window) || l(this) || {};
    }
  }
  Ce.exports.default = d, Ce.exports.pino = d;
  function ee() {
    const l = new Error().stack;
    if (!l) return null;
    const g = l.split(`
`);
    for (let v = 1; v < g.length; v++) {
      const j = g[v].trim();
      if (/(^at\s+)?(createWrap|LOG|set\s*\(|asObject|Object\.apply|Function\.apply)/.test(j) || j.indexOf("browser.js") !== -1 || j.indexOf("node:internal") !== -1 || j.indexOf("node_modules") !== -1) continue;
      let S = j.match(/\((.*?):(\d+):(\d+)\)/);
      if (S || (S = j.match(/at\s+(.*?):(\d+):(\d+)/)), S) {
        const P = S[1], Y = S[2], R = S[3];
        return P + ":" + Y + ":" + R;
      }
    }
    return null;
  }
  return Ce.exports;
}
var ss = rs();
const as = /* @__PURE__ */ ir(ss), Et = { BASE_URL: "/", DEV: !1, MODE: "production", PROD: !0, SSR: !1 }, ns = (e) => {
  if (typeof process < "u" && process.env)
    return process.env[e];
}, os = (e) => {
  if (typeof import.meta < "u" && Et)
    return Et[e];
}, Ze = (e, r) => {
  const t = os(e) ?? ns(e);
  return t == null || t === "" ? r : String(t);
}, is = (e) => {
  const r = as({
    level: Ze("LOG_LEVEL", "info"),
    formatters: {
      level: (t) => ({ level: t })
    },
    timestamp: () => `,"timestamp":"${(/* @__PURE__ */ new Date()).toISOString()}"`,
    base: {
      service: Ze("SERVICE_NAME", "yes-links-ui")
    }
  }, e);
  return {
    info: (t, n) => {
      r.info(t, n);
    },
    error: (t, n) => {
      r.error(t, n);
    },
    warn: (t, n) => {
      r.warn(t, n);
    },
    debug: (t, n) => {
      r.debug(t, n);
    }
  };
}, Ve = is(), ls = {
  active: "success",
  inactive: "neutral",
  expired: "error",
  pending: "warning"
}, cs = {
  active: "Activo",
  inactive: "Inactivo",
  expired: "Vencido",
  pending: "Pendiente"
}, St = nt.links.list;
function Ct(e = [], r, t, n) {
  if (e.length === 0) return null;
  const a = 4, i = Math.max(...e, 1), c = Math.min(...e), h = i - c || 1, f = e.map((d, p) => {
    const y = p / Math.max(e.length - 1, 1) * (r - a * 2) + a, m = t - a - (d - c) / h * (t - a * 2);
    return { x: y, y: m };
  }), u = f.map((d) => `${d.x},${d.y}`).join(" ");
  return /* @__PURE__ */ s.jsxs("svg", { width: r, height: t, viewBox: `0 0 ${r} ${t}`, className: "overflow-visible", children: [
    /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: `sparkline-${n}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0.18 }),
      /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0 })
    ] }) }),
    /* @__PURE__ */ s.jsx(
      "path",
      {
        d: `M ${f[0].x},${t} L ${u} L ${f[f.length - 1].x},${t} Z`,
        fill: `url(#sparkline-${n})`
      }
    ),
    /* @__PURE__ */ s.jsx(
      "polyline",
      {
        fill: "none",
        stroke: "var(--yl-chart-primary)",
        strokeWidth: "1.65",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        points: u
      }
    )
  ] });
}
function ds({ link: e, viewMode: r = "list", onEdit: t, onDelete: n }) {
  const [a, i] = A(!1), c = () => {
    navigator.clipboard?.writeText(e.short_code), i(!0), Ve.info({ event: "link_copy_clicked", short_code: e.short_code }, "Short code copied to clipboard"), setTimeout(() => i(!1), 2e3);
  }, h = e.status ? ls[e.status] ?? "neutral" : "neutral", f = e.status ? cs[e.status] ?? e.status : "", u = [
    ...t ? [{ label: St.edit, icon: Fr, onClick: () => t(e) }] : [],
    ...n ? [{ label: St.delete, icon: Gr, onClick: () => n(e.id), danger: !0 }] : []
  ], d = e.status ? /* @__PURE__ */ s.jsx(
    rr,
    {
      variant: h,
      "data-testid": `link-status-badge-${e.id}`,
      children: f
    }
  ) : null, p = u.length > 0 ? /* @__PURE__ */ s.jsx(sr, { items: u, "data-testid": `link-action-menu-${e.id}` }) : null;
  return r === "grid" ? /* @__PURE__ */ s.jsx(
    ht,
    {
      "data-testid": `link-card-${e.id}`,
      style: { height: "100%" },
      header: /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            onClick: c,
            style: { display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--yes-font-mono)", background: "none", border: "none", cursor: "pointer", padding: 0 },
            children: [
              /* @__PURE__ */ s.jsx("span", { style: { fontSize: 16, fontWeight: 600, color: "var(--yes-color-text)", letterSpacing: "-0.01em" }, children: e.short_code }),
              a ? /* @__PURE__ */ s.jsx(bt, { size: 14, style: { color: "var(--yes-color-success)" } }) : /* @__PURE__ */ s.jsx(wt, { size: 12, style: { color: "var(--yes-color-text-subtle)", opacity: 0.7 } })
            ]
          }
        ),
        /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
          d,
          p
        ] })
      ] }),
      footer: /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ s.jsxs("span", { style: { fontSize: 11, color: "var(--yes-color-text-muted)" }, children: [
          e.clicks?.toLocaleString() ?? 0,
          " clicks"
        ] }),
        /* @__PURE__ */ s.jsx("div", { style: { display: "flex", gap: 4 }, children: e.tags?.slice(0, 2).map((y) => /* @__PURE__ */ s.jsx(
          "span",
          {
            style: {
              background: "var(--yes-color-surface-subtle)",
              borderRadius: "var(--yes-radius-sm)",
              padding: "2px 6px",
              fontSize: 11,
              color: "var(--yes-color-text-muted)"
            },
            children: y
          },
          y
        )) })
      ] }),
      children: /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("div", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em", marginBottom: 8 }, children: e.campaign ?? "General" }),
        /* @__PURE__ */ s.jsx("div", { style: { marginBottom: 12, minHeight: 48 }, children: Ct(e.sparkline_data, 220, 48, e.id) }),
        /* @__PURE__ */ s.jsx(
          "div",
          {
            style: {
              fontSize: 12,
              color: "var(--yes-color-text-muted)",
              fontFamily: "var(--yes-font-mono)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            children: e.target_url
          }
        )
      ] })
    }
  ) : /* @__PURE__ */ s.jsx(ht, { "data-testid": `link-card-${e.id}`, children: /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
    /* @__PURE__ */ s.jsx("div", { style: { width: 118, flexShrink: 0 }, children: /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        onClick: c,
        style: { display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--yes-font-mono)", background: "none", border: "none", cursor: "pointer", padding: 0 },
        children: [
          /* @__PURE__ */ s.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--yes-color-text)", letterSpacing: "-0.01em" }, children: e.short_code }),
          a ? /* @__PURE__ */ s.jsx(bt, { size: 13, style: { color: "var(--yes-color-success)" } }) : /* @__PURE__ */ s.jsx(wt, { size: 11, style: { color: "var(--yes-color-text-subtle)", opacity: 0.7 } })
        ]
      }
    ) }),
    /* @__PURE__ */ s.jsxs("div", { style: { minWidth: 0, flex: 1 }, children: [
      /* @__PURE__ */ s.jsxs("div", { style: { marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ s.jsx("span", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em" }, children: e.campaign ?? "General" }),
        e.tags?.slice(0, 3).map((y) => /* @__PURE__ */ s.jsx(
          "span",
          {
            style: {
              background: "var(--yes-color-surface-subtle)",
              borderRadius: "var(--yes-radius-sm)",
              padding: "1px 5px",
              fontSize: 8,
              color: "var(--yes-color-text-muted)"
            },
            children: y
          },
          y
        ))
      ] }),
      /* @__PURE__ */ s.jsx(
        "div",
        {
          style: {
            fontSize: 12,
            color: "var(--yes-color-text-muted)",
            fontFamily: "var(--yes-font-mono)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          },
          children: e.target_url
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("div", { style: { width: 136, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }, children: Ct(e.sparkline_data, 118, 34, e.id) }),
    /* @__PURE__ */ s.jsxs("div", { style: { width: 70, flexShrink: 0, textAlign: "right" }, children: [
      /* @__PURE__ */ s.jsx("div", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em" }, children: "Clicks" }),
      /* @__PURE__ */ s.jsx("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--yes-color-text)", fontFamily: "var(--yes-font-mono)" }, children: e.clicks?.toLocaleString() ?? 0 })
    ] }),
    d,
    /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          onClick: () => window.open(e.target_url, "_blank"),
          style: { padding: "6px", borderRadius: "var(--yes-radius-sm)", background: "none", border: "none", cursor: "pointer", color: "var(--yes-color-text-muted)", display: "flex", alignItems: "center" },
          "aria-label": "Abrir enlace",
          children: /* @__PURE__ */ s.jsx(Tr, { size: 14, strokeWidth: 1.75 })
        }
      ),
      p
    ] })
  ] }) });
}
const Bt = ({
  state: e,
  links: r,
  viewMode: t = "list",
  error: n,
  onRetry: a,
  onCreateFirst: i,
  onEdit: c,
  onDelete: h
}) => {
  const f = nt.links.list;
  return e === "loading" ? /* @__PURE__ */ s.jsx("div", { "data-testid": "link-list-loading", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [1, 2, 3].map((u) => /* @__PURE__ */ s.jsx(ar, { height: 64, borderRadius: "var(--yes-radius-card)" }, u)) }) : e === "error" ? /* @__PURE__ */ s.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: "32px 24px",
        border: "1px solid var(--yes-color-danger-subtle)",
        borderRadius: "var(--yes-radius-card)",
        background: "var(--yes-color-danger-subtle)",
        textAlign: "center"
      },
      children: [
        /* @__PURE__ */ s.jsx("p", { style: { fontSize: 14, color: "var(--yes-color-danger)", fontWeight: 600, margin: 0 }, children: f.errorTitle }),
        /* @__PURE__ */ s.jsx("p", { style: { fontSize: 13, color: "var(--yes-color-text-muted)", margin: 0 }, children: n ?? f.errorSubtitle }),
        a && /* @__PURE__ */ s.jsxs(
          "button",
          {
            type: "button",
            onClick: a,
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: "var(--yes-radius-btn)",
              background: "var(--yes-color-danger)",
              color: "var(--yes-color-surface)",
              border: "none",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer"
            },
            children: [
              /* @__PURE__ */ s.jsx(Vt, { size: 14, strokeWidth: 1.75 }),
              f.retry
            ]
          }
        )
      ]
    }
  ) : e === "empty" || e === "success" && r.length === 0 ? /* @__PURE__ */ s.jsx(
    nr,
    {
      icon: _r,
      title: f.emptyTitle,
      description: f.emptySubtitle,
      action: i ? { label: f.createFirst, onClick: i } : void 0
    }
  ) : /* @__PURE__ */ s.jsx(
    "div",
    {
      style: t === "grid" ? { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 } : { display: "flex", flexDirection: "column", gap: 12 },
      children: r.map((u) => /* @__PURE__ */ s.jsx(
        ds,
        {
          link: u,
          viewMode: t,
          onEdit: c,
          onDelete: h
        },
        u.id
      ))
    }
  );
};
function Tt(e) {
  if (e.length < 2) return "";
  let r = `M ${e[0].x},${e[0].y}`;
  for (let t = 0; t < e.length - 1; t += 1) {
    const n = e[t], a = e[t + 1], i = (n.x + a.x) / 2;
    r += ` C ${i},${n.y} ${i},${a.y} ${a.x},${a.y}`;
  }
  return r;
}
const Ut = ({ state: e, data: r }) => {
  const a = { top: 18, right: 18, bottom: 34, left: 42 };
  if (e === "loading")
    return /* @__PURE__ */ s.jsx(gt, { title: "Tendencias de Rendimiento", children: /* @__PURE__ */ s.jsxs(
      "div",
      {
        "data-testid": "trends-loading",
        className: "yes-link-root",
        children: [
          /* @__PURE__ */ s.jsx("div", { className: "mb-2 h-8 w-48 animate-pulse rounded bg-[var(--yl-surface-tertiary)]" }),
          /* @__PURE__ */ s.jsx("div", { className: "mb-8 h-4 w-64 animate-pulse rounded bg-[var(--yl-surface-tertiary)]" }),
          /* @__PURE__ */ s.jsx("div", { className: "h-[240px] w-full animate-pulse rounded-[14px] bg-[var(--yl-surface-tertiary)]" })
        ]
      }
    ) });
  const i = () => {
    if (!r || r.length === 0) return null;
    const c = Math.max(...r.map((C) => Math.max(C.clicks, C.conversions)), 10), h = Math.ceil(c / 20) * 20, f = 920 - a.left - a.right, u = 320 - a.top - a.bottom, d = (C) => a.left + C / Math.max(r.length - 1, 1) * f, p = (C) => a.top + u - C / h * u, y = r.map((C, N) => ({ x: d(N), y: p(C.clicks) })), m = r.map((C, N) => ({ x: d(N), y: p(C.conversions) })), _ = Tt(y), k = Tt(m), I = `${_} L ${y[y.length - 1].x},${a.top + u} L ${y[0].x},${a.top + u} Z`, O = `${k} L ${m[m.length - 1].x},${a.top + u} L ${m[0].x},${a.top + u} Z`, $ = Array.from({ length: 5 }, (C, N) => Math.round(h / 4 * (4 - N)));
    return /* @__PURE__ */ s.jsxs("svg", { width: "100%", height: "100%", viewBox: "0 0 920 320", className: "overflow-visible", children: [
      /* @__PURE__ */ s.jsxs("defs", { children: [
        /* @__PURE__ */ s.jsxs("linearGradient", { id: "clicks-grad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0.018 }),
          /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0 })
        ] }),
        /* @__PURE__ */ s.jsxs("linearGradient", { id: "conversions-grad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: "#88c57d", stopOpacity: 0.13 }),
          /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: "var(--yl-success)", stopOpacity: 0.02 })
        ] })
      ] }),
      $.map((C) => {
        const N = p(C);
        return /* @__PURE__ */ s.jsxs("g", { children: [
          /* @__PURE__ */ s.jsx(
            "line",
            {
              x1: a.left,
              y1: N,
              x2: a.left + f,
              y2: N,
              stroke: "var(--yl-border-subtle)",
              strokeDasharray: "3 5"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "text",
            {
              x: a.left - 8,
              y: N + 4,
              textAnchor: "end",
              className: "fill-[var(--yl-text-tertiary)] text-[10px]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: C
            }
          )
        ] }, C);
      }),
      /* @__PURE__ */ s.jsx("path", { d: I, fill: "url(#clicks-grad)" }),
      /* @__PURE__ */ s.jsx("path", { d: O, fill: "url(#conversions-grad)" }),
      /* @__PURE__ */ s.jsx(
        "path",
        {
          d: _,
          fill: "none",
          stroke: "var(--yl-chart-primary)",
          strokeOpacity: "0.28",
          strokeWidth: "1.1",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "path",
        {
          d: k,
          fill: "none",
          stroke: "#88c57d",
          strokeWidth: "1.45",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }
      ),
      r.map((C, N) => {
        if (N % Math.ceil(r.length / 8) !== 0 && N !== r.length - 1) return null;
        const X = d(N), H = new Date(C.date), L = `${H.getMonth() + 1}/${H.getDate()}`;
        return /* @__PURE__ */ s.jsx(
          "text",
          {
            x: X,
            y: 308,
            textAnchor: "middle",
            className: "fill-[var(--yl-text-tertiary)] text-[10px]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: L
          },
          C.date
        );
      })
    ] });
  };
  return /* @__PURE__ */ s.jsxs(gt, { title: "Tendencias de Rendimiento", children: [
    /* @__PURE__ */ s.jsx("div", { className: "mb-4 h-[320px] w-full", children: i() }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-center gap-6 pt-2", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ s.jsx("div", { className: "h-3 w-3 rounded-full bg-[var(--yl-chart-primary)]" }),
        /* @__PURE__ */ s.jsx(
          "span",
          {
            className: "text-[11px] text-[var(--yl-text-secondary)]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: "Clics"
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ s.jsx("div", { className: "h-3 w-3 rounded-full bg-[var(--yl-success)]" }),
        /* @__PURE__ */ s.jsx(
          "span",
          {
            className: "text-[11px] text-[var(--yl-text-secondary)]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: "Conversiones"
          }
        )
      ] })
    ] })
  ] });
}, us = {
  search: "",
  campaign: "",
  tags: ""
}, Nt = {
  border: "1px solid var(--yl-border-subtle)",
  boxShadow: "var(--yl-shadow-sm)"
};
function fs(e) {
  return e.label ? e.label : e.mode === "campaign" ? "Campana" : e.mode === "tag" ? "Tag" : "Scope";
}
function ps(e, r) {
  return e.mode === "custom" ? e.resolver(r) : {
    type: e.mode,
    value: r
  };
}
const ta = ({
  sections: e,
  scope: r,
  dataSource: t,
  range: n,
  initialViewMode: a = "list"
}) => {
  const i = e?.links !== !1, c = e?.stats !== !1, h = r.defaultValue ?? r.options[0]?.value ?? "", [f, u] = A(h), [d, p] = A(us), [y, m] = A(a), [_, k] = A(!1), [I, O] = A(0), [$, C] = A([]), [N, X] = A(0), [H, L] = A("loading"), [K, U] = A(), [fe, te] = A(null), [pe, oe] = A([]), [re, ee] = A("loading"), [l, g] = A();
  ue(() => {
    u(h);
  }, [h]);
  const v = Mt(
    () => ps(r, f),
    [r, f]
  );
  ue(() => {
    if (!i)
      return;
    let E = !1;
    async function z() {
      L("loading"), U(void 0);
      try {
        const V = await t.loadLinks({
          scope: v,
          filters: d
        });
        if (E)
          return;
        C(V.items), X(V.total ?? V.items.length), L("success");
      } catch (V) {
        if (E)
          return;
        C([]), X(0), U(
          V instanceof Error ? V.message : "No se pudieron cargar los enlaces."
        ), L("error");
      }
    }
    return z(), () => {
      E = !0;
    };
  }, [t, d, I, v, i]), ue(() => {
    if (!c || !t.loadStats)
      return;
    let E = !1;
    async function z() {
      ee("loading"), g(void 0);
      try {
        const V = await t.loadStats?.({
          scope: v,
          range: n
        });
        if (E || !V)
          return;
        te(V.kpiData), oe(V.trendData), ee("success");
      } catch (V) {
        if (E)
          return;
        te(null), oe([]), g(
          V instanceof Error ? V.message : "No se pudieron cargar las estadisticas."
        ), ee("error");
      }
    }
    return z(), () => {
      E = !0;
    };
  }, [t, n, I, v, c]);
  const j = Array.from(
    new Set($.map((E) => E.campaign || "").filter(Boolean))
  ), S = Array.from(new Set($.flatMap((E) => E.tags || []))), P = $.reduce((E, z) => E + (z.clicks || 0), 0), Y = i && c ? "dashboard" : c ? "stats" : "links", R = fs(r);
  async function F() {
    t.exportReport && await t.exportReport({
      scope: v,
      range: n
    });
  }
  async function x(E) {
    t.createLink && (await t.createLink({
      ...E,
      scope: v
    }), O((z) => z + 1));
  }
  return /* @__PURE__ */ s.jsxs(at, { activeTab: Y, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "space-y-6", "data-testid": "yes-links-dashboard", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ s.jsx(
            "div",
            {
              className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
              style: { border: "1px solid var(--yl-border-subtle)" },
              children: i && c ? /* @__PURE__ */ s.jsx(st, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" }) : /* @__PURE__ */ s.jsx(Ye, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(
              "h1",
              {
                className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: "Dashboard Yes Links"
              }
            ),
            /* @__PURE__ */ s.jsxs(
              "p",
              {
                className: "text-sm text-[var(--yl-text-secondary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: [
                  "Gestiona enlaces y analiticas por ",
                  R.toLowerCase(),
                  " para toda la organizacion"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center", children: [
          /* @__PURE__ */ s.jsxs(
            "label",
            {
              className: "flex min-w-[220px] flex-col gap-1 text-xs font-semibold text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                R.toUpperCase(),
                /* @__PURE__ */ s.jsx(
                  "select",
                  {
                    "aria-label": `Seleccionar ${R}`,
                    value: f,
                    onChange: (E) => u(E.target.value),
                    className: "rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-medium text-[var(--yl-text-primary)] outline-none",
                    style: {
                      border: "1px solid var(--yl-border-subtle)",
                      boxShadow: "var(--yl-shadow-sm)",
                      letterSpacing: "var(--letter-spacing-tight)"
                    },
                    children: r.options.map((E) => /* @__PURE__ */ s.jsx("option", { value: E.value, children: E.label }, E.value))
                  }
                )
              ]
            }
          ),
          c && t.exportReport && /* @__PURE__ */ s.jsxs(
            "button",
            {
              onClick: () => {
                F();
              },
              className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--yl-text-primary)] transition-colors hover:bg-[var(--yl-surface-tertiary)]",
              style: {
                border: "1px solid var(--yl-border-subtle)",
                boxShadow: "var(--yl-shadow-md)",
                letterSpacing: "var(--letter-spacing-tight)"
              },
              children: [
                /* @__PURE__ */ s.jsx($t, { className: "h-4 w-4" }),
                /* @__PURE__ */ s.jsx("span", { children: "Exportar Reporte" })
              ]
            }
          ),
          i && t.createLink && /* @__PURE__ */ s.jsxs(
            "button",
            {
              onClick: () => k(!0),
              className: "flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors",
              style: {
                background: "var(--yl-accent-primary)",
                border: "1px solid var(--yl-border-subtle)",
                boxShadow: "var(--yl-shadow-md)",
                letterSpacing: "var(--letter-spacing-tight)"
              },
              children: [
                /* @__PURE__ */ s.jsx(Ft, { className: "h-4 w-4" }),
                /* @__PURE__ */ s.jsx("span", { children: "Crear Enlace" })
              ]
            }
          )
        ] })
      ] }),
      !i && !c && /* @__PURE__ */ s.jsx(
        "section",
        {
          className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
          style: Nt,
          children: /* @__PURE__ */ s.jsx(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Habilita al menos una seccion del dashboard para renderizar enlaces o estadisticas."
            }
          )
        }
      ),
      c && /* @__PURE__ */ s.jsxs("section", { className: "space-y-4", "data-testid": "yes-links-dashboard-stats", children: [
        /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx(
            "h2",
            {
              className: "text-lg font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Estadisticas Globales"
            }
          ),
          /* @__PURE__ */ s.jsxs(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                "Rendimiento consolidado para ",
                r.options.find((E) => E.value === f)?.label || f
              ]
            }
          )
        ] }) }),
        t.loadStats ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(Yt, { state: re, data: fe, error: l }),
          /* @__PURE__ */ s.jsx(
            Ut,
            {
              state: re,
              data: re === "success" ? pe : []
            }
          )
        ] }) : /* @__PURE__ */ s.jsx(
          "div",
          {
            className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
            style: Nt,
            children: /* @__PURE__ */ s.jsx(
              "p",
              {
                className: "text-sm text-[var(--yl-text-secondary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: "Agrega `dataSource.loadStats` para habilitar la seccion de analiticas."
              }
            )
          }
        )
      ] }),
      i && /* @__PURE__ */ s.jsxs("section", { className: "space-y-4", "data-testid": "yes-links-dashboard-links", children: [
        /* @__PURE__ */ s.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx(
            "h2",
            {
              className: "text-lg font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Enlaces Activos"
            }
          ),
          /* @__PURE__ */ s.jsxs(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                N.toLocaleString(),
                " enlaces • ",
                P.toLocaleString(),
                " clics totales"
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ s.jsx(
          Dt,
          {
            campaigns: j,
            tags: S,
            onFilterChange: p,
            viewMode: y,
            onViewModeChange: m,
            onCreateClick: t.createLink ? () => k(!0) : void 0,
            showCampaignFilter: r.mode !== "campaign",
            showTagsFilter: r.mode !== "tag"
          }
        ),
        /* @__PURE__ */ s.jsx(
          Bt,
          {
            state: H,
            links: $,
            viewMode: y,
            error: K,
            onRetry: () => O((E) => E + 1),
            onCreateFirst: t.createLink ? () => k(!0) : void 0
          }
        )
      ] })
    ] }),
    t.createLink && /* @__PURE__ */ s.jsx(
      Wt,
      {
        isOpen: _,
        onClose: () => k(!1),
        onSubmit: x
      }
    )
  ] });
}, hs = [
  {
    id: "1",
    short_code: "PRD-2024",
    target_url: "https://acme.com/products/enterprise-suite/annual-pricing",
    campaign: "Enterprise / Q1 Launch",
    tags: ["enterprise", "pricing"],
    clicks: 2847,
    sparkline_data: [32, 30, 34, 35, 31, 31, 23, 26, 18, 17, 25, 20]
  },
  {
    id: "2",
    short_code: "BLOG-A1",
    target_url: "https://acme.com/blog/ai-powered-analytics-deep-dive",
    campaign: "Content / AI Series",
    tags: ["blog", "ai", "analytics"],
    clicks: 1523,
    sparkline_data: [18, 20, 19, 21, 20, 20, 19, 18, 18, 17, 18, 16]
  },
  {
    id: "3",
    short_code: "WEB-DEMO",
    target_url: "https://demo.acme.com/interactive-dashboard",
    campaign: "Sales / Demo Portal",
    tags: ["demo", "sales"],
    clicks: 4291,
    sparkline_data: [22, 15, 20, 14, 16, 14, 18, 14, 9, 8, 12, 13]
  },
  {
    id: "4",
    short_code: "DOCS-API",
    target_url: "https://docs.acme.com/api/v2/authentication",
    campaign: "Developer / Documentation",
    tags: ["docs", "api", "developer"],
    clicks: 892,
    sparkline_data: [14, 13, 14, 12, 14, 12, 16, 14, 12, 12, 12, 14]
  },
  {
    id: "5",
    short_code: "EVENT-24",
    target_url: "https://acme.com/events/summit-2024/registration",
    campaign: "Events / Summit 2024",
    tags: ["event", "summit"],
    clicks: 3156,
    sparkline_data: [21, 18, 17, 14, 13, 10, 10, 10, 10, 10, 12, 12]
  },
  {
    id: "6",
    short_code: "CASE-FIN",
    target_url: "https://acme.com/case-studies/fintech-transformation",
    campaign: "Content / Case Studies",
    tags: ["case-study", "fintech"],
    clicks: 674,
    sparkline_data: [10, 12, 12, 11, 11, 9, 11, 10, 8, 9, 8, 7]
  }
], ra = ({
  dataSource: e,
  links: r,
  defaultOverlayOpen: t = !1
}) => {
  const [n, a] = A({ search: "", campaign: "", tags: "" }), [i, c] = A("list"), [h, f] = A(t), [u, d] = A([]), [p, y] = A(
    e ? "loading" : "idle"
  ), m = rt(async () => {
    if (e) {
      y("loading");
      try {
        const C = await e.loadLinks({ filters: n });
        d(C.items), y("success");
      } catch {
        y("error");
      }
    }
  }, [e, n]);
  ue(() => {
    e && m();
  }, [e, m]);
  const _ = e ? u : r ?? hs, k = Array.from(new Set(_.map((C) => C.campaign || "").filter(Boolean))), I = Array.from(new Set(_.flatMap((C) => C.tags || []))), O = Mt(() => {
    const C = n.tags ? n.tags.split(",").map((N) => N.trim()).filter(Boolean) : [];
    return _.filter((N) => {
      const X = [
        N.short_code,
        N.target_url,
        N.campaign || "",
        ...N.tags || []
      ].join(" ").toLowerCase(), H = !n.search || X.includes(n.search.toLowerCase()), L = !n.campaign || N.campaign === n.campaign, K = C.length === 0 || C.some((U) => N.tags?.includes(U));
      return H && L && K;
    });
  }, [n, _]), $ = O.reduce((C, N) => C + (N.clicks || 0), 0);
  return /* @__PURE__ */ s.jsxs(at, { activeTab: "links", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ s.jsx(
            "div",
            {
              className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
              style: { border: "1px solid var(--yl-border-subtle)" },
              children: /* @__PURE__ */ s.jsx(Ye, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
            }
          ),
          /* @__PURE__ */ s.jsxs("div", { children: [
            /* @__PURE__ */ s.jsx(
              "h1",
              {
                className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: "Enlaces Activos"
              }
            ),
            /* @__PURE__ */ s.jsxs(
              "p",
              {
                className: "text-sm text-[var(--yl-text-secondary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: [
                  O.length,
                  " enlaces • ",
                  $.toLocaleString(),
                  " clics totales"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs(
          "button",
          {
            onClick: () => f(!0),
            className: "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors",
            style: {
              background: "var(--yl-accent-primary)",
              border: "1px solid var(--yl-border-subtle)",
              boxShadow: "var(--yl-shadow-md)",
              letterSpacing: "var(--letter-spacing-tight)"
            },
            children: [
              /* @__PURE__ */ s.jsx(Ft, { className: "h-4 w-4" }),
              /* @__PURE__ */ s.jsx("span", { children: "Crear Enlace" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx(
        Dt,
        {
          campaigns: k,
          tags: I,
          onFilterChange: a,
          viewMode: i,
          onViewModeChange: c,
          onCreateClick: () => f(!0)
        }
      ),
      /* @__PURE__ */ s.jsxs(
        "div",
        {
          className: "text-sm text-[var(--yl-text-secondary)]",
          style: { letterSpacing: "var(--letter-spacing-tight)" },
          children: [
            "Mostrando ",
            O.length,
            " de ",
            _.length,
            " enlaces"
          ]
        }
      ),
      e && p === "loading" && /* @__PURE__ */ s.jsx("div", { "data-testid": "links-loading", children: "Cargando..." }),
      e && p === "error" && /* @__PURE__ */ s.jsx("div", { "data-testid": "links-error", children: "Error al cargar los enlaces." }),
      /* @__PURE__ */ s.jsx(Bt, { state: "success", links: O, viewMode: i })
    ] }),
    /* @__PURE__ */ s.jsx(
      Wt,
      {
        isOpen: h,
        onClose: () => f(!1),
        onSubmit: e?.createLink ? async (C) => {
          await e.createLink(C), await m();
        } : void 0
      }
    )
  ] });
}, gs = {
  total_clicks: 15430,
  total_links: 8,
  active_links: 6,
  ctr: 18.7,
  trends: {
    clicks: 12.5,
    ctr: 3.2
  }
}, ys = [
  { date: "2026-02-10", clicks: 146, conversions: 138 },
  { date: "2026-02-11", clicks: 116, conversions: 108 },
  { date: "2026-02-12", clicks: 154, conversions: 152 },
  { date: "2026-02-13", clicks: 156, conversions: 154 },
  { date: "2026-02-14", clicks: 226, conversions: 224 },
  { date: "2026-02-15", clicks: 228, conversions: 226 },
  { date: "2026-02-16", clicks: 168, conversions: 162 },
  { date: "2026-02-17", clicks: 118, conversions: 112 },
  { date: "2026-02-18", clicks: 108, conversions: 104 },
  { date: "2026-02-19", clicks: 188, conversions: 194 },
  { date: "2026-02-20", clicks: 198, conversions: 202 },
  { date: "2026-02-21", clicks: 156, conversions: 150 },
  { date: "2026-02-22", clicks: 224, conversions: 222 },
  { date: "2026-02-23", clicks: 228, conversions: 226 },
  { date: "2026-02-24", clicks: 132, conversions: 130 },
  { date: "2026-02-25", clicks: 128, conversions: 126 },
  { date: "2026-02-26", clicks: 172, conversions: 170 },
  { date: "2026-02-27", clicks: 204, conversions: 200 },
  { date: "2026-02-28", clicks: 220, conversions: 216 },
  { date: "2026-03-01", clicks: 154, conversions: 148 },
  { date: "2026-03-02", clicks: 212, conversions: 210 },
  { date: "2026-03-03", clicks: 134, conversions: 134 },
  { date: "2026-03-04", clicks: 134, conversions: 134 },
  { date: "2026-03-05", clicks: 222, conversions: 232 },
  { date: "2026-03-06", clicks: 238, conversions: 236 },
  { date: "2026-03-07", clicks: 234, conversions: 230 },
  { date: "2026-03-08", clicks: 236, conversions: 238 },
  { date: "2026-03-09", clicks: 184, conversions: 170 },
  { date: "2026-03-10", clicks: 112, conversions: 102 },
  { date: "2026-03-11", clicks: 146, conversions: 142 }
], sa = ({
  dataSource: e,
  kpiData: r,
  trendData: t
}) => {
  const [n, a] = A(
    e ? "loading" : "idle"
  ), [i, c] = A(null), [h, f] = A([]), u = rt(async () => {
    if (e) {
      a("loading");
      try {
        const m = await e.loadStats();
        c(m.kpiData), f(m.trendData), a("success");
      } catch {
        a("error");
      }
    }
  }, [e]);
  ue(() => {
    e && u();
  }, [e, u]);
  const d = e ? i : r ?? gs, p = e ? h : t ?? ys, y = e ? n : "success";
  return /* @__PURE__ */ s.jsx(at, { activeTab: "stats", children: /* @__PURE__ */ s.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ s.jsx(
          "div",
          {
            className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
            style: { border: "1px solid var(--yl-border-subtle)" },
            children: /* @__PURE__ */ s.jsx(st, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
          }
        ),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx(
            "h1",
            {
              className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Estadísticas Globales"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Analíticas y métricas de rendimiento de todos los enlaces"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          className: "flex items-center gap-2 rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--yl-text-primary)] transition-colors hover:bg-[var(--yl-surface-tertiary)]",
          style: {
            border: "1px solid var(--yl-border-subtle)",
            boxShadow: "var(--yl-shadow-md)",
            letterSpacing: "var(--letter-spacing-tight)"
          },
          onClick: () => e?.exportReport?.(),
          children: [
            /* @__PURE__ */ s.jsx($t, { className: "h-4 w-4" }),
            /* @__PURE__ */ s.jsx("span", { children: "Exportar Reporte" })
          ]
        }
      )
    ] }),
    e && n === "loading" && /* @__PURE__ */ s.jsx("div", { "data-testid": "stats-loading", children: "Cargando estadísticas..." }),
    e && n === "error" && /* @__PURE__ */ s.jsx("div", { "data-testid": "stats-error", children: "Error al cargar las estadísticas." }),
    (!e || n === "success") && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(Yt, { state: y, data: d }),
      /* @__PURE__ */ s.jsx(Ut, { state: y, data: p })
    ] })
  ] }) });
};
function ms(e) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0], t = document.createElement("style");
  t.type = "text/css", r.appendChild(t), t.styleSheet ? t.styleSheet.cssText = e : t.appendChild(document.createTextNode(e));
}
Array(12).fill(0);
let Qe = 1;
class vs {
  constructor() {
    this.subscribe = (r) => (this.subscribers.push(r), () => {
      const t = this.subscribers.indexOf(r);
      this.subscribers.splice(t, 1);
    }), this.publish = (r) => {
      this.subscribers.forEach((t) => t(r));
    }, this.addToast = (r) => {
      this.publish(r), this.toasts = [
        ...this.toasts,
        r
      ];
    }, this.create = (r) => {
      var t;
      const { message: n, ...a } = r, i = typeof r?.id == "number" || ((t = r.id) == null ? void 0 : t.length) > 0 ? r.id : Qe++, c = this.toasts.find((f) => f.id === i), h = r.dismissible === void 0 ? !0 : r.dismissible;
      return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i), c ? this.toasts = this.toasts.map((f) => f.id === i ? (this.publish({
        ...f,
        ...r,
        id: i,
        title: n
      }), {
        ...f,
        ...r,
        id: i,
        dismissible: h,
        title: n
      }) : f) : this.addToast({
        title: n,
        ...a,
        dismissible: h,
        id: i
      }), i;
    }, this.dismiss = (r) => (r ? (this.dismissedToasts.add(r), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
      id: r,
      dismiss: !0
    })))) : this.toasts.forEach((t) => {
      this.subscribers.forEach((n) => n({
        id: t.id,
        dismiss: !0
      }));
    }), r), this.message = (r, t) => this.create({
      ...t,
      message: r
    }), this.error = (r, t) => this.create({
      ...t,
      message: r,
      type: "error"
    }), this.success = (r, t) => this.create({
      ...t,
      type: "success",
      message: r
    }), this.info = (r, t) => this.create({
      ...t,
      type: "info",
      message: r
    }), this.warning = (r, t) => this.create({
      ...t,
      type: "warning",
      message: r
    }), this.loading = (r, t) => this.create({
      ...t,
      type: "loading",
      message: r
    }), this.promise = (r, t) => {
      if (!t)
        return;
      let n;
      t.loading !== void 0 && (n = this.create({
        ...t,
        promise: r,
        type: "loading",
        message: t.loading,
        description: typeof t.description != "function" ? t.description : void 0
      }));
      const a = Promise.resolve(r instanceof Function ? r() : r);
      let i = n !== void 0, c;
      const h = a.then(async (u) => {
        if (c = [
          "resolve",
          u
        ], me.isValidElement(u))
          i = !1, this.create({
            id: n,
            type: "default",
            message: u
          });
        else if (bs(u) && !u.ok) {
          i = !1;
          const p = typeof t.error == "function" ? await t.error(`HTTP error! status: ${u.status}`) : t.error, y = typeof t.description == "function" ? await t.description(`HTTP error! status: ${u.status}`) : t.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: n,
            type: "error",
            description: y,
            ..._
          });
        } else if (u instanceof Error) {
          i = !1;
          const p = typeof t.error == "function" ? await t.error(u) : t.error, y = typeof t.description == "function" ? await t.description(u) : t.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: n,
            type: "error",
            description: y,
            ..._
          });
        } else if (t.success !== void 0) {
          i = !1;
          const p = typeof t.success == "function" ? await t.success(u) : t.success, y = typeof t.description == "function" ? await t.description(u) : t.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: n,
            type: "success",
            description: y,
            ..._
          });
        }
      }).catch(async (u) => {
        if (c = [
          "reject",
          u
        ], t.error !== void 0) {
          i = !1;
          const d = typeof t.error == "function" ? await t.error(u) : t.error, p = typeof t.description == "function" ? await t.description(u) : t.description, m = typeof d == "object" && !me.isValidElement(d) ? d : {
            message: d
          };
          this.create({
            id: n,
            type: "error",
            description: p,
            ...m
          });
        }
      }).finally(() => {
        i && (this.dismiss(n), n = void 0), t.finally == null || t.finally.call(t);
      }), f = () => new Promise((u, d) => h.then(() => c[0] === "reject" ? d(c[1]) : u(c[1])).catch(d));
      return typeof n != "string" && typeof n != "number" ? {
        unwrap: f
      } : Object.assign(n, {
        unwrap: f
      });
    }, this.custom = (r, t) => {
      const n = t?.id || Qe++;
      return this.create({
        jsx: r(n),
        id: n,
        ...t
      }), n;
    }, this.getActiveToasts = () => this.toasts.filter((r) => !this.dismissedToasts.has(r.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}
const Q = new vs(), xs = (e, r) => {
  const t = r?.id || Qe++;
  return Q.addToast({
    title: e,
    ...r,
    id: t
  }), t;
}, bs = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number", ws = xs, ks = () => Q.toasts, js = () => Q.getActiveToasts(), ne = Object.assign(ws, {
  success: Q.success,
  info: Q.info,
  warning: Q.warning,
  error: Q.error,
  custom: Q.custom,
  message: Q.message,
  promise: Q.promise,
  dismiss: Q.dismiss,
  loading: Q.loading
}, {
  getHistory: ks,
  getToasts: js
});
ms("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Ie({
  type: e,
  title: r,
  message: t,
  remediation: n,
  action: a,
  onDismiss: i,
  progress: c,
  progressLabel: h = "Procesando..."
}) {
  me.useEffect(() => {
    Ve.info({
      event: "toast_rendered",
      toast_type: e,
      toast_title: r
    }, `Toast rendered: ${r}`);
  }, [e, r]);
  const f = (d) => {
    i && i();
  }, u = () => {
    Ve.info(
      { event: "toast_action_clicked", action_label: a?.label },
      `Toast action clicked: ${a?.label}`
    ), a?.onClick();
  };
  return /* @__PURE__ */ s.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "var(--yes-space-2)" }, children: [
    c !== void 0 && /* @__PURE__ */ s.jsx(
      "div",
      {
        style: {
          height: 4,
          background: "var(--yes-color-border)",
          borderRadius: "var(--yes-radius-full)",
          overflow: "hidden"
        },
        children: /* @__PURE__ */ s.jsx(
          "div",
          {
            style: {
              height: "100%",
              width: `${c}%`,
              background: "var(--yes-color-primary)",
              transition: "width 300ms ease"
            }
          }
        )
      }
    ),
    /* @__PURE__ */ s.jsx(
      or,
      {
        id: "remediation-toast",
        variant: e,
        title: r,
        description: t,
        duration: 4e3,
        onDismiss: f
      }
    ),
    n && /* @__PURE__ */ s.jsxs(
      "div",
      {
        style: {
          padding: "var(--yes-space-3)",
          borderRadius: "var(--yes-radius-card)",
          background: "var(--yes-color-bg)",
          border: "1px solid var(--yes-color-border)",
          fontSize: "var(--yes-text-xs)"
        },
        children: [
          /* @__PURE__ */ s.jsxs(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "var(--yes-space-2)",
                marginBottom: "var(--yes-space-2)"
              },
              children: [
                /* @__PURE__ */ s.jsx(Vt, { size: 12, "aria-hidden": "true", style: { color: "var(--yes-color-primary)" } }),
                /* @__PURE__ */ s.jsx(
                  "span",
                  {
                    style: {
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "var(--yes-color-text)"
                    },
                    children: "REMEDIATION"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ s.jsx("p", { style: { margin: 0, color: "var(--yes-color-text-muted)" }, children: n })
        ]
      }
    ),
    a && /* @__PURE__ */ s.jsx(
      "button",
      {
        type: "button",
        onClick: u,
        style: {
          width: "100%",
          padding: "var(--yes-space-2) var(--yes-space-4)",
          borderRadius: "var(--yes-radius-btn)",
          border: "1px solid var(--yes-color-primary)",
          background: "var(--yes-color-primary)",
          color: "var(--yes-color-surface)",
          fontSize: "var(--yes-text-xs)",
          fontWeight: "var(--yes-weight-medium)",
          cursor: "pointer"
        },
        children: a.label
      }
    ),
    c !== void 0 && /* @__PURE__ */ s.jsxs(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          fontSize: 10,
          color: "var(--yes-color-text-muted)",
          paddingTop: "var(--yes-space-1)",
          borderTop: "1px solid var(--yes-color-border)"
        },
        children: [
          /* @__PURE__ */ s.jsx("span", { children: h }),
          /* @__PURE__ */ s.jsxs(
            "span",
            {
              style: {
                fontFamily: "var(--yes-font-mono)",
                fontWeight: 600,
                color: "var(--yes-color-primary)"
              },
              children: [
                c,
                "%"
              ]
            }
          )
        ]
      }
    )
  ] });
}
const ve = "1.9.1", Rt = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
function _s(e) {
  const r = /* @__PURE__ */ new Set([e]), t = /* @__PURE__ */ new Set(), n = e.match(Rt);
  if (!n)
    return () => !1;
  const a = {
    major: +n[1],
    minor: +n[2],
    patch: +n[3],
    prerelease: n[4]
  };
  if (a.prerelease != null)
    return function(f) {
      return f === e;
    };
  function i(h) {
    return t.add(h), !1;
  }
  function c(h) {
    return r.add(h), !0;
  }
  return function(f) {
    if (r.has(f))
      return !0;
    if (t.has(f))
      return !1;
    const u = f.match(Rt);
    if (!u)
      return i(f);
    const d = {
      major: +u[1],
      minor: +u[2],
      patch: +u[3],
      prerelease: u[4]
    };
    return d.prerelease != null || a.major !== d.major ? i(f) : a.major === 0 ? a.minor === d.minor && a.patch <= d.patch ? c(f) : i(f) : a.minor <= d.minor ? c(f) : i(f);
  };
}
const Es = _s(ve), Ss = ve.split(".")[0], Re = /* @__PURE__ */ Symbol.for(`opentelemetry.js.api.${Ss}`), Ae = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : typeof global == "object" ? global : {};
function ot(e, r, t, n = !1) {
  var a;
  const i = Ae[Re] = (a = Ae[Re]) !== null && a !== void 0 ? a : {
    version: ve
  };
  if (!n && i[e]) {
    const c = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
    return t.error(c.stack || c.message), !1;
  }
  if (i.version !== ve) {
    const c = new Error(`@opentelemetry/api: Registration of version v${i.version} for ${e} does not match previously registered API v${ve}`);
    return t.error(c.stack || c.message), !1;
  }
  return i[e] = r, t.debug(`@opentelemetry/api: Registered a global for ${e} v${ve}.`), !0;
}
function Oe(e) {
  var r, t;
  const n = (r = Ae[Re]) === null || r === void 0 ? void 0 : r.version;
  if (!(!n || !Es(n)))
    return (t = Ae[Re]) === null || t === void 0 ? void 0 : t[e];
}
function it(e, r) {
  r.debug(`@opentelemetry/api: Unregistering a global for ${e} v${ve}.`);
  const t = Ae[Re];
  t && delete t[e];
}
class Cs {
  constructor(r) {
    this._namespace = r.namespace || "DiagComponentLogger";
  }
  debug(...r) {
    return Te("debug", this._namespace, r);
  }
  error(...r) {
    return Te("error", this._namespace, r);
  }
  info(...r) {
    return Te("info", this._namespace, r);
  }
  warn(...r) {
    return Te("warn", this._namespace, r);
  }
  verbose(...r) {
    return Te("verbose", this._namespace, r);
  }
}
function Te(e, r, t) {
  const n = Oe("diag");
  if (n)
    return n[e](r, ...t);
}
var Z;
(function(e) {
  e[e.NONE = 0] = "NONE", e[e.ERROR = 30] = "ERROR", e[e.WARN = 50] = "WARN", e[e.INFO = 60] = "INFO", e[e.DEBUG = 70] = "DEBUG", e[e.VERBOSE = 80] = "VERBOSE", e[e.ALL = 9999] = "ALL";
})(Z || (Z = {}));
function Ts(e, r) {
  e < Z.NONE ? e = Z.NONE : e > Z.ALL && (e = Z.ALL), r = r || {};
  function t(n, a) {
    const i = r[n];
    return typeof i == "function" && e >= a ? i.bind(r) : function() {
    };
  }
  return {
    error: t("error", Z.ERROR),
    warn: t("warn", Z.WARN),
    info: t("info", Z.INFO),
    debug: t("debug", Z.DEBUG),
    verbose: t("verbose", Z.VERBOSE)
  };
}
const Ns = "diag";
class we {
  /** Get the singleton instance of the DiagAPI API */
  static instance() {
    return this._instance || (this._instance = new we()), this._instance;
  }
  /**
   * Private internal constructor
   * @private
   */
  constructor() {
    function r(a) {
      return function(...i) {
        const c = Oe("diag");
        if (c)
          return c[a](...i);
      };
    }
    const t = this, n = (a, i = { logLevel: Z.INFO }) => {
      var c, h, f;
      if (a === t) {
        const p = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
        return t.error((c = p.stack) !== null && c !== void 0 ? c : p.message), !1;
      }
      typeof i == "number" && (i = {
        logLevel: i
      });
      const u = Oe("diag"), d = Ts((h = i.logLevel) !== null && h !== void 0 ? h : Z.INFO, a);
      if (u && !i.suppressOverrideMessage) {
        const p = (f = new Error().stack) !== null && f !== void 0 ? f : "<failed to generate stacktrace>";
        u.warn(`Current logger will be overwritten from ${p}`), d.warn(`Current logger will overwrite one already registered from ${p}`);
      }
      return ot("diag", d, t, !0);
    };
    t.setLogger = n, t.disable = () => {
      it(Ns, t);
    }, t.createComponentLogger = (a) => new Cs(a), t.verbose = r("verbose"), t.debug = r("debug"), t.info = r("info"), t.warn = r("warn"), t.error = r("error");
  }
}
function Rs(e) {
  return Symbol.for(e);
}
class We {
  /**
   * Construct a new context which inherits values from an optional parent context.
   *
   * @param parentContext a context from which to inherit values
   */
  constructor(r) {
    const t = this;
    t._currentContext = r ? new Map(r) : /* @__PURE__ */ new Map(), t.getValue = (n) => t._currentContext.get(n), t.setValue = (n, a) => {
      const i = new We(t._currentContext);
      return i._currentContext.set(n, a), i;
    }, t.deleteValue = (n) => {
      const a = new We(t._currentContext);
      return a._currentContext.delete(n), a;
    };
  }
}
const As = new We();
class Os {
  active() {
    return As;
  }
  with(r, t, n, ...a) {
    return t.call(n, ...a);
  }
  bind(r, t) {
    return t;
  }
  enable() {
    return this;
  }
  disable() {
    return this;
  }
}
const Ge = "context", Ls = new Os();
class Be {
  /** Empty private constructor prevents end users from constructing a new instance of the API */
  constructor() {
  }
  /** Get the singleton instance of the Context API */
  static getInstance() {
    return this._instance || (this._instance = new Be()), this._instance;
  }
  /**
   * Set the current context manager.
   *
   * @returns true if the context manager was successfully registered, else false
   */
  setGlobalContextManager(r) {
    return ot(Ge, r, we.instance());
  }
  /**
   * Get the currently active context
   */
  active() {
    return this._getContextManager().active();
  }
  /**
   * Execute a function with an active context
   *
   * @param context context to be active during function execution
   * @param fn function to execute in a context
   * @param thisArg optional receiver to be used for calling fn
   * @param args optional arguments forwarded to fn
   */
  with(r, t, n, ...a) {
    return this._getContextManager().with(r, t, n, ...a);
  }
  /**
   * Bind a context to a target function or event emitter
   *
   * @param context context to bind to the event emitter or function. Defaults to the currently active context
   * @param target function or event emitter to bind
   */
  bind(r, t) {
    return this._getContextManager().bind(r, t);
  }
  _getContextManager() {
    return Oe(Ge) || Ls;
  }
  /** Disable and remove the global context manager */
  disable() {
    this._getContextManager().disable(), it(Ge, we.instance());
  }
}
var et;
(function(e) {
  e[e.NONE = 0] = "NONE", e[e.SAMPLED = 1] = "SAMPLED";
})(et || (et = {}));
const qt = "0000000000000000", Gt = "00000000000000000000000000000000", zs = {
  traceId: Gt,
  spanId: qt,
  traceFlags: et.NONE
};
class Ne {
  constructor(r = zs) {
    this._spanContext = r;
  }
  // Returns a SpanContext.
  spanContext() {
    return this._spanContext;
  }
  // By default does nothing
  setAttribute(r, t) {
    return this;
  }
  // By default does nothing
  setAttributes(r) {
    return this;
  }
  // By default does nothing
  addEvent(r, t) {
    return this;
  }
  addLink(r) {
    return this;
  }
  addLinks(r) {
    return this;
  }
  // By default does nothing
  setStatus(r) {
    return this;
  }
  // By default does nothing
  updateName(r) {
    return this;
  }
  // By default does nothing
  end(r) {
  }
  // isRecording always returns false for NonRecordingSpan.
  isRecording() {
    return !1;
  }
  // By default does nothing
  recordException(r, t) {
  }
}
const lt = Rs("OpenTelemetry Context Key SPAN");
function ct(e) {
  return e.getValue(lt) || void 0;
}
function Ms() {
  return ct(Be.getInstance().active());
}
function dt(e, r) {
  return e.setValue(lt, r);
}
function Ps(e) {
  return e.deleteValue(lt);
}
function Is(e, r) {
  return dt(e, new Ne(r));
}
function Ht(e) {
  var r;
  return (r = ct(e)) === null || r === void 0 ? void 0 : r.spanContext();
}
const $e = new Uint8Array([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  1,
  1
]);
function Kt(e, r) {
  if (typeof e != "string" || e.length !== r)
    return !1;
  let t = 0;
  for (let n = 0; n < e.length; n += 4)
    t += ($e[e.charCodeAt(n)] | 0) + ($e[e.charCodeAt(n + 1)] | 0) + ($e[e.charCodeAt(n + 2)] | 0) + ($e[e.charCodeAt(n + 3)] | 0);
  return t === r;
}
function $s(e) {
  return Kt(e, 32) && e !== Gt;
}
function Fs(e) {
  return Kt(e, 16) && e !== qt;
}
function Xt(e) {
  return $s(e.traceId) && Fs(e.spanId);
}
function Vs(e) {
  return new Ne(e);
}
const He = Be.getInstance();
class Jt {
  // startSpan starts a noop span.
  startSpan(r, t, n = He.active()) {
    if (!!t?.root)
      return new Ne();
    const i = n && Ht(n);
    return Ws(i) && Xt(i) ? new Ne(i) : new Ne();
  }
  startActiveSpan(r, t, n, a) {
    let i, c, h;
    if (arguments.length < 2)
      return;
    arguments.length === 2 ? h = t : arguments.length === 3 ? (i = t, h = n) : (i = t, c = n, h = a);
    const f = c ?? He.active(), u = this.startSpan(r, i, f), d = dt(f, u);
    return He.with(d, h, void 0, u);
  }
}
function Ws(e) {
  return e !== null && typeof e == "object" && "spanId" in e && typeof e.spanId == "string" && "traceId" in e && typeof e.traceId == "string" && "traceFlags" in e && typeof e.traceFlags == "number";
}
const Ds = new Jt();
class Ys {
  constructor(r, t, n, a) {
    this._provider = r, this.name = t, this.version = n, this.options = a;
  }
  startSpan(r, t, n) {
    return this._getTracer().startSpan(r, t, n);
  }
  startActiveSpan(r, t, n, a) {
    const i = this._getTracer();
    return Reflect.apply(i.startActiveSpan, i, arguments);
  }
  /**
   * Try to get a tracer from the proxy tracer provider.
   * If the proxy tracer provider has no delegate, return a noop tracer.
   */
  _getTracer() {
    if (this._delegate)
      return this._delegate;
    const r = this._provider.getDelegateTracer(this.name, this.version, this.options);
    return r ? (this._delegate = r, this._delegate) : Ds;
  }
}
class Bs {
  getTracer(r, t, n) {
    return new Jt();
  }
}
const Us = new Bs();
class At {
  /**
   * Get a {@link ProxyTracer}
   */
  getTracer(r, t, n) {
    var a;
    return (a = this.getDelegateTracer(r, t, n)) !== null && a !== void 0 ? a : new Ys(this, r, t, n);
  }
  getDelegate() {
    var r;
    return (r = this._delegate) !== null && r !== void 0 ? r : Us;
  }
  /**
   * Set the delegate tracer provider
   */
  setDelegate(r) {
    this._delegate = r;
  }
  getDelegateTracer(r, t, n) {
    var a;
    return (a = this._delegate) === null || a === void 0 ? void 0 : a.getTracer(r, t, n);
  }
}
var De;
(function(e) {
  e[e.UNSET = 0] = "UNSET", e[e.OK = 1] = "OK", e[e.ERROR = 2] = "ERROR";
})(De || (De = {}));
const Ke = "trace";
class ut {
  /** Empty private constructor prevents end users from constructing a new instance of the API */
  constructor() {
    this._proxyTracerProvider = new At(), this.wrapSpanContext = Vs, this.isSpanContextValid = Xt, this.deleteSpan = Ps, this.getSpan = ct, this.getActiveSpan = Ms, this.getSpanContext = Ht, this.setSpan = dt, this.setSpanContext = Is;
  }
  /** Get the singleton instance of the Trace API */
  static getInstance() {
    return this._instance || (this._instance = new ut()), this._instance;
  }
  /**
   * Set the current global tracer.
   *
   * @returns true if the tracer provider was successfully registered, else false
   */
  setGlobalTracerProvider(r) {
    const t = ot(Ke, this._proxyTracerProvider, we.instance());
    return t && this._proxyTracerProvider.setDelegate(r), t;
  }
  /**
   * Returns the global tracer provider.
   */
  getTracerProvider() {
    return Oe(Ke) || this._proxyTracerProvider;
  }
  /**
   * Returns a tracer from the global tracer provider.
   */
  getTracer(r, t) {
    return this.getTracerProvider().getTracer(r, t);
  }
  /** Remove the global tracer provider */
  disable() {
    it(Ke, we.instance()), this._proxyTracerProvider = new At();
  }
}
const qs = ut.getInstance(), Gs = Ze("SERVICE_NAME", "yes-links-ui") || "yes-links-ui";
let Xe = null;
const Hs = () => (Xe || (Xe = qs.getTracer(Gs)), Xe), Zt = async (e, r, t) => Hs().startActiveSpan(e, async (a) => {
  try {
    Object.entries(r).forEach(([c, h]) => {
      a.setAttribute(c, h);
    });
    const i = await t(a);
    return a.setStatus({ code: De.OK }), i;
  } catch (i) {
    throw a.setStatus({
      code: De.ERROR,
      message: i.message
    }), a.recordException(i), i;
  } finally {
    a.end();
  }
}), aa = () => ({
  error: (a) => {
    const i = a.title || "Error de Sistema";
    ne.custom((c) => /* @__PURE__ */ s.jsx(
      Ie,
      {
        type: "error",
        title: i,
        message: a.message,
        remediation: a.remediation,
        action: a.onRetry ? {
          label: "Reintentar",
          onClick: async () => {
            await Zt("notification_retry", {
              title: i,
              message: a.message
            }, async () => {
              Ve.info({ event: "notification_retry_clicked" }, `Retry clicked for: ${i}`), a.onRetry?.();
            }), ne.dismiss(c);
          }
        } : void 0,
        onDismiss: () => ne.dismiss(c)
      }
    ), { duration: 8e3 });
  },
  success: (a, i = "Operación Exitosa") => {
    ne.custom((c) => /* @__PURE__ */ s.jsx(
      Ie,
      {
        type: "success",
        title: i,
        message: a,
        onDismiss: () => ne.dismiss(c)
      }
    ), { duration: 4e3 });
  },
  info: (a, i = "Información") => {
    ne.custom((c) => /* @__PURE__ */ s.jsx(
      Ie,
      {
        type: "info",
        title: i,
        message: a,
        onDismiss: () => ne.dismiss(c)
      }
    ), { duration: 4e3 });
  },
  progress: (a, i, c) => ne.custom((h) => /* @__PURE__ */ s.jsx(
    Ie,
    {
      type: "info",
      title: a,
      message: i,
      progress: c
    }
  ), { id: `progress-${a}`, duration: 1 / 0 }),
  dismiss: (a) => ne.dismiss(a)
}), Ks = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), na = (e = {}) => {
  const [r, t] = A([]), [n, a] = A("idle"), [i, c] = A(null), h = tt(null), f = e.limit ?? 20, u = e.tags, d = e.campaign, p = e.search, y = rt(async () => {
    h.current && h.current.abort();
    const m = new AbortController();
    h.current = m, a("loading"), c(null), await Zt("useLinks.fetch", {
      tags: u || "none",
      campaign: d || "none",
      limit: f
    }, async () => {
      try {
        const _ = new URL("/api/v1/links", typeof window < "u" ? window.location.origin : "http://localhost");
        _.searchParams.set("limit", f.toString()), u && _.searchParams.set("tags", u), d && _.searchParams.set("campaign", d), p && _.searchParams.set("search", p);
        const k = Ks(), I = await fetch(_.toString(), {
          signal: m.signal,
          headers: {
            "x-request-id": k,
            "Content-Type": "application/json"
          }
        });
        if (!I.ok)
          throw new Error(`Failed to fetch links: ${I.status}`);
        const O = await I.json();
        m.signal.aborted || (t(O.items || []), a("success"));
      } catch (_) {
        if (_.name === "AbortError")
          return;
        a("error"), c(_);
      }
    });
  }, [u, d, p, f]);
  return ue(() => (y(), () => {
    h.current && h.current.abort();
  }), [y]), { links: r, state: n, error: i, mutate: y };
};
export {
  ra as ActiveLinksPage,
  Wt as CreateLinkOverlay,
  Dt as FilterBar,
  sa as GlobalStatsPage,
  Yt as KPIStats,
  ds as LinkCard,
  Bt as LinkList,
  Ut as PerformanceTrends,
  Pt as YesLinksContext,
  ta as YesLinksDashboard,
  Qs as YesLinksProvider,
  at as YesLinksShell,
  ur as injectTheme,
  na as useLinks,
  aa as useNotification,
  ea as useYesLinks
};
