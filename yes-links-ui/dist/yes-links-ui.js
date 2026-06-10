import me, { createContext as Ot, useRef as tt, useEffect as be, useContext as Lt, forwardRef as zt, createElement as Je, useState as O, useMemo as Mt, useCallback as Qt } from "react";
import { Sidebar as er, Input as Fe, Modal as tr, Button as ft, Toolbar as rr, KPICard as Me, Badge as sr, ActionMenu as ar, Card as pt, Skeleton as nr, EmptyState as or, Widget as ht, Toast as ir } from "@yesbpo/ui";
import "react-dom";
function lr(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Pe = { exports: {} }, _e = {};
var gt;
function cr() {
  if (gt) return _e;
  gt = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), s = /* @__PURE__ */ Symbol.for("react.fragment");
  function e(o, a, i) {
    var c = null;
    if (i !== void 0 && (c = "" + i), a.key !== void 0 && (c = "" + a.key), "key" in a) {
      i = {};
      for (var h in a)
        h !== "key" && (i[h] = a[h]);
    } else i = a;
    return a = i.ref, {
      $$typeof: t,
      type: o,
      key: c,
      ref: a !== void 0 ? a : null,
      props: i
    };
  }
  return _e.Fragment = s, _e.jsx = e, _e.jsxs = e, _e;
}
var Ee = {};
var mt;
function dr() {
  return mt || (mt = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(n) {
      if (n == null) return null;
      if (typeof n == "function")
        return n.$$typeof === v ? null : n.displayName || n.name || null;
      if (typeof n == "string") return n;
      switch (n) {
        case X:
          return "Fragment";
        case Q:
          return "Portal";
        case J:
          return "Profiler";
        case L:
          return "StrictMode";
        case fe:
          return "Suspense";
        case oe:
          return "SuspenseList";
      }
      if (typeof n == "object")
        switch (typeof n.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), n.$$typeof) {
          case ue:
            return (n.displayName || "Context") + ".Provider";
          case G:
            return (n._context.displayName || "Context") + ".Consumer";
          case te:
            var b = n.render;
            return n = n.displayName, n || (n = b.displayName || b.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
          case re:
            return b = n.displayName || null, b !== null ? b : t(n.type) || "Memo";
          case ee:
            b = n._payload, n = n._init;
            try {
              return t(n(b));
            } catch {
            }
        }
      return null;
    }
    function s(n) {
      return "" + n;
    }
    function e(n) {
      try {
        s(n);
        var b = !1;
      } catch {
        b = !0;
      }
      if (b) {
        b = console;
        var w = b.error, A = typeof Symbol == "function" && Symbol.toStringTag && n[Symbol.toStringTag] || n.constructor.name || "Object";
        return w.call(
          b,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          A
        ), s(n);
      }
    }
    function o() {
    }
    function a() {
      if (F === 0) {
        x = console.log, S = console.info, R = console.warn, V = console.error, pe = console.group, ke = console.groupCollapsed, B = console.groupEnd;
        var n = {
          configurable: !0,
          enumerable: !0,
          value: o,
          writable: !0
        };
        Object.defineProperties(console, {
          info: n,
          log: n,
          warn: n,
          error: n,
          group: n,
          groupCollapsed: n,
          groupEnd: n
        });
      }
      F++;
    }
    function i() {
      if (F--, F === 0) {
        var n = { configurable: !0, enumerable: !0, writable: !0 };
        Object.defineProperties(console, {
          log: M({}, n, { value: x }),
          info: M({}, n, { value: S }),
          warn: M({}, n, { value: R }),
          error: M({}, n, { value: V }),
          group: M({}, n, { value: pe }),
          groupCollapsed: M({}, n, { value: ke }),
          groupEnd: M({}, n, { value: B })
        });
      }
      0 > F && console.error(
        "disabledDepth fell below zero. This is a bug in React. Please file an issue."
      );
    }
    function c(n) {
      if (H === void 0)
        try {
          throw Error();
        } catch (w) {
          var b = w.stack.trim().match(/\n( *(at )?)/);
          H = b && b[1] || "", ie = -1 < w.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < w.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + H + n + ie;
    }
    function h(n, b) {
      if (!n || ve) return "";
      var w = le.get(n);
      if (w !== void 0) return w;
      ve = !0, w = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
      var A = null;
      A = j.H, j.H = null, a();
      try {
        var U = {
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
                  Reflect.construct(n, [], de);
                } else {
                  try {
                    de.call();
                  } catch (ae) {
                    ze = ae;
                  }
                  n.call(de.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (ae) {
                  ze = ae;
                }
                (de = n()) && typeof de.catch == "function" && de.catch(function() {
                });
              }
            } catch (ae) {
              if (ae && ze && typeof ae.stack == "string")
                return [ae.stack, ze.stack];
            }
            return [null, null];
          }
        };
        U.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var W = Object.getOwnPropertyDescriptor(
          U.DetermineComponentFrameRoot,
          "name"
        );
        W && W.configurable && Object.defineProperty(
          U.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var C = U.DetermineComponentFrameRoot(), se = C[0], xe = C[1];
        if (se && xe) {
          var q = se.split(`
`), ge = xe.split(`
`);
          for (C = W = 0; W < q.length && !q[W].includes(
            "DetermineComponentFrameRoot"
          ); )
            W++;
          for (; C < ge.length && !ge[C].includes(
            "DetermineComponentFrameRoot"
          ); )
            C++;
          if (W === q.length || C === ge.length)
            for (W = q.length - 1, C = ge.length - 1; 1 <= W && 0 <= C && q[W] !== ge[C]; )
              C--;
          for (; 1 <= W && 0 <= C; W--, C--)
            if (q[W] !== ge[C]) {
              if (W !== 1 || C !== 1)
                do
                  if (W--, C--, 0 > C || q[W] !== ge[C]) {
                    var Se = `
` + q[W].replace(
                      " at new ",
                      " at "
                    );
                    return n.displayName && Se.includes("<anonymous>") && (Se = Se.replace("<anonymous>", n.displayName)), typeof n == "function" && le.set(n, Se), Se;
                  }
                while (1 <= W && 0 <= C);
              break;
            }
        }
      } finally {
        ve = !1, j.H = A, i(), Error.prepareStackTrace = w;
      }
      return q = (q = n ? n.displayName || n.name : "") ? c(q) : "", typeof n == "function" && le.set(n, q), q;
    }
    function f(n) {
      if (n == null) return "";
      if (typeof n == "function") {
        var b = n.prototype;
        return h(
          n,
          !(!b || !b.isReactComponent)
        );
      }
      if (typeof n == "string") return c(n);
      switch (n) {
        case fe:
          return c("Suspense");
        case oe:
          return c("SuspenseList");
      }
      if (typeof n == "object")
        switch (n.$$typeof) {
          case te:
            return n = h(n.render, !1), n;
          case re:
            return f(n.type);
          case ee:
            b = n._payload, n = n._init;
            try {
              return f(n(b));
            } catch {
            }
        }
      return "";
    }
    function u() {
      var n = j.A;
      return n === null ? null : n.getOwner();
    }
    function d(n) {
      if (E.call(n, "key")) {
        var b = Object.getOwnPropertyDescriptor(n, "key").get;
        if (b && b.isReactWarning) return !1;
      }
      return n.key !== void 0;
    }
    function p(n, b) {
      function w() {
        je || (je = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          b
        ));
      }
      w.isReactWarning = !0, Object.defineProperty(n, "key", {
        get: w,
        configurable: !0
      });
    }
    function m() {
      var n = t(this.type);
      return ce[n] || (ce[n] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), n = this.props.ref, n !== void 0 ? n : null;
    }
    function y(n, b, w, A, U, W) {
      return w = W.ref, n = {
        $$typeof: $,
        type: n,
        key: b,
        props: W,
        _owner: U
      }, (w !== void 0 ? w : null) !== null ? Object.defineProperty(n, "ref", {
        enumerable: !1,
        get: m
      }) : Object.defineProperty(n, "ref", { enumerable: !1, value: null }), n._store = {}, Object.defineProperty(n._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(n, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.freeze && (Object.freeze(n.props), Object.freeze(n)), n;
    }
    function _(n, b, w, A, U, W) {
      if (typeof n == "string" || typeof n == "function" || n === X || n === J || n === L || n === fe || n === oe || n === l || typeof n == "object" && n !== null && (n.$$typeof === ee || n.$$typeof === re || n.$$typeof === ue || n.$$typeof === G || n.$$typeof === te || n.$$typeof === Y || n.getModuleId !== void 0)) {
        var C = b.children;
        if (C !== void 0)
          if (A)
            if (N(C)) {
              for (A = 0; A < C.length; A++)
                k(C[A], n);
              Object.freeze && Object.freeze(C);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else k(C, n);
      } else
        C = "", (n === void 0 || typeof n == "object" && n !== null && Object.keys(n).length === 0) && (C += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), n === null ? A = "null" : N(n) ? A = "array" : n !== void 0 && n.$$typeof === $ ? (A = "<" + (t(n.type) || "Unknown") + " />", C = " Did you accidentally export a JSX literal instead of a component?") : A = typeof n, console.error(
          "React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s",
          A,
          C
        );
      if (E.call(b, "key")) {
        C = t(n);
        var se = Object.keys(b).filter(function(q) {
          return q !== "key";
        });
        A = 0 < se.length ? "{key: someKey, " + se.join(": ..., ") + ": ...}" : "{key: someKey}", he[C + A] || (se = 0 < se.length ? "{" + se.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          A,
          C,
          se,
          C
        ), he[C + A] = !0);
      }
      if (C = null, w !== void 0 && (e(w), C = "" + w), d(b) && (e(b.key), C = "" + b.key), "key" in b) {
        w = {};
        for (var xe in b)
          xe !== "key" && (w[xe] = b[xe]);
      } else w = b;
      return C && p(
        w,
        typeof n == "function" ? n.displayName || n.name || "Unknown" : n
      ), y(n, C, W, U, u(), w);
    }
    function k(n, b) {
      if (typeof n == "object" && n && n.$$typeof !== Le) {
        if (N(n))
          for (var w = 0; w < n.length; w++) {
            var A = n[w];
            P(A) && T(A, b);
          }
        else if (P(n))
          n._store && (n._store.validated = 1);
        else if (n === null || typeof n != "object" ? w = null : (w = g && n[g] || n["@@iterator"], w = typeof w == "function" ? w : null), typeof w == "function" && w !== n.entries && (w = w.call(n), w !== n))
          for (; !(n = w.next()).done; )
            P(n.value) && T(n.value, b);
      }
    }
    function P(n) {
      return typeof n == "object" && n !== null && n.$$typeof === $;
    }
    function T(n, b) {
      if (n._store && !n._store.validated && n.key == null && (n._store.validated = 1, b = I(b), !ut[b])) {
        ut[b] = !0;
        var w = "";
        n && n._owner != null && n._owner !== u() && (w = null, typeof n._owner.tag == "number" ? w = t(n._owner.type) : typeof n._owner.name == "string" && (w = n._owner.name), w = " It was passed a child from " + w + ".");
        var A = j.getCurrentStack;
        j.getCurrentStack = function() {
          var U = f(n.type);
          return A && (U += A() || ""), U;
        }, console.error(
          'Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.',
          b,
          w
        ), j.getCurrentStack = A;
      }
    }
    function I(n) {
      var b = "", w = u();
      return w && (w = t(w.type)) && (b = `

Check the render method of \`` + w + "`."), b || (n = t(n)) && (b = `

Check the top-level render call using <` + n + ">."), b;
    }
    var z = me, $ = /* @__PURE__ */ Symbol.for("react.transitional.element"), Q = /* @__PURE__ */ Symbol.for("react.portal"), X = /* @__PURE__ */ Symbol.for("react.fragment"), L = /* @__PURE__ */ Symbol.for("react.strict_mode"), J = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.consumer"), ue = /* @__PURE__ */ Symbol.for("react.context"), te = /* @__PURE__ */ Symbol.for("react.forward_ref"), fe = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), re = /* @__PURE__ */ Symbol.for("react.memo"), ee = /* @__PURE__ */ Symbol.for("react.lazy"), l = /* @__PURE__ */ Symbol.for("react.offscreen"), g = Symbol.iterator, v = /* @__PURE__ */ Symbol.for("react.client.reference"), j = z.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = Object.prototype.hasOwnProperty, M = Object.assign, Y = /* @__PURE__ */ Symbol.for("react.client.reference"), N = Array.isArray, F = 0, x, S, R, V, pe, ke, B;
    o.__reactDisabledLog = !0;
    var H, ie, ve = !1, le = new (typeof WeakMap == "function" ? WeakMap : Map)(), Le = /* @__PURE__ */ Symbol.for("react.client.reference"), je, ce = {}, he = {}, ut = {};
    Ee.Fragment = X, Ee.jsx = function(n, b, w, A, U) {
      return _(n, b, w, !1, A, U);
    }, Ee.jsxs = function(n, b, w, A, U) {
      return _(n, b, w, !0, A, U);
    };
  })()), Ee;
}
var yt;
function ur() {
  return yt || (yt = 1, process.env.NODE_ENV === "production" ? Pe.exports = cr() : Pe.exports = dr()), Pe.exports;
}
var r = ur();
const fr = (t, s) => {
  if (!t) return;
  const e = s ?? (typeof document < "u" ? document.querySelector(".yes-link-root") ?? document.documentElement : null);
  if (!e) return;
  const o = (a, i) => e.style.setProperty(a, i);
  if (t.colors) {
    const a = t.colors;
    a.primary && o("--yl-primary", a.primary), a.primaryForeground && o("--yl-primary-foreground", a.primaryForeground), a.secondary && o("--yl-secondary", a.secondary), a.secondaryForeground && o("--yl-secondary-foreground", a.secondaryForeground), a.background && (o("--background", a.background), o("--yl-background", a.background)), a.foreground && (o("--foreground", a.foreground), o("--yl-foreground", a.foreground)), a.muted && o("--yl-muted", a.muted), a.mutedForeground && o("--yl-muted-foreground", a.mutedForeground), a.accent && o("--yl-accent", a.accent), a.accentForeground && o("--yl-accent-foreground", a.accentForeground), a.destructive && o("--yl-destructive", a.destructive), a.warning && o("--yl-warning", a.warning), a.info && o("--yl-info", a.info), a.border && o("--yl-border", a.border);
  }
  if (t.radius && o("--yl-radius", t.radius), t.spacing) {
    const a = t.spacing;
    a.unit && o("--yl-spacing-unit", a.unit), a.container && o("--yl-spacing-container", a.container);
  }
  if (t.typography) {
    const a = t.typography;
    a.sans && o("--font-yl-sans", a.sans), a.baseSize && o("--yl-font-size-base", a.baseSize), a.headingWeight && o("--yl-font-weight-bold", a.headingWeight);
  }
}, pr = {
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
}, Pt = Ot(null), ea = ({ token: t, theme: s = "corporate", children: e }) => {
  const o = tt(null);
  return be(() => {
    if (o.current)
      try {
        const a = typeof s == "string" ? pr[s] : s;
        a && fr(a, o.current);
      } catch (a) {
        console.error("Failed to inject theme:", a);
      }
  }, [s]), /* @__PURE__ */ r.jsx(Pt.Provider, { value: { token: t, theme: s }, children: /* @__PURE__ */ r.jsx("div", { ref: o, className: "yes-link-root", children: e }) });
}, ta = () => {
  const t = Lt(Pt);
  if (!t)
    throw new Error("useYesLinks must be used within a YesLinksProvider");
  return t;
};
const It = (...t) => t.filter((s, e, o) => !!s && s.trim() !== "" && o.indexOf(s) === e).join(" ").trim();
const hr = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const gr = (t) => t.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (s, e, o) => o ? o.toUpperCase() : e.toLowerCase()
);
const vt = (t) => {
  const s = gr(t);
  return s.charAt(0).toUpperCase() + s.slice(1);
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
const mr = (t) => {
  for (const s in t)
    if (s.startsWith("aria-") || s === "role" || s === "title")
      return !0;
  return !1;
}, yr = Ot({}), vr = () => Lt(yr), xr = zt(
  ({ color: t, size: s, strokeWidth: e, absoluteStrokeWidth: o, className: a = "", children: i, iconNode: c, ...h }, f) => {
    const {
      size: u = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: p = !1,
      color: m = "currentColor",
      className: y = ""
    } = vr() ?? {}, _ = o ?? p ? Number(e ?? d) * 24 / Number(s ?? u) : e ?? d;
    return Je(
      "svg",
      {
        ref: f,
        ...Ue,
        width: s ?? u ?? Ue.width,
        height: s ?? u ?? Ue.height,
        stroke: t ?? m,
        strokeWidth: _,
        className: It("lucide", y, a),
        ...!i && !mr(h) && { "aria-hidden": "true" },
        ...h
      },
      [
        ...c.map(([k, P]) => Je(k, P)),
        ...Array.isArray(i) ? i : [i]
      ]
    );
  }
);
const D = (t, s) => {
  const e = zt(
    ({ className: o, ...a }, i) => Je(xr, {
      ref: i,
      iconNode: s,
      className: It(
        `lucide-${hr(vt(t))}`,
        `lucide-${t}`,
        o
      ),
      ...a
    })
  );
  return e.displayName = vt(t), e;
};
const br = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
], rt = D("chart-column", br);
const wr = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], xt = D("check", wr);
const kr = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], jr = D("circle-alert", kr);
const Sr = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
], _r = D("circle-plus", Sr);
const Er = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], bt = D("copy", Er);
const Cr = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
], $t = D("download", Cr);
const Nr = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
], Tr = D("external-link", Nr);
const Rr = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
], Ar = D("funnel", Rr);
const Or = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
], Lr = D("layout-grid", Or);
const zr = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
], Ye = D("link-2", zr);
const Mr = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], Pr = D("list", Mr);
const Ir = [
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
], $r = D("mouse-pointer-click", Ir);
const Fr = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], Vr = D("pencil", Fr);
const Wr = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Ft = D("plus", Wr);
const Dr = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Vt = D("refresh-cw", Dr);
const Yr = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
], Br = D("tag", Yr);
const Ur = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
], qr = D("target", Ur);
const Gr = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], Hr = D("trash-2", Gr);
const Kr = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
], Xr = D("trending-up", Kr);
const Jr = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Zr = D("x", Jr), Qr = [
  {
    key: "links",
    label: "Enlaces Activos",
    icon: Ye
  },
  {
    key: "stats",
    label: "Estadísticas Globales",
    icon: rt
  }
], es = {
  name: "YES Links",
  role: "Precision SDK"
}, st = ({
  activeTab: t,
  onNavigate: s = () => {
  },
  children: e
}) => {
  const o = t === "stats" ? "stats" : "links";
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      className: "yes-link-root",
      style: {
        display: "flex",
        minHeight: "100vh",
        background: "var(--yl-bg, var(--yes-color-bg))"
      },
      children: [
        /* @__PURE__ */ r.jsx(
          er,
          {
            product: "YES Links",
            navItems: Qr,
            activeKey: o,
            onNavigate: s,
            user: es,
            onLogout: () => {
            },
            "data-testid": "yes-links-sidebar"
          }
        ),
        /* @__PURE__ */ r.jsx(
          "main",
          {
            style: {
              flex: 1,
              overflowY: "auto",
              padding: "var(--yes-space-6, 24px)"
            },
            children: e
          }
        )
      ]
    }
  );
};
function ts({
  tags: t,
  onTagAdd: s,
  onTagRemove: e,
  placeholder: o = "Añadir etiqueta...",
  disabled: a = !1
}) {
  const [i, c] = O("");
  function h(d) {
    const p = d.trim();
    p && s(p), c("");
  }
  function f(d) {
    d.key === "Enter" && (d.preventDefault(), h(i));
  }
  function u(d) {
    const p = d.target.value;
    p.endsWith(",") ? h(p.slice(0, -1)) : c(p);
  }
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--yes-space-2)"
      },
      children: [
        t.length > 0 && /* @__PURE__ */ r.jsx(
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
            children: t.map((d) => /* @__PURE__ */ r.jsxs(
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
                  /* @__PURE__ */ r.jsx("span", { children: d }),
                  /* @__PURE__ */ r.jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": `eliminar ${d}`,
                      disabled: a,
                      onClick: () => e(d),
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
        /* @__PURE__ */ r.jsx(
          Fe,
          {
            label: "Etiquetas",
            hideLabel: !0,
            placeholder: o,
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
  isOpen: t,
  onClose: s,
  onSubmit: e
}) => {
  const [o, a] = O(""), [i, c] = O(""), [h, f] = O(""), [u, d] = O([]), [p, m] = O(!1);
  function y(T) {
    d((I) => I.includes(T) ? I : [...I, T]);
  }
  function _(T) {
    d((I) => I.filter((z) => z !== T));
  }
  async function k(T) {
    T.preventDefault(), m(!0);
    try {
      await (e ? e({
        target_url: o,
        short_code: i || void 0,
        campaign: h || void 0,
        tags: u
      }) : new Promise((I) => setTimeout(I, 500))), s();
    } finally {
      m(!1);
    }
  }
  const P = /* @__PURE__ */ r.jsx(
    ft,
    {
      type: "button",
      tone: "secondary",
      disabled: p,
      onClick: s,
      children: "Cancelar"
    }
  );
  return /* @__PURE__ */ r.jsx(
    tr,
    {
      open: t,
      onClose: s,
      title: "Crear Enlace Nuevo",
      size: "md",
      footer: P,
      children: /* @__PURE__ */ r.jsxs(
        "form",
        {
          onSubmit: k,
          style: { display: "flex", flexDirection: "column", gap: "var(--yes-space-4)" },
          children: [
            /* @__PURE__ */ r.jsx(
              Fe,
              {
                label: "URL de Destino",
                name: "target_url",
                type: "url",
                placeholder: "https://ejemplo.com/pagina-destino",
                value: o,
                onChange: (T) => a(T.target.value),
                disabled: p,
                required: !0,
                hint: "Ingresa la URL completa a la que apuntará el enlace corto"
              }
            ),
            /* @__PURE__ */ r.jsx(
              Fe,
              {
                label: "Código Corto",
                name: "short_code",
                placeholder: "mi-enlace (opcional — se genera automáticamente)",
                value: i,
                onChange: (T) => c(T.target.value),
                disabled: p,
                hint: "Opcional — se generará automáticamente si se deja vacío"
              }
            ),
            /* @__PURE__ */ r.jsx(
              Fe,
              {
                label: "Campaña",
                name: "campaign",
                placeholder: "Ej: Q1 2024 Marketing / Lanzamiento Producto",
                value: h,
                onChange: (T) => f(T.target.value),
                disabled: p
              }
            ),
            /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "4px" }, children: [
              /* @__PURE__ */ r.jsx(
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
              /* @__PURE__ */ r.jsx(
                ts,
                {
                  tags: u,
                  onTagAdd: y,
                  onTagRemove: _,
                  placeholder: "Añadir etiqueta...",
                  disabled: p
                }
              )
            ] }),
            /* @__PURE__ */ r.jsx("div", { style: { display: "flex", justifyContent: "flex-end", gap: "var(--yes-space-2)", paddingTop: "var(--yes-space-4)" }, children: /* @__PURE__ */ r.jsx(ft, { type: "submit", tone: "primary", disabled: p, isLoading: p, children: p ? "Creando..." : "Crear Enlace" }) })
          ]
        }
      )
    }
  );
}, Dt = ({
  campaigns: t,
  tags: s,
  onFilterChange: e,
  viewMode: o = "list",
  onViewModeChange: a,
  onCreateClick: i,
  showTagsFilter: c = !0,
  showCampaignFilter: h = !0
}) => {
  const [f, u] = O(""), [d, p] = O(""), [m, y] = O([]), [_, k] = O(!1), [P, T] = O(!1), I = tt(!0);
  be(() => {
    if (I.current) {
      I.current = !1;
      return;
    }
    const L = setTimeout(() => {
      e({
        search: f,
        campaign: d,
        tags: m.join(",")
      });
    }, 500);
    return () => clearTimeout(L);
  }, [f, d, m, e]);
  const z = (L) => {
    y(
      (J) => J.includes(L) ? J.filter((G) => G !== L) : [...J, L]
    );
  }, $ = () => {
    u(""), p(""), y([]);
  }, Q = f || d || m.length > 0, X = /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "var(--yes-space-2)", flexWrap: "wrap" }, children: [
    c && /* @__PURE__ */ r.jsxs("div", { style: { position: "relative" }, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            k(!_), T(!1);
          },
          "aria-expanded": _,
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--yes-space-1)",
            height: "var(--yes-size-height-sm)",
            padding: "0 var(--yes-space-3)",
            borderRadius: "var(--yes-radius-btn)",
            border: m.length > 0 ? "1px solid var(--yes-color-primary)" : "1px solid var(--yes-color-border)",
            background: "var(--yes-color-surface)",
            fontFamily: "var(--yes-font-sans)",
            fontSize: "var(--yes-text-sm)",
            fontWeight: 600,
            color: m.length > 0 ? "var(--yes-color-primary)" : "var(--yes-color-text)",
            cursor: "pointer",
            whiteSpace: "nowrap"
          },
          children: [
            /* @__PURE__ */ r.jsx(Br, { size: 14 }),
            /* @__PURE__ */ r.jsx("span", { children: "Tags" }),
            m.length > 0 && /* @__PURE__ */ r.jsx(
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
                children: m.length
              }
            )
          ]
        }
      ),
      _ && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(
          "div",
          {
            style: { position: "fixed", inset: 0, zIndex: 40 },
            onClick: () => k(!1)
          }
        ),
        /* @__PURE__ */ r.jsxs(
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
              /* @__PURE__ */ r.jsx(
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
              s.map((L) => /* @__PURE__ */ r.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => z(L),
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
                    m.includes(L) && /* @__PURE__ */ r.jsx("span", { style: { color: "var(--yes-color-primary)", fontSize: "var(--yes-text-xs)" }, children: "✓" })
                  ]
                },
                L
              )),
              m.length > 0 && /* @__PURE__ */ r.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => y([]),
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
    h && /* @__PURE__ */ r.jsxs("div", { style: { position: "relative" }, children: [
      /* @__PURE__ */ r.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            T(!P), k(!1);
          },
          "aria-expanded": P,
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
            /* @__PURE__ */ r.jsx(Ar, { size: 14 }),
            /* @__PURE__ */ r.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: d || "Campaña" })
          ]
        }
      ),
      P && /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
        /* @__PURE__ */ r.jsx(
          "div",
          {
            style: { position: "fixed", inset: 0, zIndex: 40 },
            onClick: () => T(!1)
          }
        ),
        /* @__PURE__ */ r.jsxs(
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
              /* @__PURE__ */ r.jsx(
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
              t.map((L) => /* @__PURE__ */ r.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    p(d === L ? "" : L), T(!1);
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
                    /* @__PURE__ */ r.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: L }),
                    d === L && /* @__PURE__ */ r.jsx("span", { style: { color: "var(--yes-color-primary)", fontSize: "var(--yes-text-xs)", flexShrink: 0 }, children: "✓" })
                  ]
                },
                L
              ))
            ]
          }
        )
      ] })
    ] }),
    Q && /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        onClick: $,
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
          /* @__PURE__ */ r.jsx(Zr, { size: 12 }),
          "Limpiar"
        ]
      }
    ),
    a && /* @__PURE__ */ r.jsxs(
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
          /* @__PURE__ */ r.jsx(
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
                background: o === "list" ? "var(--yes-color-primary)" : "transparent",
                color: o === "list" ? "var(--yes-primitive-white)" : "var(--yes-color-text-muted)",
                transition: "background 150ms, color 150ms"
              },
              children: /* @__PURE__ */ r.jsx(Pr, { size: 14 })
            }
          ),
          /* @__PURE__ */ r.jsx(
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
                background: o === "grid" ? "var(--yes-color-primary)" : "transparent",
                color: o === "grid" ? "var(--yes-primitive-white)" : "var(--yes-color-text-muted)",
                transition: "background 150ms, color 150ms"
              },
              children: /* @__PURE__ */ r.jsx(Lr, { size: 14 })
            }
          )
        ]
      }
    ),
    i && /* @__PURE__ */ r.jsxs(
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
          /* @__PURE__ */ r.jsx("span", { style: { fontSize: "var(--yes-text-base)", lineHeight: 1 }, children: "+" }),
          /* @__PURE__ */ r.jsx("span", { children: "Crear" })
        ]
      }
    )
  ] });
  return /* @__PURE__ */ r.jsx("div", { className: "yes-link-root", children: /* @__PURE__ */ r.jsx(
    rr,
    {
      value: f,
      onChange: u,
      searchPlaceholder: "Buscar enlaces, URLs, campañas...",
      actions: X
    }
  ) });
}, at = {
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
function wt(t) {
  if (t !== void 0)
    return t >= 0 ? `+${t}%` : `${t}%`;
}
const Yt = ({ state: t, data: s, error: e }) => {
  const o = at.analytics;
  return t === "loading" ? /* @__PURE__ */ r.jsx("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4", children: [1, 2, 3, 4].map((a) => /* @__PURE__ */ r.jsx(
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
  )) }) : t === "error" ? /* @__PURE__ */ r.jsxs(
    "div",
    {
      className: "yes-link-root flex items-center gap-3 p-6",
      style: {
        borderRadius: "var(--yes-radius-xl)",
        background: "var(--yl-error-light)",
        border: "1px solid color-mix(in srgb, var(--yl-error) 18%, white)"
      },
      children: [
        /* @__PURE__ */ r.jsx(jr, { className: "h-5 w-5 text-[var(--yl-error)]" }),
        /* @__PURE__ */ r.jsx("p", { className: "text-sm font-medium text-[var(--yl-error)]", children: e || o.failed })
      ]
    }
  ) : /* @__PURE__ */ r.jsxs("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4", children: [
    /* @__PURE__ */ r.jsx(
      Me,
      {
        label: "TOTAL CLICKS",
        value: s?.total_clicks.toLocaleString() ?? "0",
        icon: $r,
        delta: wt(s?.trends?.clicks),
        deltaLabel: "últimos 30 días"
      }
    ),
    /* @__PURE__ */ r.jsx(
      Me,
      {
        label: "TOTAL LINKS",
        value: s?.total_links.toLocaleString() ?? "0",
        icon: Ye
      }
    ),
    /* @__PURE__ */ r.jsx(
      Me,
      {
        label: "ACTIVE LINKS",
        value: s?.active_links.toLocaleString() ?? "0",
        icon: qr
      }
    ),
    /* @__PURE__ */ r.jsx(
      Me,
      {
        label: "CTR",
        value: `${s?.ctr ?? 0}%`,
        icon: Xr,
        delta: wt(s?.trends?.ctr),
        deltaLabel: "promedio"
      }
    )
  ] });
};
var Ce = { exports: {} }, qe, kt;
function rs() {
  if (kt) return qe;
  kt = 1;
  function t(e) {
    try {
      return JSON.stringify(e);
    } catch {
      return '"[Circular]"';
    }
  }
  qe = s;
  function s(e, o, a) {
    var i = a && a.stringify || t, c = 1;
    if (typeof e == "object" && e !== null) {
      var h = o.length + c;
      if (h === 1) return e;
      var f = new Array(h);
      f[0] = i(e);
      for (var u = 1; u < h; u++)
        f[u] = i(o[u]);
      return f.join(" ");
    }
    if (typeof e != "string")
      return e;
    var d = o.length;
    if (d === 0) return e;
    for (var p = "", m = 1 - c, y = -1, _ = e && e.length || 0, k = 0; k < _; ) {
      if (e.charCodeAt(k) === 37 && k + 1 < _) {
        switch (y = y > -1 ? y : 0, e.charCodeAt(k + 1)) {
          case 100:
          // 'd'
          case 102:
            if (m >= d || o[m] == null) break;
            y < k && (p += e.slice(y, k)), p += Number(o[m]), y = k + 2, k++;
            break;
          case 105:
            if (m >= d || o[m] == null) break;
            y < k && (p += e.slice(y, k)), p += Math.floor(Number(o[m])), y = k + 2, k++;
            break;
          case 79:
          // 'O'
          case 111:
          // 'o'
          case 106:
            if (m >= d || o[m] === void 0) break;
            y < k && (p += e.slice(y, k));
            var P = typeof o[m];
            if (P === "string") {
              p += "'" + o[m] + "'", y = k + 2, k++;
              break;
            }
            if (P === "function") {
              p += o[m].name || "<anonymous>", y = k + 2, k++;
              break;
            }
            p += i(o[m]), y = k + 2, k++;
            break;
          case 115:
            if (m >= d)
              break;
            y < k && (p += e.slice(y, k)), p += String(o[m]), y = k + 2, k++;
            break;
          case 37:
            y < k && (p += e.slice(y, k)), p += "%", y = k + 2, k++, m--;
            break;
        }
        ++m;
      }
      ++k;
    }
    return y === -1 ? e : (y < _ && (p += e.slice(y)), p);
  }
  return qe;
}
var jt;
function ss() {
  if (jt) return Ce.exports;
  jt = 1;
  const t = rs();
  Ce.exports = d;
  const s = re().console || {}, e = {
    mapHttpRequest: L,
    mapHttpResponse: L,
    wrapRequestSerializer: J,
    wrapResponseSerializer: J,
    wrapErrorSerializer: J,
    req: L,
    res: L,
    err: Q,
    errWithCause: Q
  };
  function o(l, g) {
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
    g.forEach((E) => {
      j[E] = v[E] ? v[E] : s[E] || s[c[E] || "log"] || G;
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
    const v = l.browser.write || s;
    l.browser.write && (l.browser.asObject = !0);
    const j = l.serializers || {}, E = u(l.browser.serialize, j);
    let M = l.browser.serialize;
    Array.isArray(l.browser.serialize) && l.browser.serialize.indexOf("!stdSerializers.err") > -1 && (M = !1);
    const Y = Object.keys(l.customLevels || {}), N = ["error", "fatal", "warn", "info", "debug", "trace"].concat(Y);
    typeof v == "function" && N.forEach(function(B) {
      v[B] = v;
    }), (l.enabled === !1 || l.browser.disabled) && (l.level = "silent");
    const F = l.level || "info", x = Object.create(v);
    x.log || (x.log = G), f(x, N, v), h({}, x), Object.defineProperty(x, "levelVal", {
      get: R
    }), Object.defineProperty(x, "level", {
      get: V,
      set: pe
    });
    const S = {
      transmit: g,
      serialize: E,
      asObject: l.browser.asObject,
      asObjectBindingsOnly: l.browser.asObjectBindingsOnly,
      formatters: l.browser.formatters,
      reportCaller: l.browser.reportCaller,
      levels: N,
      timestamp: X(l),
      messageKey: l.messageKey || "msg",
      onChild: l.onChild || G
    };
    x.levels = p(l), x.level = F, x.isLevelEnabled = function(B) {
      return this.levels.values[B] ? this.levels.values[B] >= this.levels.values[this.level] : !1;
    }, x.setMaxListeners = x.getMaxListeners = x.emit = x.addListener = x.on = x.prependListener = x.once = x.prependOnceListener = x.removeListener = x.removeAllListeners = x.listeners = x.listenerCount = x.eventNames = x.write = x.flush = G, x.serializers = j, x._serialize = E, x._stdErrSerialize = M, x.child = function(...B) {
      return ke.call(this, S, ...B);
    }, g && (x._logEvent = $());
    function R() {
      return o(this.level, this);
    }
    function V() {
      return this._level;
    }
    function pe(B) {
      if (B !== "silent" && !this.levels.values[B])
        throw Error("unknown level " + B);
      this._level = B, _(this, S, x, "error"), _(this, S, x, "fatal"), _(this, S, x, "warn"), _(this, S, x, "info"), _(this, S, x, "debug"), _(this, S, x, "trace"), Y.forEach((H) => {
        _(this, S, x, H);
      });
    }
    function ke(B, H, ie) {
      if (!H)
        throw new Error("missing bindings for child Pino");
      ie = ie || {}, E && H.serializers && (ie.serializers = H.serializers);
      const ve = ie.serializers;
      if (E && ve) {
        var le = Object.assign({}, j, ve), Le = l.browser.serialize === !0 ? Object.keys(le) : E;
        delete H.serializers, I([H], Le, le, this._stdErrSerialize);
      }
      function je(he) {
        this._childLevel = (he._childLevel | 0) + 1, this.bindings = H, le && (this.serializers = le, this._serialize = Le), g && (this._logEvent = $(
          [].concat(he._logEvent.bindings, H)
        ));
      }
      je.prototype = this;
      const ce = new je(this);
      return h(this, ce), ce.child = function(...he) {
        return ke.call(this, B, ...he);
      }, ce.level = ie.level || this.level, B.onChild(ce), ce;
    }
    return x;
  }
  function p(l) {
    const g = l.customLevels || {}, v = Object.assign({}, d.levels.values, g), j = Object.assign({}, d.levels.labels, m(g));
    return {
      values: v,
      labels: j
    };
  }
  function m(l) {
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
  }, d.stdSerializers = e, d.stdTimeFunctions = Object.assign({}, { nullTime: ue, epochTime: te, unixTime: fe, isoTime: oe });
  function y(l) {
    const g = [];
    l.bindings && g.push(l.bindings);
    let v = l[i];
    for (; v.parent; )
      v = v.parent, v.logger.bindings && g.push(v.logger.bindings);
    return g.reverse();
  }
  function _(l, g, v, j) {
    if (Object.defineProperty(l, j, {
      value: o(l.level, v) > o(j, v) ? G : v[a][j],
      writable: !0,
      enumerable: !0,
      configurable: !0
    }), l[j] === G) {
      if (!g.transmit) return;
      const M = g.transmit.level || l.level, Y = o(M, v);
      if (o(j, v) < Y) return;
    }
    l[j] = P(l, g, v, j);
    const E = y(l);
    E.length !== 0 && (l[j] = k(E, l[j]));
  }
  function k(l, g) {
    return function() {
      return g.apply(this, [...l, ...arguments]);
    };
  }
  function P(l, g, v, j) {
    return /* @__PURE__ */ (function(E) {
      return function() {
        const Y = g.timestamp(), N = new Array(arguments.length), F = Object.getPrototypeOf && Object.getPrototypeOf(this) === s ? s : this;
        for (var x = 0; x < N.length; x++) N[x] = arguments[x];
        var S = !1;
        if (g.serialize && (I(N, this._serialize, this.serializers, this._stdErrSerialize), S = !0), g.asObject || g.formatters) {
          const R = T(this, j, N, Y, g);
          if (g.reportCaller && R && R.length > 0 && R[0] && typeof R[0] == "object")
            try {
              const V = ee();
              V && (R[0].caller = V);
            } catch {
            }
          E.call(F, ...R);
        } else {
          if (g.reportCaller)
            try {
              const R = ee();
              R && N.push(R);
            } catch {
            }
          E.apply(F, N);
        }
        if (g.transmit) {
          const R = g.transmit.level || l._level, V = o(R, v), pe = o(j, v);
          if (pe < V) return;
          z(this, {
            ts: Y,
            methodLevel: j,
            methodValue: pe,
            transmitValue: v.levels.values[g.transmit.level || l._level],
            send: g.transmit.send,
            val: o(l._level, v)
          }, N, S);
        }
      };
    })(l[a][j]);
  }
  function T(l, g, v, j, E) {
    const {
      level: M,
      log: Y = (R) => R
    } = E.formatters || {}, N = v.slice();
    let F = N[0];
    const x = {};
    let S = (l._childLevel | 0) + 1;
    if (S < 1 && (S = 1), j && (x.time = j), M) {
      const R = M(g, l.levels.values[g]);
      Object.assign(x, R);
    } else
      x.level = l.levels.values[g];
    if (E.asObjectBindingsOnly) {
      if (F !== null && typeof F == "object")
        for (; S-- && typeof N[0] == "object"; )
          Object.assign(x, N.shift());
      return [Y(x), ...N];
    } else {
      if (F !== null && typeof F == "object") {
        for (; S-- && typeof N[0] == "object"; )
          Object.assign(x, N.shift());
        F = N.length ? t(N.shift(), N) : void 0;
      } else typeof F == "string" && (F = t(N.shift(), N));
      return F !== void 0 && (x[E.messageKey] = F), [Y(x)];
    }
  }
  function I(l, g, v, j) {
    for (const E in l)
      if (j && l[E] instanceof Error)
        l[E] = d.stdSerializers.err(l[E]);
      else if (typeof l[E] == "object" && !Array.isArray(l[E]) && g)
        for (const M in l[E])
          g.indexOf(M) > -1 && M in v && (l[E][M] = v[M](l[E][M]));
  }
  function z(l, g, v, j = !1) {
    const E = g.send, M = g.ts, Y = g.methodLevel, N = g.methodValue, F = g.val, x = l._logEvent.bindings;
    j || I(
      v,
      l._serialize || Object.keys(l.serializers),
      l.serializers,
      l._stdErrSerialize === void 0 ? !0 : l._stdErrSerialize
    ), l._logEvent.ts = M, l._logEvent.messages = v.filter(function(S) {
      return x.indexOf(S) === -1;
    }), l._logEvent.level.label = Y, l._logEvent.level.value = N, E(Y, l._logEvent, F), l._logEvent = $(x);
  }
  function $(l) {
    return {
      ts: 0,
      messages: [],
      bindings: l || [],
      level: { label: "", value: 0 }
    };
  }
  function Q(l) {
    const g = {
      type: l.constructor.name,
      msg: l.message,
      stack: l.stack
    };
    for (const v in l)
      g[v] === void 0 && (g[v] = l[v]);
    return g;
  }
  function X(l) {
    return typeof l.timestamp == "function" ? l.timestamp : l.timestamp === !1 ? ue : te;
  }
  function L() {
    return {};
  }
  function J(l) {
    return l;
  }
  function G() {
  }
  function ue() {
    return !1;
  }
  function te() {
    return Date.now();
  }
  function fe() {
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
      let E = j.match(/\((.*?):(\d+):(\d+)\)/);
      if (E || (E = j.match(/at\s+(.*?):(\d+):(\d+)/)), E) {
        const M = E[1], Y = E[2], N = E[3];
        return M + ":" + Y + ":" + N;
      }
    }
    return null;
  }
  return Ce.exports;
}
var as = ss();
const ns = /* @__PURE__ */ lr(as), St = { BASE_URL: "/", DEV: !1, MODE: "production", PROD: !0, SSR: !1 }, os = (t) => {
  if (typeof process < "u" && process.env)
    return process.env[t];
}, is = (t) => {
  if (typeof import.meta < "u" && St)
    return St[t];
}, Ze = (t, s) => {
  const e = is(t) ?? os(t);
  return e == null || e === "" ? s : String(e);
}, ls = (t) => {
  const s = ns({
    level: Ze("LOG_LEVEL", "info"),
    formatters: {
      level: (e) => ({ level: e })
    },
    timestamp: () => `,"timestamp":"${(/* @__PURE__ */ new Date()).toISOString()}"`,
    base: {
      service: Ze("SERVICE_NAME", "yes-links-ui")
    }
  }, t);
  return {
    info: (e, o) => {
      s.info(e, o);
    },
    error: (e, o) => {
      s.error(e, o);
    },
    warn: (e, o) => {
      s.warn(e, o);
    },
    debug: (e, o) => {
      s.debug(e, o);
    }
  };
}, Ve = ls(), cs = {
  active: "success",
  inactive: "neutral",
  expired: "error",
  pending: "warning"
}, ds = {
  active: "Activo",
  inactive: "Inactivo",
  expired: "Vencido",
  pending: "Pendiente"
}, _t = at.links.list;
function Et(t = [], s, e, o) {
  if (t.length === 0) return null;
  const a = 4, i = Math.max(...t, 1), c = Math.min(...t), h = i - c || 1, f = t.map((d, p) => {
    const m = p / Math.max(t.length - 1, 1) * (s - a * 2) + a, y = e - a - (d - c) / h * (e - a * 2);
    return { x: m, y };
  }), u = f.map((d) => `${d.x},${d.y}`).join(" ");
  return /* @__PURE__ */ r.jsxs("svg", { width: s, height: e, viewBox: `0 0 ${s} ${e}`, className: "overflow-visible", children: [
    /* @__PURE__ */ r.jsx("defs", { children: /* @__PURE__ */ r.jsxs("linearGradient", { id: `sparkline-${o}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ r.jsx("stop", { offset: "0%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0.18 }),
      /* @__PURE__ */ r.jsx("stop", { offset: "100%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0 })
    ] }) }),
    /* @__PURE__ */ r.jsx(
      "path",
      {
        d: `M ${f[0].x},${e} L ${u} L ${f[f.length - 1].x},${e} Z`,
        fill: `url(#sparkline-${o})`
      }
    ),
    /* @__PURE__ */ r.jsx(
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
function us({ link: t, viewMode: s = "list", onEdit: e, onDelete: o }) {
  const [a, i] = O(!1), c = () => {
    navigator.clipboard?.writeText(t.short_code), i(!0), Ve.info({ event: "link_copy_clicked", short_code: t.short_code }, "Short code copied to clipboard"), setTimeout(() => i(!1), 2e3);
  }, h = t.status ? cs[t.status] ?? "neutral" : "neutral", f = t.status ? ds[t.status] ?? t.status : "", u = [
    ...e ? [{ label: _t.edit, icon: Vr, onClick: () => e(t) }] : [],
    ...o ? [{ label: _t.delete, icon: Hr, onClick: () => o(t.id), danger: !0 }] : []
  ], d = t.status ? /* @__PURE__ */ r.jsx(
    sr,
    {
      variant: h,
      "data-testid": `link-status-badge-${t.id}`,
      children: f
    }
  ) : null, p = u.length > 0 ? /* @__PURE__ */ r.jsx(ar, { items: u, "data-testid": `link-action-menu-${t.id}` }) : null;
  return s === "grid" ? /* @__PURE__ */ r.jsx(
    pt,
    {
      "data-testid": `link-card-${t.id}`,
      style: { height: "100%" },
      header: /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ r.jsxs(
          "button",
          {
            type: "button",
            onClick: c,
            style: { display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--yes-font-mono)", background: "none", border: "none", cursor: "pointer", padding: 0 },
            children: [
              /* @__PURE__ */ r.jsx("span", { style: { fontSize: 16, fontWeight: 600, color: "var(--yes-color-text)", letterSpacing: "-0.01em" }, children: t.short_code }),
              a ? /* @__PURE__ */ r.jsx(xt, { size: 14, style: { color: "var(--yes-color-success)" } }) : /* @__PURE__ */ r.jsx(bt, { size: 12, style: { color: "var(--yes-color-text-subtle)", opacity: 0.7 } })
            ]
          }
        ),
        /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center" }, children: [
          d,
          p
        ] })
      ] }),
      footer: /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ r.jsxs("span", { style: { fontSize: 11, color: "var(--yes-color-text-muted)" }, children: [
          t.clicks?.toLocaleString() ?? 0,
          " clicks"
        ] }),
        /* @__PURE__ */ r.jsx("div", { style: { display: "flex", gap: 4 }, children: t.tags?.slice(0, 2).map((m) => /* @__PURE__ */ r.jsx(
          "span",
          {
            style: {
              background: "var(--yes-color-surface-subtle)",
              borderRadius: "var(--yes-radius-sm)",
              padding: "2px 6px",
              fontSize: 11,
              color: "var(--yes-color-text-muted)"
            },
            children: m
          },
          m
        )) })
      ] }),
      children: /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("div", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em", marginBottom: 8 }, children: t.campaign ?? "General" }),
        /* @__PURE__ */ r.jsx("div", { style: { marginBottom: 12, minHeight: 48 }, children: Et(t.sparkline_data, 220, 48, t.id) }),
        /* @__PURE__ */ r.jsx(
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
            children: t.target_url
          }
        )
      ] })
    }
  ) : /* @__PURE__ */ r.jsx(pt, { "data-testid": `link-card-${t.id}`, children: /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
    /* @__PURE__ */ r.jsx("div", { style: { width: 118, flexShrink: 0 }, children: /* @__PURE__ */ r.jsxs(
      "button",
      {
        type: "button",
        onClick: c,
        style: { display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--yes-font-mono)", background: "none", border: "none", cursor: "pointer", padding: 0 },
        children: [
          /* @__PURE__ */ r.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--yes-color-text)", letterSpacing: "-0.01em" }, children: t.short_code }),
          a ? /* @__PURE__ */ r.jsx(xt, { size: 13, style: { color: "var(--yes-color-success)" } }) : /* @__PURE__ */ r.jsx(bt, { size: 11, style: { color: "var(--yes-color-text-subtle)", opacity: 0.7 } })
        ]
      }
    ) }),
    /* @__PURE__ */ r.jsxs("div", { style: { minWidth: 0, flex: 1 }, children: [
      /* @__PURE__ */ r.jsxs("div", { style: { marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ r.jsx("span", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em" }, children: t.campaign ?? "General" }),
        t.tags?.slice(0, 3).map((m) => /* @__PURE__ */ r.jsx(
          "span",
          {
            style: {
              background: "var(--yes-color-surface-subtle)",
              borderRadius: "var(--yes-radius-sm)",
              padding: "1px 5px",
              fontSize: 8,
              color: "var(--yes-color-text-muted)"
            },
            children: m
          },
          m
        ))
      ] }),
      /* @__PURE__ */ r.jsx(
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
          children: t.target_url
        }
      )
    ] }),
    /* @__PURE__ */ r.jsx("div", { style: { width: 136, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }, children: Et(t.sparkline_data, 118, 34, t.id) }),
    /* @__PURE__ */ r.jsxs("div", { style: { width: 70, flexShrink: 0, textAlign: "right" }, children: [
      /* @__PURE__ */ r.jsx("div", { style: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", color: "var(--yes-color-text-subtle)", letterSpacing: "0.08em" }, children: "Clicks" }),
      /* @__PURE__ */ r.jsx("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--yes-color-text)", fontFamily: "var(--yes-font-mono)" }, children: t.clicks?.toLocaleString() ?? 0 })
    ] }),
    d,
    /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
      /* @__PURE__ */ r.jsx(
        "button",
        {
          type: "button",
          onClick: () => window.open(t.target_url, "_blank"),
          style: { padding: "6px", borderRadius: "var(--yes-radius-sm)", background: "none", border: "none", cursor: "pointer", color: "var(--yes-color-text-muted)", display: "flex", alignItems: "center" },
          "aria-label": "Abrir enlace",
          children: /* @__PURE__ */ r.jsx(Tr, { size: 14, strokeWidth: 1.75 })
        }
      ),
      p
    ] })
  ] }) });
}
const Bt = ({
  state: t,
  links: s,
  viewMode: e = "list",
  error: o,
  onRetry: a,
  onCreateFirst: i,
  onEdit: c,
  onDelete: h
}) => {
  const f = at.links.list;
  return t === "loading" ? /* @__PURE__ */ r.jsx("div", { "data-testid": "link-list-loading", style: { display: "flex", flexDirection: "column", gap: 12 }, children: [1, 2, 3].map((u) => /* @__PURE__ */ r.jsx(nr, { height: 64, borderRadius: "var(--yes-radius-card)" }, u)) }) : t === "error" ? /* @__PURE__ */ r.jsxs(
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
        /* @__PURE__ */ r.jsx("p", { style: { fontSize: 14, color: "var(--yes-color-danger)", fontWeight: 600, margin: 0 }, children: f.errorTitle }),
        /* @__PURE__ */ r.jsx("p", { style: { fontSize: 13, color: "var(--yes-color-text-muted)", margin: 0 }, children: o ?? f.errorSubtitle }),
        a && /* @__PURE__ */ r.jsxs(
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
              /* @__PURE__ */ r.jsx(Vt, { size: 14, strokeWidth: 1.75 }),
              f.retry
            ]
          }
        )
      ]
    }
  ) : t === "empty" || t === "success" && s.length === 0 ? /* @__PURE__ */ r.jsx(
    or,
    {
      icon: _r,
      title: f.emptyTitle,
      description: f.emptySubtitle,
      action: i ? { label: f.createFirst, onClick: i } : void 0
    }
  ) : /* @__PURE__ */ r.jsx(
    "div",
    {
      style: e === "grid" ? { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 } : { display: "flex", flexDirection: "column", gap: 12 },
      children: s.map((u) => /* @__PURE__ */ r.jsx(
        us,
        {
          link: u,
          viewMode: e,
          onEdit: c,
          onDelete: h
        },
        u.id
      ))
    }
  );
};
function Ct(t) {
  if (t.length < 2) return "";
  let s = `M ${t[0].x},${t[0].y}`;
  for (let e = 0; e < t.length - 1; e += 1) {
    const o = t[e], a = t[e + 1], i = (o.x + a.x) / 2;
    s += ` C ${i},${o.y} ${i},${a.y} ${a.x},${a.y}`;
  }
  return s;
}
const Ut = ({ state: t, data: s }) => {
  const a = { top: 18, right: 18, bottom: 34, left: 42 };
  if (t === "loading")
    return /* @__PURE__ */ r.jsx(ht, { title: "Tendencias de Rendimiento", children: /* @__PURE__ */ r.jsxs(
      "div",
      {
        "data-testid": "trends-loading",
        className: "yes-link-root",
        children: [
          /* @__PURE__ */ r.jsx("div", { className: "mb-2 h-8 w-48 animate-pulse rounded bg-[var(--yl-surface-tertiary)]" }),
          /* @__PURE__ */ r.jsx("div", { className: "mb-8 h-4 w-64 animate-pulse rounded bg-[var(--yl-surface-tertiary)]" }),
          /* @__PURE__ */ r.jsx("div", { className: "h-[240px] w-full animate-pulse rounded-[14px] bg-[var(--yl-surface-tertiary)]" })
        ]
      }
    ) });
  const i = () => {
    if (!s || s.length === 0) return null;
    const c = Math.max(...s.map((z) => Math.max(z.clicks, z.conversions)), 10), h = Math.ceil(c / 20) * 20, f = 920 - a.left - a.right, u = 320 - a.top - a.bottom, d = (z) => a.left + z / Math.max(s.length - 1, 1) * f, p = (z) => a.top + u - z / h * u, m = s.map((z, $) => ({ x: d($), y: p(z.clicks) })), y = s.map((z, $) => ({ x: d($), y: p(z.conversions) })), _ = Ct(m), k = Ct(y), P = `${_} L ${m[m.length - 1].x},${a.top + u} L ${m[0].x},${a.top + u} Z`, T = `${k} L ${y[y.length - 1].x},${a.top + u} L ${y[0].x},${a.top + u} Z`, I = Array.from({ length: 5 }, (z, $) => Math.round(h / 4 * (4 - $)));
    return /* @__PURE__ */ r.jsxs("svg", { width: "100%", height: "100%", viewBox: "0 0 920 320", className: "overflow-visible", children: [
      /* @__PURE__ */ r.jsxs("defs", { children: [
        /* @__PURE__ */ r.jsxs("linearGradient", { id: "clicks-grad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ r.jsx("stop", { offset: "0%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0.018 }),
          /* @__PURE__ */ r.jsx("stop", { offset: "100%", stopColor: "var(--yl-chart-primary)", stopOpacity: 0 })
        ] }),
        /* @__PURE__ */ r.jsxs("linearGradient", { id: "conversions-grad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ r.jsx("stop", { offset: "0%", stopColor: "#88c57d", stopOpacity: 0.13 }),
          /* @__PURE__ */ r.jsx("stop", { offset: "100%", stopColor: "var(--yl-success)", stopOpacity: 0.02 })
        ] })
      ] }),
      I.map((z) => {
        const $ = p(z);
        return /* @__PURE__ */ r.jsxs("g", { children: [
          /* @__PURE__ */ r.jsx(
            "line",
            {
              x1: a.left,
              y1: $,
              x2: a.left + f,
              y2: $,
              stroke: "var(--yl-border-subtle)",
              strokeDasharray: "3 5"
            }
          ),
          /* @__PURE__ */ r.jsx(
            "text",
            {
              x: a.left - 8,
              y: $ + 4,
              textAnchor: "end",
              className: "fill-[var(--yl-text-tertiary)] text-[10px]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: z
            }
          )
        ] }, z);
      }),
      /* @__PURE__ */ r.jsx("path", { d: P, fill: "url(#clicks-grad)" }),
      /* @__PURE__ */ r.jsx("path", { d: T, fill: "url(#conversions-grad)" }),
      /* @__PURE__ */ r.jsx(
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
      /* @__PURE__ */ r.jsx(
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
      s.map((z, $) => {
        if ($ % Math.ceil(s.length / 8) !== 0 && $ !== s.length - 1) return null;
        const Q = d($), X = new Date(z.date), L = `${X.getMonth() + 1}/${X.getDate()}`;
        return /* @__PURE__ */ r.jsx(
          "text",
          {
            x: Q,
            y: 308,
            textAnchor: "middle",
            className: "fill-[var(--yl-text-tertiary)] text-[10px]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: L
          },
          z.date
        );
      })
    ] });
  };
  return /* @__PURE__ */ r.jsxs(ht, { title: "Tendencias de Rendimiento", children: [
    /* @__PURE__ */ r.jsx("div", { className: "mb-4 h-[320px] w-full", children: i() }),
    /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-center gap-6 pt-2", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-3 w-3 rounded-full bg-[var(--yl-chart-primary)]" }),
        /* @__PURE__ */ r.jsx(
          "span",
          {
            className: "text-[11px] text-[var(--yl-text-secondary)]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: "Clics"
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-3 w-3 rounded-full bg-[var(--yl-success)]" }),
        /* @__PURE__ */ r.jsx(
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
}, fs = {
  search: "",
  campaign: "",
  tags: ""
}, Nt = {
  border: "1px solid var(--yl-border-subtle)",
  boxShadow: "var(--yl-shadow-sm)"
};
function ps(t) {
  return t.label ? t.label : t.mode === "campaign" ? "Campana" : t.mode === "tag" ? "Tag" : "Scope";
}
function hs(t, s) {
  return t.mode === "custom" ? t.resolver(s) : {
    type: t.mode,
    value: s
  };
}
const ra = ({
  sections: t,
  scope: s,
  dataSource: e,
  range: o,
  initialViewMode: a = "list"
}) => {
  const i = t?.links !== !1, c = t?.stats !== !1, h = s.defaultValue ?? s.options[0]?.value ?? "", [f, u] = O(h), [d, p] = O(fs), [m, y] = O(a), [_, k] = O(!1), [P, T] = O(0), [I, z] = O([]), [$, Q] = O(0), [X, L] = O("loading"), [J, G] = O(), [ue, te] = O(null), [fe, oe] = O([]), [re, ee] = O("loading"), [l, g] = O();
  be(() => {
    u(h);
  }, [h]);
  const v = Mt(
    () => hs(s, f),
    [s, f]
  );
  be(() => {
    if (!i)
      return;
    let S = !1;
    async function R() {
      L("loading"), G(void 0);
      try {
        const V = await e.loadLinks({
          scope: v,
          filters: d
        });
        if (S)
          return;
        z(V.items), Q(V.total ?? V.items.length), L("success");
      } catch (V) {
        if (S)
          return;
        z([]), Q(0), G(
          V instanceof Error ? V.message : "No se pudieron cargar los enlaces."
        ), L("error");
      }
    }
    return R(), () => {
      S = !0;
    };
  }, [e, d, P, v, i]), be(() => {
    if (!c || !e.loadStats)
      return;
    let S = !1;
    async function R() {
      ee("loading"), g(void 0);
      try {
        const V = await e.loadStats?.({
          scope: v,
          range: o
        });
        if (S || !V)
          return;
        te(V.kpiData), oe(V.trendData), ee("success");
      } catch (V) {
        if (S)
          return;
        te(null), oe([]), g(
          V instanceof Error ? V.message : "No se pudieron cargar las estadisticas."
        ), ee("error");
      }
    }
    return R(), () => {
      S = !0;
    };
  }, [e, o, P, v, c]);
  const j = Array.from(
    new Set(I.map((S) => S.campaign || "").filter(Boolean))
  ), E = Array.from(new Set(I.flatMap((S) => S.tags || []))), M = I.reduce((S, R) => S + (R.clicks || 0), 0), Y = i && c ? "dashboard" : c ? "stats" : "links", N = ps(s);
  async function F() {
    e.exportReport && await e.exportReport({
      scope: v,
      range: o
    });
  }
  async function x(S) {
    e.createLink && (await e.createLink({
      ...S,
      scope: v
    }), T((R) => R + 1));
  }
  return /* @__PURE__ */ r.jsxs(st, { activeTab: Y, children: [
    /* @__PURE__ */ r.jsxs("div", { className: "space-y-6", "data-testid": "yes-links-dashboard", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ r.jsx(
            "div",
            {
              className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
              style: { border: "1px solid var(--yl-border-subtle)" },
              children: i && c ? /* @__PURE__ */ r.jsx(rt, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" }) : /* @__PURE__ */ r.jsx(Ye, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
            }
          ),
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsx(
              "h1",
              {
                className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: "Dashboard Yes Links"
              }
            ),
            /* @__PURE__ */ r.jsxs(
              "p",
              {
                className: "text-sm text-[var(--yl-text-secondary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: [
                  "Gestiona enlaces y analiticas por ",
                  N.toLowerCase(),
                  " para toda la organizacion"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center", children: [
          /* @__PURE__ */ r.jsxs(
            "label",
            {
              className: "flex min-w-[220px] flex-col gap-1 text-xs font-semibold text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                N.toUpperCase(),
                /* @__PURE__ */ r.jsx(
                  "select",
                  {
                    "aria-label": `Seleccionar ${N}`,
                    value: f,
                    onChange: (S) => u(S.target.value),
                    className: "rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-medium text-[var(--yl-text-primary)] outline-none",
                    style: {
                      border: "1px solid var(--yl-border-subtle)",
                      boxShadow: "var(--yl-shadow-sm)",
                      letterSpacing: "var(--letter-spacing-tight)"
                    },
                    children: s.options.map((S) => /* @__PURE__ */ r.jsx("option", { value: S.value, children: S.label }, S.value))
                  }
                )
              ]
            }
          ),
          c && e.exportReport && /* @__PURE__ */ r.jsxs(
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
                /* @__PURE__ */ r.jsx($t, { className: "h-4 w-4" }),
                /* @__PURE__ */ r.jsx("span", { children: "Exportar Reporte" })
              ]
            }
          ),
          i && e.createLink && /* @__PURE__ */ r.jsxs(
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
                /* @__PURE__ */ r.jsx(Ft, { className: "h-4 w-4" }),
                /* @__PURE__ */ r.jsx("span", { children: "Crear Enlace" })
              ]
            }
          )
        ] })
      ] }),
      !i && !c && /* @__PURE__ */ r.jsx(
        "section",
        {
          className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
          style: Nt,
          children: /* @__PURE__ */ r.jsx(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Habilita al menos una seccion del dashboard para renderizar enlaces o estadisticas."
            }
          )
        }
      ),
      c && /* @__PURE__ */ r.jsxs("section", { className: "space-y-4", "data-testid": "yes-links-dashboard-stats", children: [
        /* @__PURE__ */ r.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx(
            "h2",
            {
              className: "text-lg font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Estadisticas Globales"
            }
          ),
          /* @__PURE__ */ r.jsxs(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                "Rendimiento consolidado para ",
                s.options.find((S) => S.value === f)?.label || f
              ]
            }
          )
        ] }) }),
        e.loadStats ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
          /* @__PURE__ */ r.jsx(Yt, { state: re, data: ue, error: l }),
          /* @__PURE__ */ r.jsx(
            Ut,
            {
              state: re,
              data: re === "success" ? fe : []
            }
          )
        ] }) : /* @__PURE__ */ r.jsx(
          "div",
          {
            className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
            style: Nt,
            children: /* @__PURE__ */ r.jsx(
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
      i && /* @__PURE__ */ r.jsxs("section", { className: "space-y-4", "data-testid": "yes-links-dashboard-links", children: [
        /* @__PURE__ */ r.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx(
            "h2",
            {
              className: "text-lg font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Enlaces Activos"
            }
          ),
          /* @__PURE__ */ r.jsxs(
            "p",
            {
              className: "text-sm text-[var(--yl-text-secondary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: [
                $.toLocaleString(),
                " enlaces • ",
                M.toLocaleString(),
                " clics totales"
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ r.jsx(
          Dt,
          {
            campaigns: j,
            tags: E,
            onFilterChange: p,
            viewMode: m,
            onViewModeChange: y,
            onCreateClick: e.createLink ? () => k(!0) : void 0,
            showCampaignFilter: s.mode !== "campaign",
            showTagsFilter: s.mode !== "tag"
          }
        ),
        /* @__PURE__ */ r.jsx(
          Bt,
          {
            state: X,
            links: I,
            viewMode: m,
            error: J,
            onRetry: () => T((S) => S + 1),
            onCreateFirst: e.createLink ? () => k(!0) : void 0
          }
        )
      ] })
    ] }),
    e.createLink && /* @__PURE__ */ r.jsx(
      Wt,
      {
        isOpen: _,
        onClose: () => k(!1),
        onSubmit: x
      }
    )
  ] });
}, gs = [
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
], sa = ({
  links: t = gs,
  defaultOverlayOpen: s = !1
}) => {
  const [e, o] = O({ search: "", campaign: "", tags: "" }), [a, i] = O("list"), [c, h] = O(s), f = Array.from(new Set(t.map((m) => m.campaign || "").filter(Boolean))), u = Array.from(new Set(t.flatMap((m) => m.tags || []))), d = Mt(() => {
    const m = e.tags ? e.tags.split(",").map((y) => y.trim()).filter(Boolean) : [];
    return t.filter((y) => {
      const _ = [
        y.short_code,
        y.target_url,
        y.campaign || "",
        ...y.tags || []
      ].join(" ").toLowerCase(), k = !e.search || _.includes(e.search.toLowerCase()), P = !e.campaign || y.campaign === e.campaign, T = m.length === 0 || m.some((I) => y.tags?.includes(I));
      return k && P && T;
    });
  }, [e, t]), p = d.reduce((m, y) => m + (y.clicks || 0), 0);
  return /* @__PURE__ */ r.jsxs(st, { activeTab: "links", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ r.jsx(
            "div",
            {
              className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
              style: { border: "1px solid var(--yl-border-subtle)" },
              children: /* @__PURE__ */ r.jsx(Ye, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
            }
          ),
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsx(
              "h1",
              {
                className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: "Enlaces Activos"
              }
            ),
            /* @__PURE__ */ r.jsxs(
              "p",
              {
                className: "text-sm text-[var(--yl-text-secondary)]",
                style: { letterSpacing: "var(--letter-spacing-tight)" },
                children: [
                  d.length,
                  " enlaces • ",
                  p.toLocaleString(),
                  " clics totales"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ r.jsxs(
          "button",
          {
            onClick: () => h(!0),
            className: "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors",
            style: {
              background: "var(--yl-accent-primary)",
              border: "1px solid var(--yl-border-subtle)",
              boxShadow: "var(--yl-shadow-md)",
              letterSpacing: "var(--letter-spacing-tight)"
            },
            children: [
              /* @__PURE__ */ r.jsx(Ft, { className: "h-4 w-4" }),
              /* @__PURE__ */ r.jsx("span", { children: "Crear Enlace" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r.jsx(
        Dt,
        {
          campaigns: f,
          tags: u,
          onFilterChange: o,
          viewMode: a,
          onViewModeChange: i,
          onCreateClick: () => h(!0)
        }
      ),
      /* @__PURE__ */ r.jsxs(
        "div",
        {
          className: "text-sm text-[var(--yl-text-secondary)]",
          style: { letterSpacing: "var(--letter-spacing-tight)" },
          children: [
            "Mostrando ",
            d.length,
            " de ",
            t.length,
            " enlaces"
          ]
        }
      ),
      /* @__PURE__ */ r.jsx(Bt, { state: "success", links: d, viewMode: a })
    ] }),
    /* @__PURE__ */ r.jsx(Wt, { isOpen: c, onClose: () => h(!1) })
  ] });
}, ms = {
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
], Tt = {
  border: "1px solid var(--yl-border-subtle)",
  boxShadow: "var(--yl-shadow-md)"
}, aa = ({
  kpiData: t = ms,
  trendData: s = ys
}) => /* @__PURE__ */ r.jsx(st, { activeTab: "stats", children: /* @__PURE__ */ r.jsxs("div", { className: "space-y-6", children: [
  /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r.jsx(
        "div",
        {
          className: "flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--yl-surface-tertiary)]",
          style: { border: "1px solid var(--yl-border-subtle)" },
          children: /* @__PURE__ */ r.jsx(rt, { className: "h-5 w-5 text-[var(--yl-accent-primary)]" })
        }
      ),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx(
          "h1",
          {
            className: "text-[34px] font-semibold text-[var(--yl-text-primary)]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: "Estadísticas Globales"
          }
        ),
        /* @__PURE__ */ r.jsx(
          "p",
          {
            className: "text-sm text-[var(--yl-text-secondary)]",
            style: { letterSpacing: "var(--letter-spacing-tight)" },
            children: "Analíticas y métricas de rendimiento de todos los enlaces"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs(
      "button",
      {
        className: "flex items-center gap-2 rounded-xl bg-[var(--yl-surface-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--yl-text-primary)] transition-colors hover:bg-[var(--yl-surface-tertiary)]",
        style: {
          border: "1px solid var(--yl-border-subtle)",
          boxShadow: "var(--yl-shadow-md)",
          letterSpacing: "var(--letter-spacing-tight)"
        },
        children: [
          /* @__PURE__ */ r.jsx($t, { className: "h-4 w-4" }),
          /* @__PURE__ */ r.jsx("span", { children: "Exportar Reporte" })
        ]
      }
    )
  ] }),
  /* @__PURE__ */ r.jsx(Yt, { state: "success", data: t }),
  /* @__PURE__ */ r.jsx(Ut, { state: "success", data: s }),
  /* @__PURE__ */ r.jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [
    /* @__PURE__ */ r.jsxs(
      "section",
      {
        className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
        style: Tt,
        children: [
          /* @__PURE__ */ r.jsx(
            "h3",
            {
              className: "mb-4 text-base font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Enlaces con Mejor Rendimiento"
            }
          ),
          /* @__PURE__ */ r.jsx("div", { className: "space-y-3", children: [
            { rank: 1, code: "WEB-DEMO", clicks: 4291, change: "+12%" },
            { rank: 2, code: "EVENT-24", clicks: 3156, change: "+8%" },
            { rank: 3, code: "PRD-2024", clicks: 2847, change: "+15%" }
          ].map((e) => /* @__PURE__ */ r.jsxs(
            "div",
            {
              className: "flex items-center justify-between rounded-xl bg-[var(--yl-surface-tertiary)] p-3",
              children: [
                /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ r.jsx(
                    "div",
                    {
                      className: "flex h-6 w-6 items-center justify-center rounded bg-[var(--yl-accent-light)] text-xs font-semibold text-[var(--yl-accent-primary)]",
                      style: { fontFamily: "var(--font-mono)" },
                      children: e.rank
                    }
                  ),
                  /* @__PURE__ */ r.jsx(
                    "span",
                    {
                      className: "text-sm font-semibold text-[var(--yl-text-primary)]",
                      style: {
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "var(--letter-spacing-tight)"
                      },
                      children: e.code
                    }
                  )
                ] }),
                /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ r.jsx(
                    "span",
                    {
                      className: "text-sm font-semibold text-[var(--yl-text-primary)]",
                      style: { fontFamily: "var(--font-mono)" },
                      children: e.clicks.toLocaleString()
                    }
                  ),
                  /* @__PURE__ */ r.jsx("span", { className: "rounded bg-[var(--yl-success-light)] px-2 py-1 text-xs font-semibold text-[var(--yl-success)]", children: e.change })
                ] })
              ]
            },
            e.code
          )) })
        ]
      }
    ),
    /* @__PURE__ */ r.jsxs(
      "section",
      {
        className: "rounded-[20px] bg-[var(--yl-surface-primary)] p-6",
        style: Tt,
        children: [
          /* @__PURE__ */ r.jsx(
            "h3",
            {
              className: "mb-4 text-base font-semibold text-[var(--yl-text-primary)]",
              style: { letterSpacing: "var(--letter-spacing-tight)" },
              children: "Actividad Reciente"
            }
          ),
          /* @__PURE__ */ r.jsx("div", { className: "space-y-4", children: [
            { action: "Enlace creado", code: "CASE-FIN", time: "hace 2 horas" },
            { action: "Clics registrados", code: "DOCS-API", time: "hace 5 horas" },
            { action: "Enlace compartido", code: "OLD-PROMO", time: "hace 1 día" },
            { action: "Enlace copiado", code: "CAMPAIGN-Q4", time: "hace 2 días" }
          ].map((e) => /* @__PURE__ */ r.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ r.jsx(
              "div",
              {
                className: "mt-1.5 h-2 w-2 rounded-full bg-[var(--yl-accent-primary)]",
                style: { boxShadow: "0 0 0 4px var(--yl-accent-light)" }
              }
            ),
            /* @__PURE__ */ r.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ r.jsxs("div", { className: "flex items-baseline gap-2", children: [
                /* @__PURE__ */ r.jsx(
                  "span",
                  {
                    className: "text-sm text-[var(--yl-text-primary)]",
                    style: { letterSpacing: "var(--letter-spacing-tight)" },
                    children: e.action
                  }
                ),
                /* @__PURE__ */ r.jsx(
                  "span",
                  {
                    className: "text-sm font-semibold text-[var(--yl-text-primary)]",
                    style: {
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "var(--letter-spacing-tight)"
                    },
                    children: e.code
                  }
                )
              ] }),
              /* @__PURE__ */ r.jsx(
                "div",
                {
                  className: "mt-0.5 text-xs text-[var(--yl-text-tertiary)]",
                  style: { letterSpacing: "var(--letter-spacing-tight)" },
                  children: e.time
                }
              )
            ] })
          ] }, `${e.action}-${e.code}`)) })
        ]
      }
    )
  ] })
] }) });
function vs(t) {
  if (typeof document > "u") return;
  let s = document.head || document.getElementsByTagName("head")[0], e = document.createElement("style");
  e.type = "text/css", s.appendChild(e), e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
Array(12).fill(0);
let Qe = 1;
class xs {
  constructor() {
    this.subscribe = (s) => (this.subscribers.push(s), () => {
      const e = this.subscribers.indexOf(s);
      this.subscribers.splice(e, 1);
    }), this.publish = (s) => {
      this.subscribers.forEach((e) => e(s));
    }, this.addToast = (s) => {
      this.publish(s), this.toasts = [
        ...this.toasts,
        s
      ];
    }, this.create = (s) => {
      var e;
      const { message: o, ...a } = s, i = typeof s?.id == "number" || ((e = s.id) == null ? void 0 : e.length) > 0 ? s.id : Qe++, c = this.toasts.find((f) => f.id === i), h = s.dismissible === void 0 ? !0 : s.dismissible;
      return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i), c ? this.toasts = this.toasts.map((f) => f.id === i ? (this.publish({
        ...f,
        ...s,
        id: i,
        title: o
      }), {
        ...f,
        ...s,
        id: i,
        dismissible: h,
        title: o
      }) : f) : this.addToast({
        title: o,
        ...a,
        dismissible: h,
        id: i
      }), i;
    }, this.dismiss = (s) => (s ? (this.dismissedToasts.add(s), requestAnimationFrame(() => this.subscribers.forEach((e) => e({
      id: s,
      dismiss: !0
    })))) : this.toasts.forEach((e) => {
      this.subscribers.forEach((o) => o({
        id: e.id,
        dismiss: !0
      }));
    }), s), this.message = (s, e) => this.create({
      ...e,
      message: s
    }), this.error = (s, e) => this.create({
      ...e,
      message: s,
      type: "error"
    }), this.success = (s, e) => this.create({
      ...e,
      type: "success",
      message: s
    }), this.info = (s, e) => this.create({
      ...e,
      type: "info",
      message: s
    }), this.warning = (s, e) => this.create({
      ...e,
      type: "warning",
      message: s
    }), this.loading = (s, e) => this.create({
      ...e,
      type: "loading",
      message: s
    }), this.promise = (s, e) => {
      if (!e)
        return;
      let o;
      e.loading !== void 0 && (o = this.create({
        ...e,
        promise: s,
        type: "loading",
        message: e.loading,
        description: typeof e.description != "function" ? e.description : void 0
      }));
      const a = Promise.resolve(s instanceof Function ? s() : s);
      let i = o !== void 0, c;
      const h = a.then(async (u) => {
        if (c = [
          "resolve",
          u
        ], me.isValidElement(u))
          i = !1, this.create({
            id: o,
            type: "default",
            message: u
          });
        else if (ws(u) && !u.ok) {
          i = !1;
          const p = typeof e.error == "function" ? await e.error(`HTTP error! status: ${u.status}`) : e.error, m = typeof e.description == "function" ? await e.description(`HTTP error! status: ${u.status}`) : e.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: o,
            type: "error",
            description: m,
            ..._
          });
        } else if (u instanceof Error) {
          i = !1;
          const p = typeof e.error == "function" ? await e.error(u) : e.error, m = typeof e.description == "function" ? await e.description(u) : e.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: o,
            type: "error",
            description: m,
            ..._
          });
        } else if (e.success !== void 0) {
          i = !1;
          const p = typeof e.success == "function" ? await e.success(u) : e.success, m = typeof e.description == "function" ? await e.description(u) : e.description, _ = typeof p == "object" && !me.isValidElement(p) ? p : {
            message: p
          };
          this.create({
            id: o,
            type: "success",
            description: m,
            ..._
          });
        }
      }).catch(async (u) => {
        if (c = [
          "reject",
          u
        ], e.error !== void 0) {
          i = !1;
          const d = typeof e.error == "function" ? await e.error(u) : e.error, p = typeof e.description == "function" ? await e.description(u) : e.description, y = typeof d == "object" && !me.isValidElement(d) ? d : {
            message: d
          };
          this.create({
            id: o,
            type: "error",
            description: p,
            ...y
          });
        }
      }).finally(() => {
        i && (this.dismiss(o), o = void 0), e.finally == null || e.finally.call(e);
      }), f = () => new Promise((u, d) => h.then(() => c[0] === "reject" ? d(c[1]) : u(c[1])).catch(d));
      return typeof o != "string" && typeof o != "number" ? {
        unwrap: f
      } : Object.assign(o, {
        unwrap: f
      });
    }, this.custom = (s, e) => {
      const o = e?.id || Qe++;
      return this.create({
        jsx: s(o),
        id: o,
        ...e
      }), o;
    }, this.getActiveToasts = () => this.toasts.filter((s) => !this.dismissedToasts.has(s.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
  }
}
const Z = new xs(), bs = (t, s) => {
  const e = s?.id || Qe++;
  return Z.addToast({
    title: t,
    ...s,
    id: e
  }), e;
}, ws = (t) => t && typeof t == "object" && "ok" in t && typeof t.ok == "boolean" && "status" in t && typeof t.status == "number", ks = bs, js = () => Z.toasts, Ss = () => Z.getActiveToasts(), ne = Object.assign(ks, {
  success: Z.success,
  info: Z.info,
  warning: Z.warning,
  error: Z.error,
  custom: Z.custom,
  message: Z.message,
  promise: Z.promise,
  dismiss: Z.dismiss,
  loading: Z.loading
}, {
  getHistory: js,
  getToasts: Ss
});
vs("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function Ie({
  type: t,
  title: s,
  message: e,
  remediation: o,
  action: a,
  onDismiss: i,
  progress: c,
  progressLabel: h = "Procesando..."
}) {
  me.useEffect(() => {
    Ve.info({
      event: "toast_rendered",
      toast_type: t,
      toast_title: s
    }, `Toast rendered: ${s}`);
  }, [t, s]);
  const f = (d) => {
    i && i();
  }, u = () => {
    Ve.info(
      { event: "toast_action_clicked", action_label: a?.label },
      `Toast action clicked: ${a?.label}`
    ), a?.onClick();
  };
  return /* @__PURE__ */ r.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "var(--yes-space-2)" }, children: [
    c !== void 0 && /* @__PURE__ */ r.jsx(
      "div",
      {
        style: {
          height: 4,
          background: "var(--yes-color-border)",
          borderRadius: "var(--yes-radius-full)",
          overflow: "hidden"
        },
        children: /* @__PURE__ */ r.jsx(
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
    /* @__PURE__ */ r.jsx(
      ir,
      {
        id: "remediation-toast",
        variant: t,
        title: s,
        description: e,
        duration: 4e3,
        onDismiss: f
      }
    ),
    o && /* @__PURE__ */ r.jsxs(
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
          /* @__PURE__ */ r.jsxs(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "var(--yes-space-2)",
                marginBottom: "var(--yes-space-2)"
              },
              children: [
                /* @__PURE__ */ r.jsx(Vt, { size: 12, "aria-hidden": "true", style: { color: "var(--yes-color-primary)" } }),
                /* @__PURE__ */ r.jsx(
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
          /* @__PURE__ */ r.jsx("p", { style: { margin: 0, color: "var(--yes-color-text-muted)" }, children: o })
        ]
      }
    ),
    a && /* @__PURE__ */ r.jsx(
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
    c !== void 0 && /* @__PURE__ */ r.jsxs(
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
          /* @__PURE__ */ r.jsx("span", { children: h }),
          /* @__PURE__ */ r.jsxs(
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
const ye = "1.9.1", Rt = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
function _s(t) {
  const s = /* @__PURE__ */ new Set([t]), e = /* @__PURE__ */ new Set(), o = t.match(Rt);
  if (!o)
    return () => !1;
  const a = {
    major: +o[1],
    minor: +o[2],
    patch: +o[3],
    prerelease: o[4]
  };
  if (a.prerelease != null)
    return function(f) {
      return f === t;
    };
  function i(h) {
    return e.add(h), !1;
  }
  function c(h) {
    return s.add(h), !0;
  }
  return function(f) {
    if (s.has(f))
      return !0;
    if (e.has(f))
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
const Es = _s(ye), Cs = ye.split(".")[0], Re = /* @__PURE__ */ Symbol.for(`opentelemetry.js.api.${Cs}`), Ae = typeof globalThis == "object" ? globalThis : typeof self == "object" ? self : typeof window == "object" ? window : typeof global == "object" ? global : {};
function nt(t, s, e, o = !1) {
  var a;
  const i = Ae[Re] = (a = Ae[Re]) !== null && a !== void 0 ? a : {
    version: ye
  };
  if (!o && i[t]) {
    const c = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${t}`);
    return e.error(c.stack || c.message), !1;
  }
  if (i.version !== ye) {
    const c = new Error(`@opentelemetry/api: Registration of version v${i.version} for ${t} does not match previously registered API v${ye}`);
    return e.error(c.stack || c.message), !1;
  }
  return i[t] = s, e.debug(`@opentelemetry/api: Registered a global for ${t} v${ye}.`), !0;
}
function Oe(t) {
  var s, e;
  const o = (s = Ae[Re]) === null || s === void 0 ? void 0 : s.version;
  if (!(!o || !Es(o)))
    return (e = Ae[Re]) === null || e === void 0 ? void 0 : e[t];
}
function ot(t, s) {
  s.debug(`@opentelemetry/api: Unregistering a global for ${t} v${ye}.`);
  const e = Ae[Re];
  e && delete e[t];
}
class Ns {
  constructor(s) {
    this._namespace = s.namespace || "DiagComponentLogger";
  }
  debug(...s) {
    return Ne("debug", this._namespace, s);
  }
  error(...s) {
    return Ne("error", this._namespace, s);
  }
  info(...s) {
    return Ne("info", this._namespace, s);
  }
  warn(...s) {
    return Ne("warn", this._namespace, s);
  }
  verbose(...s) {
    return Ne("verbose", this._namespace, s);
  }
}
function Ne(t, s, e) {
  const o = Oe("diag");
  if (o)
    return o[t](s, ...e);
}
var K;
(function(t) {
  t[t.NONE = 0] = "NONE", t[t.ERROR = 30] = "ERROR", t[t.WARN = 50] = "WARN", t[t.INFO = 60] = "INFO", t[t.DEBUG = 70] = "DEBUG", t[t.VERBOSE = 80] = "VERBOSE", t[t.ALL = 9999] = "ALL";
})(K || (K = {}));
function Ts(t, s) {
  t < K.NONE ? t = K.NONE : t > K.ALL && (t = K.ALL), s = s || {};
  function e(o, a) {
    const i = s[o];
    return typeof i == "function" && t >= a ? i.bind(s) : function() {
    };
  }
  return {
    error: e("error", K.ERROR),
    warn: e("warn", K.WARN),
    info: e("info", K.INFO),
    debug: e("debug", K.DEBUG),
    verbose: e("verbose", K.VERBOSE)
  };
}
const Rs = "diag";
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
    function s(a) {
      return function(...i) {
        const c = Oe("diag");
        if (c)
          return c[a](...i);
      };
    }
    const e = this, o = (a, i = { logLevel: K.INFO }) => {
      var c, h, f;
      if (a === e) {
        const p = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
        return e.error((c = p.stack) !== null && c !== void 0 ? c : p.message), !1;
      }
      typeof i == "number" && (i = {
        logLevel: i
      });
      const u = Oe("diag"), d = Ts((h = i.logLevel) !== null && h !== void 0 ? h : K.INFO, a);
      if (u && !i.suppressOverrideMessage) {
        const p = (f = new Error().stack) !== null && f !== void 0 ? f : "<failed to generate stacktrace>";
        u.warn(`Current logger will be overwritten from ${p}`), d.warn(`Current logger will overwrite one already registered from ${p}`);
      }
      return nt("diag", d, e, !0);
    };
    e.setLogger = o, e.disable = () => {
      ot(Rs, e);
    }, e.createComponentLogger = (a) => new Ns(a), e.verbose = s("verbose"), e.debug = s("debug"), e.info = s("info"), e.warn = s("warn"), e.error = s("error");
  }
}
function As(t) {
  return Symbol.for(t);
}
class We {
  /**
   * Construct a new context which inherits values from an optional parent context.
   *
   * @param parentContext a context from which to inherit values
   */
  constructor(s) {
    const e = this;
    e._currentContext = s ? new Map(s) : /* @__PURE__ */ new Map(), e.getValue = (o) => e._currentContext.get(o), e.setValue = (o, a) => {
      const i = new We(e._currentContext);
      return i._currentContext.set(o, a), i;
    }, e.deleteValue = (o) => {
      const a = new We(e._currentContext);
      return a._currentContext.delete(o), a;
    };
  }
}
const Os = new We();
class Ls {
  active() {
    return Os;
  }
  with(s, e, o, ...a) {
    return e.call(o, ...a);
  }
  bind(s, e) {
    return e;
  }
  enable() {
    return this;
  }
  disable() {
    return this;
  }
}
const Ge = "context", zs = new Ls();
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
  setGlobalContextManager(s) {
    return nt(Ge, s, we.instance());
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
  with(s, e, o, ...a) {
    return this._getContextManager().with(s, e, o, ...a);
  }
  /**
   * Bind a context to a target function or event emitter
   *
   * @param context context to bind to the event emitter or function. Defaults to the currently active context
   * @param target function or event emitter to bind
   */
  bind(s, e) {
    return this._getContextManager().bind(s, e);
  }
  _getContextManager() {
    return Oe(Ge) || zs;
  }
  /** Disable and remove the global context manager */
  disable() {
    this._getContextManager().disable(), ot(Ge, we.instance());
  }
}
var et;
(function(t) {
  t[t.NONE = 0] = "NONE", t[t.SAMPLED = 1] = "SAMPLED";
})(et || (et = {}));
const qt = "0000000000000000", Gt = "00000000000000000000000000000000", Ms = {
  traceId: Gt,
  spanId: qt,
  traceFlags: et.NONE
};
class Te {
  constructor(s = Ms) {
    this._spanContext = s;
  }
  // Returns a SpanContext.
  spanContext() {
    return this._spanContext;
  }
  // By default does nothing
  setAttribute(s, e) {
    return this;
  }
  // By default does nothing
  setAttributes(s) {
    return this;
  }
  // By default does nothing
  addEvent(s, e) {
    return this;
  }
  addLink(s) {
    return this;
  }
  addLinks(s) {
    return this;
  }
  // By default does nothing
  setStatus(s) {
    return this;
  }
  // By default does nothing
  updateName(s) {
    return this;
  }
  // By default does nothing
  end(s) {
  }
  // isRecording always returns false for NonRecordingSpan.
  isRecording() {
    return !1;
  }
  // By default does nothing
  recordException(s, e) {
  }
}
const it = As("OpenTelemetry Context Key SPAN");
function lt(t) {
  return t.getValue(it) || void 0;
}
function Ps() {
  return lt(Be.getInstance().active());
}
function ct(t, s) {
  return t.setValue(it, s);
}
function Is(t) {
  return t.deleteValue(it);
}
function $s(t, s) {
  return ct(t, new Te(s));
}
function Ht(t) {
  var s;
  return (s = lt(t)) === null || s === void 0 ? void 0 : s.spanContext();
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
function Kt(t, s) {
  if (typeof t != "string" || t.length !== s)
    return !1;
  let e = 0;
  for (let o = 0; o < t.length; o += 4)
    e += ($e[t.charCodeAt(o)] | 0) + ($e[t.charCodeAt(o + 1)] | 0) + ($e[t.charCodeAt(o + 2)] | 0) + ($e[t.charCodeAt(o + 3)] | 0);
  return e === s;
}
function Fs(t) {
  return Kt(t, 32) && t !== Gt;
}
function Vs(t) {
  return Kt(t, 16) && t !== qt;
}
function Xt(t) {
  return Fs(t.traceId) && Vs(t.spanId);
}
function Ws(t) {
  return new Te(t);
}
const He = Be.getInstance();
class Jt {
  // startSpan starts a noop span.
  startSpan(s, e, o = He.active()) {
    if (!!e?.root)
      return new Te();
    const i = o && Ht(o);
    return Ds(i) && Xt(i) ? new Te(i) : new Te();
  }
  startActiveSpan(s, e, o, a) {
    let i, c, h;
    if (arguments.length < 2)
      return;
    arguments.length === 2 ? h = e : arguments.length === 3 ? (i = e, h = o) : (i = e, c = o, h = a);
    const f = c ?? He.active(), u = this.startSpan(s, i, f), d = ct(f, u);
    return He.with(d, h, void 0, u);
  }
}
function Ds(t) {
  return t !== null && typeof t == "object" && "spanId" in t && typeof t.spanId == "string" && "traceId" in t && typeof t.traceId == "string" && "traceFlags" in t && typeof t.traceFlags == "number";
}
const Ys = new Jt();
class Bs {
  constructor(s, e, o, a) {
    this._provider = s, this.name = e, this.version = o, this.options = a;
  }
  startSpan(s, e, o) {
    return this._getTracer().startSpan(s, e, o);
  }
  startActiveSpan(s, e, o, a) {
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
    const s = this._provider.getDelegateTracer(this.name, this.version, this.options);
    return s ? (this._delegate = s, this._delegate) : Ys;
  }
}
class Us {
  getTracer(s, e, o) {
    return new Jt();
  }
}
const qs = new Us();
class At {
  /**
   * Get a {@link ProxyTracer}
   */
  getTracer(s, e, o) {
    var a;
    return (a = this.getDelegateTracer(s, e, o)) !== null && a !== void 0 ? a : new Bs(this, s, e, o);
  }
  getDelegate() {
    var s;
    return (s = this._delegate) !== null && s !== void 0 ? s : qs;
  }
  /**
   * Set the delegate tracer provider
   */
  setDelegate(s) {
    this._delegate = s;
  }
  getDelegateTracer(s, e, o) {
    var a;
    return (a = this._delegate) === null || a === void 0 ? void 0 : a.getTracer(s, e, o);
  }
}
var De;
(function(t) {
  t[t.UNSET = 0] = "UNSET", t[t.OK = 1] = "OK", t[t.ERROR = 2] = "ERROR";
})(De || (De = {}));
const Ke = "trace";
class dt {
  /** Empty private constructor prevents end users from constructing a new instance of the API */
  constructor() {
    this._proxyTracerProvider = new At(), this.wrapSpanContext = Ws, this.isSpanContextValid = Xt, this.deleteSpan = Is, this.getSpan = lt, this.getActiveSpan = Ps, this.getSpanContext = Ht, this.setSpan = ct, this.setSpanContext = $s;
  }
  /** Get the singleton instance of the Trace API */
  static getInstance() {
    return this._instance || (this._instance = new dt()), this._instance;
  }
  /**
   * Set the current global tracer.
   *
   * @returns true if the tracer provider was successfully registered, else false
   */
  setGlobalTracerProvider(s) {
    const e = nt(Ke, this._proxyTracerProvider, we.instance());
    return e && this._proxyTracerProvider.setDelegate(s), e;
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
  getTracer(s, e) {
    return this.getTracerProvider().getTracer(s, e);
  }
  /** Remove the global tracer provider */
  disable() {
    ot(Ke, we.instance()), this._proxyTracerProvider = new At();
  }
}
const Gs = dt.getInstance(), Hs = Ze("SERVICE_NAME", "yes-links-ui") || "yes-links-ui";
let Xe = null;
const Ks = () => (Xe || (Xe = Gs.getTracer(Hs)), Xe), Zt = async (t, s, e) => Ks().startActiveSpan(t, async (a) => {
  try {
    Object.entries(s).forEach(([c, h]) => {
      a.setAttribute(c, h);
    });
    const i = await e(a);
    return a.setStatus({ code: De.OK }), i;
  } catch (i) {
    throw a.setStatus({
      code: De.ERROR,
      message: i.message
    }), a.recordException(i), i;
  } finally {
    a.end();
  }
}), na = () => ({
  error: (a) => {
    const i = a.title || "Error de Sistema";
    ne.custom((c) => /* @__PURE__ */ r.jsx(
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
    ne.custom((c) => /* @__PURE__ */ r.jsx(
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
    ne.custom((c) => /* @__PURE__ */ r.jsx(
      Ie,
      {
        type: "info",
        title: i,
        message: a,
        onDismiss: () => ne.dismiss(c)
      }
    ), { duration: 4e3 });
  },
  progress: (a, i, c) => ne.custom((h) => /* @__PURE__ */ r.jsx(
    Ie,
    {
      type: "info",
      title: a,
      message: i,
      progress: c
    }
  ), { id: `progress-${a}`, duration: 1 / 0 }),
  dismiss: (a) => ne.dismiss(a)
}), Xs = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), oa = (t = {}) => {
  const [s, e] = O([]), [o, a] = O("idle"), [i, c] = O(null), h = tt(null), f = t.limit ?? 20, u = t.tags, d = t.campaign, p = t.search, m = Qt(async () => {
    h.current && h.current.abort();
    const y = new AbortController();
    h.current = y, a("loading"), c(null), await Zt("useLinks.fetch", {
      tags: u || "none",
      campaign: d || "none",
      limit: f
    }, async () => {
      try {
        const _ = new URL("/api/v1/links", typeof window < "u" ? window.location.origin : "http://localhost");
        _.searchParams.set("limit", f.toString()), u && _.searchParams.set("tags", u), d && _.searchParams.set("campaign", d), p && _.searchParams.set("search", p);
        const k = Xs(), P = await fetch(_.toString(), {
          signal: y.signal,
          headers: {
            "x-request-id": k,
            "Content-Type": "application/json"
          }
        });
        if (!P.ok)
          throw new Error(`Failed to fetch links: ${P.status}`);
        const T = await P.json();
        y.signal.aborted || (e(T.items || []), a("success"));
      } catch (_) {
        if (_.name === "AbortError")
          return;
        a("error"), c(_);
      }
    });
  }, [u, d, p, f]);
  return be(() => (m(), () => {
    h.current && h.current.abort();
  }), [m]), { links: s, state: o, error: i, mutate: m };
};
export {
  sa as ActiveLinksPage,
  Wt as CreateLinkOverlay,
  Dt as FilterBar,
  aa as GlobalStatsPage,
  Yt as KPIStats,
  us as LinkCard,
  Bt as LinkList,
  Ut as PerformanceTrends,
  Pt as YesLinksContext,
  ra as YesLinksDashboard,
  ea as YesLinksProvider,
  st as YesLinksShell,
  fr as injectTheme,
  oa as useLinks,
  na as useNotification,
  ta as useYesLinks
};
