var Ia = Object.defineProperty;
var Aa = (e, t, r) => t in e ? Ia(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Se = (e, t, r) => Aa(e, typeof t != "symbol" ? t + "" : t, r);
import { r as f, c as Oa, f as kn, a as Nn, j as h, b as Pn, e as cn, E as ln, D as un, d as Ur, g as Fa, h as La, s as ka, i as jn, n as Br, p as Hr, k as Na, l as Pa, S as ja, m as dn, o as Da, q as za, t as Ua, u as Ba, v as Ha, T as fn, w as Ga, L as Za, x as $a } from "./emad-twin-viewer.index.DpE1Jo1q.js";
import { u as be, a as _t, _ as Gr, D as ot, V as ce, b as Wa, P as Dn, O as Zr, M as $r, I as zn, S as lr, v as Un, c as Bn, H as Xe, F as ut, d as It, L as Ge, R as Ot, e as Va, f as St, T as Wr, g as gt, h as Ya, Q as rr, B as Et, i as Ht, C as at, j as Hn, k as Gn, W as Zn, U as ar, l as Ka, m as $n, n as Or, o as Wn, p as Xa, q as qa, r as Qa, s as Ja, t as Fr, w as eo, x as to, y as hn, z as ur, A as nr, N as ro, E as no, G as ao, J as oo, K as io, X as so, Y as co, Z as pn, $ as or, a0 as lo, a1 as Vt, a2 as Vr, a3 as Vn, a4 as Yr, a5 as Yn, a6 as Kn, a7 as Xn, a8 as dr, a9 as fr, aa as qn, ab as Kr, ac as uo, ad as fo, ae as ho, af as po, ag as mo, ah as Qn, ai as go, aj as Jn, ak as ea, al as ta, am as ra, an as vo, ao as xo, ap as Mo, aq as yo, ar as wo, as as Eo, at as So, au as _o, av as bo, aw as mn } from "./emad-twin-viewer.performance-monitor.CKyrEt1L.js";
const Yt = /* @__PURE__ */ new ce(), Xr = /* @__PURE__ */ new ce(), Ro = /* @__PURE__ */ new ce(), gn = /* @__PURE__ */ new Wa();
function Co(e, t, r) {
  const a = Yt.setFromMatrixPosition(e.matrixWorld);
  a.project(t);
  const o = r.width / 2, s = r.height / 2;
  return [a.x * o + o, -(a.y * s) + s];
}
function To(e, t) {
  const r = Yt.setFromMatrixPosition(e.matrixWorld), a = Xr.setFromMatrixPosition(t.matrixWorld), o = r.sub(a), s = t.getWorldDirection(Ro);
  return o.angleTo(s) > Math.PI / 2;
}
function Io(e, t, r, a) {
  const o = Yt.setFromMatrixPosition(e.matrixWorld), s = o.clone();
  s.project(t), gn.set(s.x, s.y), r.setFromCamera(gn, t);
  const c = r.intersectObjects(a, !0);
  if (c.length) {
    const u = c[0].distance;
    return o.distanceTo(r.ray.origin) < u;
  }
  return !0;
}
function Ao(e, t) {
  if (t instanceof Zr)
    return t.zoom;
  if (t instanceof Dn) {
    const r = Yt.setFromMatrixPosition(e.matrixWorld), a = Xr.setFromMatrixPosition(t.matrixWorld), o = t.fov * Math.PI / 180, s = r.distanceTo(a);
    return 1 / (2 * Math.tan(o / 2) * s);
  } else
    return 1;
}
function Oo(e, t, r) {
  if (t instanceof Dn || t instanceof Zr) {
    const a = Yt.setFromMatrixPosition(e.matrixWorld), o = Xr.setFromMatrixPosition(t.matrixWorld), s = a.distanceTo(o), c = (r[1] - r[0]) / (t.far - t.near), u = r[1] - c * t.far;
    return Math.round(c * s + u);
  }
}
const Lr = (e) => Math.abs(e) < 1e-10 ? 0 : e;
function na(e, t, r = "") {
  let a = "matrix3d(";
  for (let o = 0; o !== 16; o++)
    a += Lr(t[o] * e.elements[o]) + (o !== 15 ? "," : ")");
  return r + a;
}
const Fo = /* @__PURE__ */ ((e) => (t) => na(t, e))([1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1]), Lo = /* @__PURE__ */ ((e) => (t, r) => na(t, e(r), "translate(-50%,-50%)"))((e) => [1 / e, 1 / e, 1 / e, 1, -1 / e, -1 / e, -1 / e, -1, 1 / e, 1 / e, 1 / e, 1, 1, 1, 1, 1]);
function ko(e) {
  return e && typeof e == "object" && "current" in e;
}
const ir = /* @__PURE__ */ f.forwardRef(({
  children: e,
  eps: t = 1e-3,
  style: r,
  className: a,
  prepend: o,
  center: s,
  fullscreen: c,
  portal: u,
  distanceFactor: d,
  sprite: l = !1,
  transform: v = !1,
  occlude: m,
  onOcclude: g,
  castShadow: _,
  receiveShadow: R,
  material: w,
  geometry: A,
  zIndexRange: T = [16777271, 0],
  calculatePosition: O = Co,
  as: j = "div",
  wrapperClass: $,
  pointerEvents: I = "auto",
  ...b
}, N) => {
  const {
    gl: x,
    camera: C,
    scene: q,
    size: W,
    raycaster: ee,
    events: B,
    viewport: k
  } = be(), [Z] = f.useState(() => document.createElement(j)), V = f.useRef(null), J = f.useRef(null), ne = f.useRef(0), K = f.useRef([0, 0]), H = f.useRef(null), de = f.useRef(null), ae = u?.current || B.connected || x.domElement.parentNode, le = f.useRef(null), Te = f.useRef(!1), Le = f.useMemo(() => m && m !== "blending" || Array.isArray(m) && m.length && ko(m[0]), [m]);
  f.useLayoutEffect(() => {
    const ge = x.domElement;
    m && m === "blending" ? (ge.style.zIndex = `${Math.floor(T[0] / 2)}`, ge.style.position = "absolute", ge.style.pointerEvents = "none") : (ge.style.zIndex = null, ge.style.position = null, ge.style.pointerEvents = null);
  }, [m]), f.useLayoutEffect(() => {
    if (J.current) {
      const ge = V.current = Oa.createRoot(Z);
      if (q.updateMatrixWorld(), v)
        Z.style.cssText = "position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";
      else {
        const te = O(J.current, C, W);
        Z.style.cssText = `position:absolute;top:0;left:0;transform:translate3d(${te[0]}px,${te[1]}px,0);transform-origin:0 0;`;
      }
      return ae && (o ? ae.prepend(Z) : ae.appendChild(Z)), () => {
        ae && ae.removeChild(Z), ge.unmount();
      };
    }
  }, [ae, v]), f.useLayoutEffect(() => {
    $ && (Z.className = $);
  }, [$]);
  const oe = f.useMemo(() => v ? {
    position: "absolute",
    top: 0,
    left: 0,
    width: W.width,
    height: W.height,
    transformStyle: "preserve-3d",
    pointerEvents: "none"
  } : {
    position: "absolute",
    transform: s ? "translate3d(-50%,-50%,0)" : "none",
    ...c && {
      top: -W.height / 2,
      left: -W.width / 2,
      width: W.width,
      height: W.height
    },
    ...r
  }, [r, s, c, W, v]), Oe = f.useMemo(() => ({
    position: "absolute",
    pointerEvents: I
  }), [I]);
  f.useLayoutEffect(() => {
    if (Te.current = !1, v) {
      var ge;
      (ge = V.current) == null || ge.render(/* @__PURE__ */ f.createElement("div", {
        ref: H,
        style: oe
      }, /* @__PURE__ */ f.createElement("div", {
        ref: de,
        style: Oe
      }, /* @__PURE__ */ f.createElement("div", {
        ref: N,
        className: a,
        style: r,
        children: e
      }))));
    } else {
      var te;
      (te = V.current) == null || te.render(/* @__PURE__ */ f.createElement("div", {
        ref: N,
        style: oe,
        className: a,
        children: e
      }));
    }
  });
  const _e = f.useRef(!0);
  _t((ge) => {
    if (J.current) {
      C.updateMatrixWorld(), J.current.updateWorldMatrix(!0, !1);
      const te = v ? K.current : O(J.current, C, W);
      if (v || Math.abs(ne.current - C.zoom) > t || Math.abs(K.current[0] - te[0]) > t || Math.abs(K.current[1] - te[1]) > t) {
        const Re = To(J.current, C);
        let Ce = !1;
        Le && (Array.isArray(m) ? Ce = m.map((Ne) => Ne.current) : m !== "blending" && (Ce = [q]));
        const Ze = _e.current;
        if (Ce) {
          const Ne = Io(J.current, C, ee, Ce);
          _e.current = Ne && !Re;
        } else
          _e.current = !Re;
        Ze !== _e.current && (g ? g(!_e.current) : Z.style.display = _e.current ? "block" : "none");
        const qe = Math.floor(T[0] / 2), st = m ? Le ? [T[0], qe] : [qe - 1, 0] : T;
        if (Z.style.zIndex = `${Oo(J.current, C, st)}`, v) {
          const [Ne, De] = [W.width / 2, W.height / 2], Ee = C.projectionMatrix.elements[5] * De, {
            isOrthographicCamera: $e,
            top: ke,
            left: dt,
            bottom: xt,
            right: kt
          } = C, Qe = Fo(C.matrixWorldInverse), Mt = $e ? `scale(${Ee})translate(${Lr(-(kt + dt) / 2)}px,${Lr((ke + xt) / 2)}px)` : `translateZ(${Ee}px)`;
          let Je = J.current.matrixWorld;
          l && (Je = C.matrixWorldInverse.clone().transpose().copyPosition(Je).scale(J.current.scale), Je.elements[3] = Je.elements[7] = Je.elements[11] = 0, Je.elements[15] = 1), Z.style.width = W.width + "px", Z.style.height = W.height + "px", Z.style.perspective = $e ? "" : `${Ee}px`, H.current && de.current && (H.current.style.transform = `${Mt}${Qe}translate(${Ne}px,${De}px)`, de.current.style.transform = Lo(Je, 1 / ((d || 10) / 400)));
        } else {
          const Ne = d === void 0 ? 1 : Ao(J.current, C) * d;
          Z.style.transform = `translate3d(${te[0]}px,${te[1]}px,0) scale(${Ne})`;
        }
        K.current = te, ne.current = C.zoom;
      }
    }
    if (!Le && le.current && !Te.current)
      if (v) {
        if (H.current) {
          const te = H.current.children[0];
          if (te != null && te.clientWidth && te != null && te.clientHeight) {
            const {
              isOrthographicCamera: Re
            } = C;
            if (Re || A)
              b.scale && (Array.isArray(b.scale) ? b.scale instanceof ce ? le.current.scale.copy(b.scale.clone().divideScalar(1)) : le.current.scale.set(1 / b.scale[0], 1 / b.scale[1], 1 / b.scale[2]) : le.current.scale.setScalar(1 / b.scale));
            else {
              const Ce = (d || 10) / 400, Ze = te.clientWidth * Ce, qe = te.clientHeight * Ce;
              le.current.scale.set(Ze, qe, 1);
            }
            Te.current = !0;
          }
        }
      } else {
        const te = Z.children[0];
        if (te != null && te.clientWidth && te != null && te.clientHeight) {
          const Re = 1 / k.factor, Ce = te.clientWidth * Re, Ze = te.clientHeight * Re;
          le.current.scale.set(Ce, Ze, 1), Te.current = !0;
        }
        le.current.lookAt(ge.camera.position);
      }
  });
  const it = f.useMemo(() => ({
    vertexShader: v ? void 0 : (
      /* glsl */
      `
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `
    ),
    fragmentShader: (
      /* glsl */
      `
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `
    )
  }), [v]);
  return /* @__PURE__ */ f.createElement("group", Gr({}, b, {
    ref: J
  }), m && !Le && /* @__PURE__ */ f.createElement("mesh", {
    castShadow: _,
    receiveShadow: R,
    ref: le
  }, A || /* @__PURE__ */ f.createElement("planeGeometry", null), w || /* @__PURE__ */ f.createElement("shaderMaterial", {
    side: ot,
    vertexShader: it.vertexShader,
    fragmentShader: it.fragmentShader
  })));
});
var Ke = Uint8Array, vt = Uint16Array, kr = Uint32Array, aa = new Ke([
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
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), oa = new Ke([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), No = new Ke([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), ia = function(e, t) {
  for (var r = new vt(31), a = 0; a < 31; ++a)
    r[a] = t += 1 << e[a - 1];
  for (var o = new kr(r[30]), a = 1; a < 30; ++a)
    for (var s = r[a]; s < r[a + 1]; ++s)
      o[s] = s - r[a] << 5 | a;
  return [r, o];
}, sa = ia(aa, 2), ca = sa[0], Po = sa[1];
ca[28] = 258, Po[258] = 28;
var jo = ia(oa, 0), Do = jo[0], Nr = new vt(32768);
for (var xe = 0; xe < 32768; ++xe) {
  var mt = (xe & 43690) >>> 1 | (xe & 21845) << 1;
  mt = (mt & 52428) >>> 2 | (mt & 13107) << 2, mt = (mt & 61680) >>> 4 | (mt & 3855) << 4, Nr[xe] = ((mt & 65280) >>> 8 | (mt & 255) << 8) >>> 1;
}
var Gt = (function(e, t, r) {
  for (var a = e.length, o = 0, s = new vt(t); o < a; ++o)
    ++s[e[o] - 1];
  var c = new vt(t);
  for (o = 0; o < t; ++o)
    c[o] = c[o - 1] + s[o - 1] << 1;
  var u;
  if (r) {
    u = new vt(1 << t);
    var d = 15 - t;
    for (o = 0; o < a; ++o)
      if (e[o])
        for (var l = o << 4 | e[o], v = t - e[o], m = c[e[o] - 1]++ << v, g = m | (1 << v) - 1; m <= g; ++m)
          u[Nr[m] >>> d] = l;
  } else
    for (u = new vt(a), o = 0; o < a; ++o)
      e[o] && (u[o] = Nr[c[e[o] - 1]++] >>> 15 - e[o]);
  return u;
}), Kt = new Ke(288);
for (var xe = 0; xe < 144; ++xe)
  Kt[xe] = 8;
for (var xe = 144; xe < 256; ++xe)
  Kt[xe] = 9;
for (var xe = 256; xe < 280; ++xe)
  Kt[xe] = 7;
for (var xe = 280; xe < 288; ++xe)
  Kt[xe] = 8;
var la = new Ke(32);
for (var xe = 0; xe < 32; ++xe)
  la[xe] = 5;
var zo = /* @__PURE__ */ Gt(Kt, 9, 1), Uo = /* @__PURE__ */ Gt(la, 5, 1), Sr = function(e) {
  for (var t = e[0], r = 1; r < e.length; ++r)
    e[r] > t && (t = e[r]);
  return t;
}, tt = function(e, t, r) {
  var a = t / 8 | 0;
  return (e[a] | e[a + 1] << 8) >> (t & 7) & r;
}, _r = function(e, t) {
  var r = t / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (t & 7);
}, Bo = function(e) {
  return (e / 8 | 0) + (e & 7 && 1);
}, Ho = function(e, t, r) {
  (r == null || r > e.length) && (r = e.length);
  var a = new (e instanceof vt ? vt : e instanceof kr ? kr : Ke)(r - t);
  return a.set(e.subarray(t, r)), a;
}, Go = function(e, t, r) {
  var a = e.length;
  if (!a || r && !r.l && a < 5)
    return t || new Ke(0);
  var o = !t || r, s = !r || r.i;
  r || (r = {}), t || (t = new Ke(a * 3));
  var c = function(oe) {
    var Oe = t.length;
    if (oe > Oe) {
      var _e = new Ke(Math.max(Oe * 2, oe));
      _e.set(t), t = _e;
    }
  }, u = r.f || 0, d = r.p || 0, l = r.b || 0, v = r.l, m = r.d, g = r.m, _ = r.n, R = a * 8;
  do {
    if (!v) {
      r.f = u = tt(e, d, 1);
      var w = tt(e, d + 1, 3);
      if (d += 3, w)
        if (w == 1)
          v = zo, m = Uo, g = 9, _ = 5;
        else if (w == 2) {
          var j = tt(e, d, 31) + 257, $ = tt(e, d + 10, 15) + 4, I = j + tt(e, d + 5, 31) + 1;
          d += 14;
          for (var b = new Ke(I), N = new Ke(19), x = 0; x < $; ++x)
            N[No[x]] = tt(e, d + x * 3, 7);
          d += $ * 3;
          for (var C = Sr(N), q = (1 << C) - 1, W = Gt(N, C, 1), x = 0; x < I; ) {
            var ee = W[tt(e, d, q)];
            d += ee & 15;
            var A = ee >>> 4;
            if (A < 16)
              b[x++] = A;
            else {
              var B = 0, k = 0;
              for (A == 16 ? (k = 3 + tt(e, d, 3), d += 2, B = b[x - 1]) : A == 17 ? (k = 3 + tt(e, d, 7), d += 3) : A == 18 && (k = 11 + tt(e, d, 127), d += 7); k--; )
                b[x++] = B;
            }
          }
          var Z = b.subarray(0, j), V = b.subarray(j);
          g = Sr(Z), _ = Sr(V), v = Gt(Z, g, 1), m = Gt(V, _, 1);
        } else
          throw "invalid block type";
      else {
        var A = Bo(d) + 4, T = e[A - 4] | e[A - 3] << 8, O = A + T;
        if (O > a) {
          if (s)
            throw "unexpected EOF";
          break;
        }
        o && c(l + T), t.set(e.subarray(A, O), l), r.b = l += T, r.p = d = O * 8;
        continue;
      }
      if (d > R) {
        if (s)
          throw "unexpected EOF";
        break;
      }
    }
    o && c(l + 131072);
    for (var J = (1 << g) - 1, ne = (1 << _) - 1, K = d; ; K = d) {
      var B = v[_r(e, d) & J], H = B >>> 4;
      if (d += B & 15, d > R) {
        if (s)
          throw "unexpected EOF";
        break;
      }
      if (!B)
        throw "invalid length/literal";
      if (H < 256)
        t[l++] = H;
      else if (H == 256) {
        K = d, v = null;
        break;
      } else {
        var de = H - 254;
        if (H > 264) {
          var x = H - 257, ae = aa[x];
          de = tt(e, d, (1 << ae) - 1) + ca[x], d += ae;
        }
        var le = m[_r(e, d) & ne], Te = le >>> 4;
        if (!le)
          throw "invalid distance";
        d += le & 15;
        var V = Do[Te];
        if (Te > 3) {
          var ae = oa[Te];
          V += _r(e, d) & (1 << ae) - 1, d += ae;
        }
        if (d > R) {
          if (s)
            throw "unexpected EOF";
          break;
        }
        o && c(l + 131072);
        for (var Le = l + de; l < Le; l += 4)
          t[l] = t[l - V], t[l + 1] = t[l + 1 - V], t[l + 2] = t[l + 2 - V], t[l + 3] = t[l + 3 - V];
        l = Le;
      }
    }
    r.l = v, r.p = K, r.b = l, v && (u = 1, r.m = g, r.d = m, r.n = _);
  } while (!u);
  return l == t.length ? t : Ho(t, 0, l);
}, Zo = /* @__PURE__ */ new Ke(0), $o = function(e) {
  if ((e[0] & 15) != 8 || e[0] >>> 4 > 7 || (e[0] << 8 | e[1]) % 31)
    throw "invalid zlib data";
  if (e[1] & 32)
    throw "invalid zlib data: preset dictionaries not supported";
};
function Qt(e, t) {
  return Go(($o(e), e.subarray(2, -4)), t);
}
var Wo = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), Vo = 0;
try {
  Wo.decode(Zo, { stream: !0 }), Vo = 1;
} catch {
}
const Yo = (e) => e && e.isCubeTexture;
class Ko extends $r {
  constructor(t, r) {
    var a, o;
    const s = Yo(t), u = ((o = s ? (a = t.image[0]) == null ? void 0 : a.width : t.image.width) != null ? o : 1024) / 4, d = Math.floor(Math.log2(u)), l = Math.pow(2, d), v = 3 * Math.max(l, 112), m = 4 * l, g = [
      s ? "#define ENVMAP_TYPE_CUBE" : "",
      `#define CUBEUV_TEXEL_WIDTH ${1 / v}`,
      `#define CUBEUV_TEXEL_HEIGHT ${1 / m}`,
      `#define CUBEUV_MAX_MIP ${d}.0`
    ], _ = (
      /* glsl */
      `
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `
    ), R = g.join(`
`) + /* glsl */
    `
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${Un >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
        }
        `, w = {
      map: { value: t },
      height: { value: r?.height || 15 },
      radius: { value: r?.radius || 100 }
    }, A = new zn(1, 16), T = new lr({
      uniforms: w,
      fragmentShader: R,
      vertexShader: _,
      side: ot
    });
    super(A, T);
  }
  set radius(t) {
    this.material.uniforms.radius.value = t;
  }
  get radius() {
    return this.material.uniforms.radius.value;
  }
  set height(t) {
    this.material.uniforms.height.value = t;
  }
  get height() {
    return this.material.uniforms.height.value;
  }
}
class Xo extends Bn {
  constructor(t) {
    super(t), this.type = Xe;
  }
  // adapted from http://www.graphics.cornell.edu/~bjw/rgbe.html
  parse(t) {
    const c = function(x, C) {
      switch (x) {
        case 1:
          throw new Error("THREE.RGBELoader: Read Error: " + (C || ""));
        case 2:
          throw new Error("THREE.RGBELoader: Write Error: " + (C || ""));
        case 3:
          throw new Error("THREE.RGBELoader: Bad File Format: " + (C || ""));
        default:
        case 4:
          throw new Error("THREE.RGBELoader: Memory Error: " + (C || ""));
      }
    }, m = function(x, C, q) {
      C = C || 1024;
      let ee = x.pos, B = -1, k = 0, Z = "", V = String.fromCharCode.apply(null, new Uint16Array(x.subarray(ee, ee + 128)));
      for (; 0 > (B = V.indexOf(`
`)) && k < C && ee < x.byteLength; )
        Z += V, k += V.length, ee += 128, V += String.fromCharCode.apply(null, new Uint16Array(x.subarray(ee, ee + 128)));
      return -1 < B ? (x.pos += k + B + 1, Z + V.slice(0, B)) : !1;
    }, g = function(x) {
      const C = /^#\?(\S+)/, q = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/, W = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/, ee = /^\s*FORMAT=(\S+)\s*$/, B = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/, k = {
        valid: 0,
        string: "",
        comments: "",
        programtype: "RGBE",
        format: "",
        gamma: 1,
        exposure: 1,
        width: 0,
        height: 0
      };
      let Z, V;
      for ((x.pos >= x.byteLength || !(Z = m(x))) && c(1, "no header found"), (V = Z.match(C)) || c(3, "bad initial token"), k.valid |= 1, k.programtype = V[1], k.string += Z + `
`; Z = m(x), Z !== !1; ) {
        if (k.string += Z + `
`, Z.charAt(0) === "#") {
          k.comments += Z + `
`;
          continue;
        }
        if ((V = Z.match(q)) && (k.gamma = parseFloat(V[1])), (V = Z.match(W)) && (k.exposure = parseFloat(V[1])), (V = Z.match(ee)) && (k.valid |= 2, k.format = V[1]), (V = Z.match(B)) && (k.valid |= 4, k.height = parseInt(V[1], 10), k.width = parseInt(V[2], 10)), k.valid & 2 && k.valid & 4)
          break;
      }
      return k.valid & 2 || c(3, "missing format specifier"), k.valid & 4 || c(3, "missing image size specifier"), k;
    }, _ = function(x, C, q) {
      const W = C;
      if (
        // run length encoding is not allowed so read flat
        W < 8 || W > 32767 || // this file is not run length encoded
        x[0] !== 2 || x[1] !== 2 || x[2] & 128
      )
        return new Uint8Array(x);
      W !== (x[2] << 8 | x[3]) && c(3, "wrong scanline width");
      const ee = new Uint8Array(4 * C * q);
      ee.length || c(4, "unable to allocate buffer space");
      let B = 0, k = 0;
      const Z = 4 * W, V = new Uint8Array(4), J = new Uint8Array(Z);
      let ne = q;
      for (; ne > 0 && k < x.byteLength; ) {
        k + 4 > x.byteLength && c(1), V[0] = x[k++], V[1] = x[k++], V[2] = x[k++], V[3] = x[k++], (V[0] != 2 || V[1] != 2 || (V[2] << 8 | V[3]) != W) && c(3, "bad rgbe scanline format");
        let K = 0, H;
        for (; K < Z && k < x.byteLength; ) {
          H = x[k++];
          const ae = H > 128;
          if (ae && (H -= 128), (H === 0 || K + H > Z) && c(3, "bad scanline data"), ae) {
            const le = x[k++];
            for (let Te = 0; Te < H; Te++)
              J[K++] = le;
          } else
            J.set(x.subarray(k, k + H), K), K += H, k += H;
        }
        const de = W;
        for (let ae = 0; ae < de; ae++) {
          let le = 0;
          ee[B] = J[ae + le], le += W, ee[B + 1] = J[ae + le], le += W, ee[B + 2] = J[ae + le], le += W, ee[B + 3] = J[ae + le], B += 4;
        }
        ne--;
      }
      return ee;
    }, R = function(x, C, q, W) {
      const ee = x[C + 3], B = Math.pow(2, ee - 128) / 255;
      q[W + 0] = x[C + 0] * B, q[W + 1] = x[C + 1] * B, q[W + 2] = x[C + 2] * B, q[W + 3] = 1;
    }, w = function(x, C, q, W) {
      const ee = x[C + 3], B = Math.pow(2, ee - 128) / 255;
      q[W + 0] = It.toHalfFloat(Math.min(x[C + 0] * B, 65504)), q[W + 1] = It.toHalfFloat(Math.min(x[C + 1] * B, 65504)), q[W + 2] = It.toHalfFloat(Math.min(x[C + 2] * B, 65504)), q[W + 3] = It.toHalfFloat(1);
    }, A = new Uint8Array(t);
    A.pos = 0;
    const T = g(A), O = T.width, j = T.height, $ = _(A.subarray(A.pos), O, j);
    let I, b, N;
    switch (this.type) {
      case ut:
        N = $.length / 4;
        const x = new Float32Array(N * 4);
        for (let q = 0; q < N; q++)
          R($, q * 4, x, q * 4);
        I = x, b = ut;
        break;
      case Xe:
        N = $.length / 4;
        const C = new Uint16Array(N * 4);
        for (let q = 0; q < N; q++)
          w($, q * 4, C, q * 4);
        I = C, b = Xe;
        break;
      default:
        throw new Error("THREE.RGBELoader: Unsupported type: " + this.type);
    }
    return {
      width: O,
      height: j,
      data: I,
      header: T.string,
      gamma: T.gamma,
      exposure: T.exposure,
      type: b
    };
  }
  setDataType(t) {
    return this.type = t, this;
  }
  load(t, r, a, o) {
    function s(c, u) {
      switch (c.type) {
        case ut:
        case Xe:
          "colorSpace" in c ? c.colorSpace = "srgb-linear" : c.encoding = 3e3, c.minFilter = Ge, c.magFilter = Ge, c.generateMipmaps = !1, c.flipY = !0;
          break;
      }
      r && r(c, u);
    }
    return super.load(t, s, a, o);
  }
}
const zt = Un >= 152;
class qo extends Bn {
  constructor(t) {
    super(t), this.type = Xe;
  }
  parse(t) {
    const C = Math.pow(2.7182818, 2.2);
    function q(n, i) {
      for (var p = 0, M = 0; M < 65536; ++M)
        (M == 0 || n[M >> 3] & 1 << (M & 7)) && (i[p++] = M);
      for (var E = p - 1; p < 65536; )
        i[p++] = 0;
      return E;
    }
    function W(n) {
      for (var i = 0; i < 16384; i++)
        n[i] = {}, n[i].len = 0, n[i].lit = 0, n[i].p = null;
    }
    const ee = { l: 0, c: 0, lc: 0 };
    function B(n, i, p, M, E) {
      for (; p < n; )
        i = i << 8 | Rt(M, E), p += 8;
      p -= n, ee.l = i >> p & (1 << n) - 1, ee.c = i, ee.lc = p;
    }
    const k = new Array(59);
    function Z(n) {
      for (var i = 0; i <= 58; ++i)
        k[i] = 0;
      for (var i = 0; i < 65537; ++i)
        k[n[i]] += 1;
      for (var p = 0, i = 58; i > 0; --i) {
        var M = p + k[i] >> 1;
        k[i] = p, p = M;
      }
      for (var i = 0; i < 65537; ++i) {
        var E = n[i];
        E > 0 && (n[i] = E | k[E]++ << 6);
      }
    }
    function V(n, i, p, M, E, S, L) {
      for (var F = p, z = 0, D = 0; E <= S; E++) {
        if (F.value - p.value > M)
          return !1;
        B(6, z, D, n, F);
        var U = ee.l;
        if (z = ee.c, D = ee.lc, L[E] = U, U == 63) {
          if (F.value - p.value > M)
            throw "Something wrong with hufUnpackEncTable";
          B(8, z, D, n, F);
          var P = ee.l + 6;
          if (z = ee.c, D = ee.lc, E + P > S + 1)
            throw "Something wrong with hufUnpackEncTable";
          for (; P--; )
            L[E++] = 0;
          E--;
        } else if (U >= 59) {
          var P = U - 59 + 2;
          if (E + P > S + 1)
            throw "Something wrong with hufUnpackEncTable";
          for (; P--; )
            L[E++] = 0;
          E--;
        }
      }
      Z(L);
    }
    function J(n) {
      return n & 63;
    }
    function ne(n) {
      return n >> 6;
    }
    function K(n, i, p, M) {
      for (; i <= p; i++) {
        var E = ne(n[i]), S = J(n[i]);
        if (E >> S)
          throw "Invalid table entry";
        if (S > 14) {
          var L = M[E >> S - 14];
          if (L.len)
            throw "Invalid table entry";
          if (L.lit++, L.p) {
            var F = L.p;
            L.p = new Array(L.lit);
            for (var z = 0; z < L.lit - 1; ++z)
              L.p[z] = F[z];
          } else
            L.p = new Array(1);
          L.p[L.lit - 1] = i;
        } else if (S)
          for (var D = 0, z = 1 << 14 - S; z > 0; z--) {
            var L = M[(E << 14 - S) + D];
            if (L.len || L.p)
              throw "Invalid table entry";
            L.len = S, L.lit = i, D++;
          }
      }
      return !0;
    }
    const H = { c: 0, lc: 0 };
    function de(n, i, p, M) {
      n = n << 8 | Rt(p, M), i += 8, H.c = n, H.lc = i;
    }
    const ae = { c: 0, lc: 0 };
    function le(n, i, p, M, E, S, L, F, z, D) {
      if (n == i) {
        M < 8 && (de(p, M, E, L), p = H.c, M = H.lc), M -= 8;
        var U = p >> M, U = new Uint8Array([U])[0];
        if (z.value + U > D)
          return !1;
        for (var P = F[z.value - 1]; U-- > 0; )
          F[z.value++] = P;
      } else if (z.value < D)
        F[z.value++] = n;
      else
        return !1;
      ae.c = p, ae.lc = M;
    }
    function Te(n) {
      return n & 65535;
    }
    function Le(n) {
      var i = Te(n);
      return i > 32767 ? i - 65536 : i;
    }
    const oe = { a: 0, b: 0 };
    function Oe(n, i) {
      var p = Le(n), M = Le(i), E = M, S = p + (E & 1) + (E >> 1), L = S, F = S - E;
      oe.a = L, oe.b = F;
    }
    function _e(n, i) {
      var p = Te(n), M = Te(i), E = p - (M >> 1) & 65535, S = M + E - 32768 & 65535;
      oe.a = S, oe.b = E;
    }
    function it(n, i, p, M, E, S, L) {
      for (var F = L < 16384, z = p > E ? E : p, D = 1, U; D <= z; )
        D <<= 1;
      for (D >>= 1, U = D, D >>= 1; D >= 1; ) {
        for (var P = 0, we = P + S * (E - U), Y = S * D, X = S * U, re = M * D, ie = M * U, fe, pe, Ae, Ue; P <= we; P += X) {
          for (var me = P, nt = P + M * (p - U); me <= nt; me += ie) {
            var ve = me + re, Fe = me + Y, lt = Fe + re;
            F ? (Oe(n[me + i], n[Fe + i]), fe = oe.a, Ae = oe.b, Oe(n[ve + i], n[lt + i]), pe = oe.a, Ue = oe.b, Oe(fe, pe), n[me + i] = oe.a, n[ve + i] = oe.b, Oe(Ae, Ue), n[Fe + i] = oe.a, n[lt + i] = oe.b) : (_e(n[me + i], n[Fe + i]), fe = oe.a, Ae = oe.b, _e(n[ve + i], n[lt + i]), pe = oe.a, Ue = oe.b, _e(fe, pe), n[me + i] = oe.a, n[ve + i] = oe.b, _e(Ae, Ue), n[Fe + i] = oe.a, n[lt + i] = oe.b);
          }
          if (p & D) {
            var Fe = me + Y;
            F ? Oe(n[me + i], n[Fe + i]) : _e(n[me + i], n[Fe + i]), fe = oe.a, n[Fe + i] = oe.b, n[me + i] = fe;
          }
        }
        if (E & D)
          for (var me = P, nt = P + M * (p - U); me <= nt; me += ie) {
            var ve = me + re;
            F ? Oe(n[me + i], n[ve + i]) : _e(n[me + i], n[ve + i]), fe = oe.a, n[ve + i] = oe.b, n[me + i] = fe;
          }
        U = D, D >>= 1;
      }
      return P;
    }
    function ge(n, i, p, M, E, S, L, F, z, D) {
      for (var U = 0, P = 0, we = F, Y = Math.trunc(E.value + (S + 7) / 8); E.value < Y; )
        for (de(U, P, p, E), U = H.c, P = H.lc; P >= 14; ) {
          var X = U >> P - 14 & 16383, re = i[X];
          if (re.len)
            P -= re.len, le(re.lit, L, U, P, p, M, E, z, D, we), U = ae.c, P = ae.lc;
          else {
            if (!re.p)
              throw "hufDecode issues";
            var ie;
            for (ie = 0; ie < re.lit; ie++) {
              for (var fe = J(n[re.p[ie]]); P < fe && E.value < Y; )
                de(U, P, p, E), U = H.c, P = H.lc;
              if (P >= fe && ne(n[re.p[ie]]) == (U >> P - fe & (1 << fe) - 1)) {
                P -= fe, le(
                  re.p[ie],
                  L,
                  U,
                  P,
                  p,
                  M,
                  E,
                  z,
                  D,
                  we
                ), U = ae.c, P = ae.lc;
                break;
              }
            }
            if (ie == re.lit)
              throw "hufDecode issues";
          }
        }
      var pe = 8 - S & 7;
      for (U >>= pe, P -= pe; P > 0; ) {
        var re = i[U << 14 - P & 16383];
        if (re.len)
          P -= re.len, le(re.lit, L, U, P, p, M, E, z, D, we), U = ae.c, P = ae.lc;
        else
          throw "hufDecode issues";
      }
      return !0;
    }
    function te(n, i, p, M, E, S) {
      var L = { value: 0 }, F = p.value, z = Pe(i, p), D = Pe(i, p);
      p.value += 4;
      var U = Pe(i, p);
      if (p.value += 4, z < 0 || z >= 65537 || D < 0 || D >= 65537)
        throw "Something wrong with HUF_ENCSIZE";
      var P = new Array(65537), we = new Array(16384);
      W(we);
      var Y = M - (p.value - F);
      if (V(n, i, p, Y, z, D, P), U > 8 * (M - (p.value - F)))
        throw "Something wrong with hufUncompress";
      K(P, z, D, we), ge(P, we, n, i, p, U, D, S, E, L);
    }
    function Re(n, i, p) {
      for (var M = 0; M < p; ++M)
        i[M] = n[i[M]];
    }
    function Ce(n) {
      for (var i = 1; i < n.length; i++) {
        var p = n[i - 1] + n[i] - 128;
        n[i] = p;
      }
    }
    function Ze(n, i) {
      for (var p = 0, M = Math.floor((n.length + 1) / 2), E = 0, S = n.length - 1; !(E > S || (i[E++] = n[p++], E > S)); )
        i[E++] = n[M++];
    }
    function qe(n) {
      for (var i = n.byteLength, p = new Array(), M = 0, E = new DataView(n); i > 0; ) {
        var S = E.getInt8(M++);
        if (S < 0) {
          var L = -S;
          i -= L + 1;
          for (var F = 0; F < L; F++)
            p.push(E.getUint8(M++));
        } else {
          var L = S;
          i -= 2;
          for (var z = E.getUint8(M++), F = 0; F < L + 1; F++)
            p.push(z);
        }
      }
      return p;
    }
    function st(n, i, p, M, E, S) {
      var ve = new DataView(S.buffer), L = p[n.idx[0]].width, F = p[n.idx[0]].height, z = 3, D = Math.floor(L / 8), U = Math.ceil(L / 8), P = Math.ceil(F / 8), we = L - (U - 1) * 8, Y = F - (P - 1) * 8, X = { value: 0 }, re = new Array(z), ie = new Array(z), fe = new Array(z), pe = new Array(z), Ae = new Array(z);
      for (let he = 0; he < z; ++he)
        Ae[he] = i[n.idx[he]], re[he] = he < 1 ? 0 : re[he - 1] + U * P, ie[he] = new Float32Array(64), fe[he] = new Uint16Array(64), pe[he] = new Uint16Array(U * 64);
      for (let he = 0; he < P; ++he) {
        var Ue = 8;
        he == P - 1 && (Ue = Y);
        var me = 8;
        for (let Me = 0; Me < U; ++Me) {
          Me == U - 1 && (me = we);
          for (let ue = 0; ue < z; ++ue)
            fe[ue].fill(0), fe[ue][0] = E[re[ue]++], Ne(X, M, fe[ue]), De(fe[ue], ie[ue]), Ee(ie[ue]);
          $e(ie);
          for (let ue = 0; ue < z; ++ue)
            ke(ie[ue], pe[ue], Me * 64);
        }
        let je = 0;
        for (let Me = 0; Me < z; ++Me) {
          const ue = p[n.idx[Me]].type;
          for (let Ve = 8 * he; Ve < 8 * he + Ue; ++Ve) {
            je = Ae[Me][Ve];
            for (let yt = 0; yt < D; ++yt) {
              const He = yt * 64 + (Ve & 7) * 8;
              ve.setUint16(je + 0 * ue, pe[Me][He + 0], !0), ve.setUint16(je + 2 * ue, pe[Me][He + 1], !0), ve.setUint16(je + 4 * ue, pe[Me][He + 2], !0), ve.setUint16(je + 6 * ue, pe[Me][He + 3], !0), ve.setUint16(je + 8 * ue, pe[Me][He + 4], !0), ve.setUint16(je + 10 * ue, pe[Me][He + 5], !0), ve.setUint16(je + 12 * ue, pe[Me][He + 6], !0), ve.setUint16(je + 14 * ue, pe[Me][He + 7], !0), je += 16 * ue;
            }
          }
          if (D != U)
            for (let Ve = 8 * he; Ve < 8 * he + Ue; ++Ve) {
              const yt = Ae[Me][Ve] + 8 * D * 2 * ue, He = D * 64 + (Ve & 7) * 8;
              for (let pt = 0; pt < me; ++pt)
                ve.setUint16(yt + pt * 2 * ue, pe[Me][He + pt], !0);
            }
        }
      }
      for (var nt = new Uint16Array(L), ve = new DataView(S.buffer), Fe = 0; Fe < z; ++Fe) {
        p[n.idx[Fe]].decoded = !0;
        var lt = p[n.idx[Fe]].type;
        if (p[Fe].type == 2)
          for (var Dt = 0; Dt < F; ++Dt) {
            const he = Ae[Fe][Dt];
            for (var We = 0; We < L; ++We)
              nt[We] = ve.getUint16(he + We * 2 * lt, !0);
            for (var We = 0; We < L; ++We)
              ve.setFloat32(he + We * 2 * lt, G(nt[We]), !0);
          }
      }
    }
    function Ne(n, i, p) {
      for (var M, E = 1; E < 64; )
        M = i[n.value], M == 65280 ? E = 64 : M >> 8 == 255 ? E += M & 255 : (p[E] = M, E++), n.value++;
    }
    function De(n, i) {
      i[0] = G(n[0]), i[1] = G(n[1]), i[2] = G(n[5]), i[3] = G(n[6]), i[4] = G(n[14]), i[5] = G(n[15]), i[6] = G(n[27]), i[7] = G(n[28]), i[8] = G(n[2]), i[9] = G(n[4]), i[10] = G(n[7]), i[11] = G(n[13]), i[12] = G(n[16]), i[13] = G(n[26]), i[14] = G(n[29]), i[15] = G(n[42]), i[16] = G(n[3]), i[17] = G(n[8]), i[18] = G(n[12]), i[19] = G(n[17]), i[20] = G(n[25]), i[21] = G(n[30]), i[22] = G(n[41]), i[23] = G(n[43]), i[24] = G(n[9]), i[25] = G(n[11]), i[26] = G(n[18]), i[27] = G(n[24]), i[28] = G(n[31]), i[29] = G(n[40]), i[30] = G(n[44]), i[31] = G(n[53]), i[32] = G(n[10]), i[33] = G(n[19]), i[34] = G(n[23]), i[35] = G(n[32]), i[36] = G(n[39]), i[37] = G(n[45]), i[38] = G(n[52]), i[39] = G(n[54]), i[40] = G(n[20]), i[41] = G(n[22]), i[42] = G(n[33]), i[43] = G(n[38]), i[44] = G(n[46]), i[45] = G(n[51]), i[46] = G(n[55]), i[47] = G(n[60]), i[48] = G(n[21]), i[49] = G(n[34]), i[50] = G(n[37]), i[51] = G(n[47]), i[52] = G(n[50]), i[53] = G(n[56]), i[54] = G(n[59]), i[55] = G(n[61]), i[56] = G(n[35]), i[57] = G(n[36]), i[58] = G(n[48]), i[59] = G(n[49]), i[60] = G(n[57]), i[61] = G(n[58]), i[62] = G(n[62]), i[63] = G(n[63]);
    }
    function Ee(n) {
      const i = 0.5 * Math.cos(0.7853975), p = 0.5 * Math.cos(3.14159 / 16), M = 0.5 * Math.cos(3.14159 / 8), E = 0.5 * Math.cos(3 * 3.14159 / 16), S = 0.5 * Math.cos(5 * 3.14159 / 16), L = 0.5 * Math.cos(3 * 3.14159 / 8), F = 0.5 * Math.cos(7 * 3.14159 / 16);
      for (var z = new Array(4), D = new Array(4), U = new Array(4), P = new Array(4), we = 0; we < 8; ++we) {
        var Y = we * 8;
        z[0] = M * n[Y + 2], z[1] = L * n[Y + 2], z[2] = M * n[Y + 6], z[3] = L * n[Y + 6], D[0] = p * n[Y + 1] + E * n[Y + 3] + S * n[Y + 5] + F * n[Y + 7], D[1] = E * n[Y + 1] - F * n[Y + 3] - p * n[Y + 5] - S * n[Y + 7], D[2] = S * n[Y + 1] - p * n[Y + 3] + F * n[Y + 5] + E * n[Y + 7], D[3] = F * n[Y + 1] - S * n[Y + 3] + E * n[Y + 5] - p * n[Y + 7], U[0] = i * (n[Y + 0] + n[Y + 4]), U[3] = i * (n[Y + 0] - n[Y + 4]), U[1] = z[0] + z[3], U[2] = z[1] - z[2], P[0] = U[0] + U[1], P[1] = U[3] + U[2], P[2] = U[3] - U[2], P[3] = U[0] - U[1], n[Y + 0] = P[0] + D[0], n[Y + 1] = P[1] + D[1], n[Y + 2] = P[2] + D[2], n[Y + 3] = P[3] + D[3], n[Y + 4] = P[3] - D[3], n[Y + 5] = P[2] - D[2], n[Y + 6] = P[1] - D[1], n[Y + 7] = P[0] - D[0];
      }
      for (var X = 0; X < 8; ++X)
        z[0] = M * n[16 + X], z[1] = L * n[16 + X], z[2] = M * n[48 + X], z[3] = L * n[48 + X], D[0] = p * n[8 + X] + E * n[24 + X] + S * n[40 + X] + F * n[56 + X], D[1] = E * n[8 + X] - F * n[24 + X] - p * n[40 + X] - S * n[56 + X], D[2] = S * n[8 + X] - p * n[24 + X] + F * n[40 + X] + E * n[56 + X], D[3] = F * n[8 + X] - S * n[24 + X] + E * n[40 + X] - p * n[56 + X], U[0] = i * (n[X] + n[32 + X]), U[3] = i * (n[X] - n[32 + X]), U[1] = z[0] + z[3], U[2] = z[1] - z[2], P[0] = U[0] + U[1], P[1] = U[3] + U[2], P[2] = U[3] - U[2], P[3] = U[0] - U[1], n[0 + X] = P[0] + D[0], n[8 + X] = P[1] + D[1], n[16 + X] = P[2] + D[2], n[24 + X] = P[3] + D[3], n[32 + X] = P[3] - D[3], n[40 + X] = P[2] - D[2], n[48 + X] = P[1] - D[1], n[56 + X] = P[0] - D[0];
    }
    function $e(n) {
      for (var i = 0; i < 64; ++i) {
        var p = n[0][i], M = n[1][i], E = n[2][i];
        n[0][i] = p + 1.5747 * E, n[1][i] = p - 0.1873 * M - 0.4682 * E, n[2][i] = p + 1.8556 * M;
      }
    }
    function ke(n, i, p) {
      for (var M = 0; M < 64; ++M)
        i[p + M] = It.toHalfFloat(dt(n[M]));
    }
    function dt(n) {
      return n <= 1 ? Math.sign(n) * Math.pow(Math.abs(n), 2.2) : Math.sign(n) * Math.pow(C, Math.abs(n) - 1);
    }
    function xt(n) {
      return new DataView(n.array.buffer, n.offset.value, n.size);
    }
    function kt(n) {
      var i = n.viewer.buffer.slice(n.offset.value, n.offset.value + n.size), p = new Uint8Array(qe(i)), M = new Uint8Array(p.length);
      return Ce(p), Ze(p, M), new DataView(M.buffer);
    }
    function Qe(n) {
      var i = n.array.slice(n.offset.value, n.offset.value + n.size), p = Qt(i), M = new Uint8Array(p.length);
      return Ce(p), Ze(p, M), new DataView(M.buffer);
    }
    function Mt(n) {
      for (var i = n.viewer, p = { value: n.offset.value }, M = new Uint16Array(n.width * n.scanlineBlockSize * (n.channels * n.type)), E = new Uint8Array(8192), S = 0, L = new Array(n.channels), F = 0; F < n.channels; F++)
        L[F] = {}, L[F].start = S, L[F].end = L[F].start, L[F].nx = n.width, L[F].ny = n.lines, L[F].size = n.type, S += L[F].nx * L[F].ny * L[F].size;
      var z = ct(i, p), D = ct(i, p);
      if (D >= 8192)
        throw "Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";
      if (z <= D)
        for (var F = 0; F < D - z + 1; F++)
          E[F + z] = rt(i, p);
      var U = new Uint16Array(65536), P = q(E, U), we = Pe(i, p);
      te(n.array, i, p, we, M, S);
      for (var F = 0; F < n.channels; ++F)
        for (var Y = L[F], X = 0; X < L[F].size; ++X)
          it(M, Y.start + X, Y.nx, Y.size, Y.ny, Y.nx * Y.size, P);
      Re(U, M, S);
      for (var re = 0, ie = new Uint8Array(M.buffer.byteLength), fe = 0; fe < n.lines; fe++)
        for (var pe = 0; pe < n.channels; pe++) {
          var Y = L[pe], Ae = Y.nx * Y.size, Ue = new Uint8Array(M.buffer, Y.end * 2, Ae * 2);
          ie.set(Ue, re), re += Ae * 2, Y.end += Ae;
        }
      return new DataView(ie.buffer);
    }
    function Je(n) {
      var i = n.array.slice(n.offset.value, n.offset.value + n.size), p = Qt(i);
      const M = n.lines * n.channels * n.width, E = n.type == 1 ? new Uint16Array(M) : new Uint32Array(M);
      let S = 0, L = 0;
      const F = new Array(4);
      for (let z = 0; z < n.lines; z++)
        for (let D = 0; D < n.channels; D++) {
          let U = 0;
          switch (n.type) {
            case 1:
              F[0] = S, F[1] = F[0] + n.width, S = F[1] + n.width;
              for (let P = 0; P < n.width; ++P) {
                const we = p[F[0]++] << 8 | p[F[1]++];
                U += we, E[L] = U, L++;
              }
              break;
            case 2:
              F[0] = S, F[1] = F[0] + n.width, F[2] = F[1] + n.width, S = F[2] + n.width;
              for (let P = 0; P < n.width; ++P) {
                const we = p[F[0]++] << 24 | p[F[1]++] << 16 | p[F[2]++] << 8;
                U += we, E[L] = U, L++;
              }
              break;
          }
        }
      return new DataView(E.buffer);
    }
    function Nt(n) {
      var i = n.viewer, p = { value: n.offset.value }, M = new Uint8Array(n.width * n.lines * (n.channels * n.type * 2)), E = {
        version: Be(i, p),
        unknownUncompressedSize: Be(i, p),
        unknownCompressedSize: Be(i, p),
        acCompressedSize: Be(i, p),
        dcCompressedSize: Be(i, p),
        rleCompressedSize: Be(i, p),
        rleUncompressedSize: Be(i, p),
        rleRawSize: Be(i, p),
        totalAcUncompressedCount: Be(i, p),
        totalDcUncompressedCount: Be(i, p),
        acCompression: Be(i, p)
      };
      if (E.version < 2)
        throw "EXRLoader.parse: " + jt.compression + " version " + E.version + " is unsupported";
      for (var S = new Array(), L = ct(i, p) - 2; L > 0; ) {
        var F = bt(i.buffer, p), z = rt(i, p), D = z >> 2 & 3, U = (z >> 4) - 1, P = new Int8Array([U])[0], we = rt(i, p);
        S.push({
          name: F,
          index: P,
          type: we,
          compression: D
        }), L -= F.length + 3;
      }
      for (var Y = jt.channels, X = new Array(n.channels), re = 0; re < n.channels; ++re) {
        var ie = X[re] = {}, fe = Y[re];
        ie.name = fe.name, ie.compression = 0, ie.decoded = !1, ie.type = fe.pixelType, ie.pLinear = fe.pLinear, ie.width = n.width, ie.height = n.lines;
      }
      for (var pe = {
        idx: new Array(3)
      }, Ae = 0; Ae < n.channels; ++Ae)
        for (var ie = X[Ae], re = 0; re < S.length; ++re) {
          var Ue = S[re];
          ie.name == Ue.name && (ie.compression = Ue.compression, Ue.index >= 0 && (pe.idx[Ue.index] = Ae), ie.offset = Ae);
        }
      if (E.acCompressedSize > 0)
        switch (E.acCompression) {
          case 0:
            var ve = new Uint16Array(E.totalAcUncompressedCount);
            te(
              n.array,
              i,
              p,
              E.acCompressedSize,
              ve,
              E.totalAcUncompressedCount
            );
            break;
          case 1:
            var me = n.array.slice(p.value, p.value + E.totalAcUncompressedCount), nt = Qt(me), ve = new Uint16Array(nt.buffer);
            p.value += E.totalAcUncompressedCount;
            break;
        }
      if (E.dcCompressedSize > 0) {
        var Fe = {
          array: n.array,
          offset: p,
          size: E.dcCompressedSize
        }, lt = new Uint16Array(Qe(Fe).buffer);
        p.value += E.dcCompressedSize;
      }
      if (E.rleRawSize > 0) {
        var me = n.array.slice(p.value, p.value + E.rleCompressedSize), nt = Qt(me), Dt = qe(nt.buffer);
        p.value += E.rleCompressedSize;
      }
      for (var We = 0, he = new Array(X.length), re = 0; re < he.length; ++re)
        he[re] = new Array();
      for (var je = 0; je < n.lines; ++je)
        for (var Me = 0; Me < X.length; ++Me)
          he[Me].push(We), We += X[Me].width * n.type * 2;
      st(pe, he, X, ve, lt, M);
      for (var re = 0; re < X.length; ++re) {
        var ie = X[re];
        if (!ie.decoded)
          switch (ie.compression) {
            case 2:
              for (var ue = 0, Ve = 0, je = 0; je < n.lines; ++je) {
                for (var yt = he[re][ue], He = 0; He < ie.width; ++He) {
                  for (var pt = 0; pt < 2 * ie.type; ++pt)
                    M[yt++] = Dt[Ve + pt * ie.width * ie.height];
                  Ve++;
                }
                ue++;
              }
              break;
            case 1:
            default:
              throw "EXRLoader.parse: unsupported channel compression";
          }
      }
      return new DataView(M.buffer);
    }
    function bt(n, i) {
      for (var p = new Uint8Array(n), M = 0; p[i.value + M] != 0; )
        M += 1;
      var E = new TextDecoder().decode(p.slice(i.value, i.value + M));
      return i.value = i.value + M + 1, E;
    }
    function mr(n, i, p) {
      var M = new TextDecoder().decode(new Uint8Array(n).slice(i.value, i.value + p));
      return i.value = i.value + p, M;
    }
    function gr(n, i) {
      var p = ft(n, i), M = Pe(n, i);
      return [p, M];
    }
    function vr(n, i) {
      var p = Pe(n, i), M = Pe(n, i);
      return [p, M];
    }
    function ft(n, i) {
      var p = n.getInt32(i.value, !0);
      return i.value = i.value + 4, p;
    }
    function Pe(n, i) {
      var p = n.getUint32(i.value, !0);
      return i.value = i.value + 4, p;
    }
    function Rt(n, i) {
      var p = n[i.value];
      return i.value = i.value + 1, p;
    }
    function rt(n, i) {
      var p = n.getUint8(i.value);
      return i.value = i.value + 1, p;
    }
    const Be = function(n, i) {
      let p;
      return "getBigInt64" in DataView.prototype ? p = Number(n.getBigInt64(i.value, !0)) : p = n.getUint32(i.value + 4, !0) + Number(n.getUint32(i.value, !0) << 32), i.value += 8, p;
    };
    function ye(n, i) {
      var p = n.getFloat32(i.value, !0);
      return i.value += 4, p;
    }
    function qt(n, i) {
      return It.toHalfFloat(ye(n, i));
    }
    function G(n) {
      var i = (n & 31744) >> 10, p = n & 1023;
      return (n >> 15 ? -1 : 1) * (i ? i === 31 ? p ? NaN : 1 / 0 : Math.pow(2, i - 15) * (1 + p / 1024) : 6103515625e-14 * (p / 1024));
    }
    function ct(n, i) {
      var p = n.getUint16(i.value, !0);
      return i.value += 2, p;
    }
    function xr(n, i) {
      return G(ct(n, i));
    }
    function Mr(n, i, p, M) {
      for (var E = p.value, S = []; p.value < E + M - 1; ) {
        var L = bt(i, p), F = ft(n, p), z = rt(n, p);
        p.value += 3;
        var D = ft(n, p), U = ft(n, p);
        S.push({
          name: L,
          pixelType: F,
          pLinear: z,
          xSampling: D,
          ySampling: U
        });
      }
      return p.value += 1, S;
    }
    function yr(n, i) {
      var p = ye(n, i), M = ye(n, i), E = ye(n, i), S = ye(n, i), L = ye(n, i), F = ye(n, i), z = ye(n, i), D = ye(n, i);
      return {
        redX: p,
        redY: M,
        greenX: E,
        greenY: S,
        blueX: L,
        blueY: F,
        whiteX: z,
        whiteY: D
      };
    }
    function wr(n, i) {
      var p = [
        "NO_COMPRESSION",
        "RLE_COMPRESSION",
        "ZIPS_COMPRESSION",
        "ZIP_COMPRESSION",
        "PIZ_COMPRESSION",
        "PXR24_COMPRESSION",
        "B44_COMPRESSION",
        "B44A_COMPRESSION",
        "DWAA_COMPRESSION",
        "DWAB_COMPRESSION"
      ], M = rt(n, i);
      return p[M];
    }
    function y(n, i) {
      var p = Pe(n, i), M = Pe(n, i), E = Pe(n, i), S = Pe(n, i);
      return { xMin: p, yMin: M, xMax: E, yMax: S };
    }
    function Q(n, i) {
      var p = ["INCREASING_Y"], M = rt(n, i);
      return p[M];
    }
    function ze(n, i) {
      var p = ye(n, i), M = ye(n, i);
      return [p, M];
    }
    function Ie(n, i) {
      var p = ye(n, i), M = ye(n, i), E = ye(n, i);
      return [p, M, E];
    }
    function ht(n, i, p, M, E) {
      if (M === "string" || M === "stringvector" || M === "iccProfile")
        return mr(i, p, E);
      if (M === "chlist")
        return Mr(n, i, p, E);
      if (M === "chromaticities")
        return yr(n, p);
      if (M === "compression")
        return wr(n, p);
      if (M === "box2i")
        return y(n, p);
      if (M === "lineOrder")
        return Q(n, p);
      if (M === "float")
        return ye(n, p);
      if (M === "v2f")
        return ze(n, p);
      if (M === "v3f")
        return Ie(n, p);
      if (M === "int")
        return ft(n, p);
      if (M === "rational")
        return gr(n, p);
      if (M === "timecode")
        return vr(n, p);
      if (M === "preview")
        return p.value += E, "skipped";
      p.value += E;
    }
    function Er(n, i, p) {
      const M = {};
      if (n.getUint32(0, !0) != 20000630)
        throw "THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";
      M.version = n.getUint8(4);
      const E = n.getUint8(5);
      M.spec = {
        singleTile: !!(E & 2),
        longName: !!(E & 4),
        deepFormat: !!(E & 8),
        multiPart: !!(E & 16)
      }, p.value = 8;
      for (var S = !0; S; ) {
        var L = bt(i, p);
        if (L == 0)
          S = !1;
        else {
          var F = bt(i, p), z = Pe(n, p), D = ht(n, i, p, F, z);
          D === void 0 ? console.warn(`EXRLoader.parse: skipped unknown header attribute type '${F}'.`) : M[L] = D;
        }
      }
      if ((E & -5) != 0)
        throw console.error("EXRHeader:", M), "THREE.EXRLoader: provided file is currently unsupported.";
      return M;
    }
    function et(n, i, p, M, E) {
      const S = {
        size: 0,
        viewer: i,
        array: p,
        offset: M,
        width: n.dataWindow.xMax - n.dataWindow.xMin + 1,
        height: n.dataWindow.yMax - n.dataWindow.yMin + 1,
        channels: n.channels.length,
        bytesPerLine: null,
        lines: null,
        inputSize: null,
        type: n.channels[0].pixelType,
        uncompress: null,
        getter: null,
        format: null,
        [zt ? "colorSpace" : "encoding"]: null
      };
      switch (n.compression) {
        case "NO_COMPRESSION":
          S.lines = 1, S.uncompress = xt;
          break;
        case "RLE_COMPRESSION":
          S.lines = 1, S.uncompress = kt;
          break;
        case "ZIPS_COMPRESSION":
          S.lines = 1, S.uncompress = Qe;
          break;
        case "ZIP_COMPRESSION":
          S.lines = 16, S.uncompress = Qe;
          break;
        case "PIZ_COMPRESSION":
          S.lines = 32, S.uncompress = Mt;
          break;
        case "PXR24_COMPRESSION":
          S.lines = 16, S.uncompress = Je;
          break;
        case "DWAA_COMPRESSION":
          S.lines = 32, S.uncompress = Nt;
          break;
        case "DWAB_COMPRESSION":
          S.lines = 256, S.uncompress = Nt;
          break;
        default:
          throw "EXRLoader.parse: " + n.compression + " is unsupported";
      }
      if (S.scanlineBlockSize = S.lines, S.type == 1)
        switch (E) {
          case ut:
            S.getter = xr, S.inputSize = 2;
            break;
          case Xe:
            S.getter = ct, S.inputSize = 2;
            break;
        }
      else if (S.type == 2)
        switch (E) {
          case ut:
            S.getter = ye, S.inputSize = 4;
            break;
          case Xe:
            S.getter = qt, S.inputSize = 4;
        }
      else
        throw "EXRLoader.parse: unsupported pixelType " + S.type + " for " + n.compression + ".";
      S.blockCount = (n.dataWindow.yMax + 1) / S.scanlineBlockSize;
      for (var L = 0; L < S.blockCount; L++)
        Be(i, M);
      S.outputChannels = S.channels == 3 ? 4 : S.channels;
      const F = S.width * S.height * S.outputChannels;
      switch (E) {
        case ut:
          S.byteArray = new Float32Array(F), S.channels < S.outputChannels && S.byteArray.fill(1, 0, F);
          break;
        case Xe:
          S.byteArray = new Uint16Array(F), S.channels < S.outputChannels && S.byteArray.fill(15360, 0, F);
          break;
        default:
          console.error("THREE.EXRLoader: unsupported type: ", E);
          break;
      }
      return S.bytesPerLine = S.width * S.inputSize * S.channels, S.outputChannels == 4 ? S.format = Ot : S.format = Va, zt ? S.colorSpace = "srgb-linear" : S.encoding = 3e3, S;
    }
    const Ct = new DataView(t), Ca = new Uint8Array(t), Pt = { value: 0 }, jt = Er(Ct, t, Pt), se = et(jt, Ct, Ca, Pt, this.type), sn = { value: 0 }, Ta = { R: 0, G: 1, B: 2, A: 3, Y: 0 };
    for (let n = 0; n < se.height / se.scanlineBlockSize; n++) {
      const i = Pe(Ct, Pt);
      se.size = Pe(Ct, Pt), se.lines = i + se.scanlineBlockSize > se.height ? se.height - i : se.scanlineBlockSize;
      const M = se.size < se.lines * se.bytesPerLine ? se.uncompress(se) : xt(se);
      Pt.value += se.size;
      for (let E = 0; E < se.scanlineBlockSize; E++) {
        const S = E + n * se.scanlineBlockSize;
        if (S >= se.height)
          break;
        for (let L = 0; L < se.channels; L++) {
          const F = Ta[jt.channels[L].name];
          for (let z = 0; z < se.width; z++) {
            sn.value = (E * (se.channels * se.width) + L * se.width + z) * se.inputSize;
            const D = (se.height - 1 - S) * (se.width * se.outputChannels) + z * se.outputChannels + F;
            se.byteArray[D] = se.getter(M, sn);
          }
        }
      }
    }
    return {
      header: jt,
      width: se.width,
      height: se.height,
      data: se.byteArray,
      format: se.format,
      [zt ? "colorSpace" : "encoding"]: se[zt ? "colorSpace" : "encoding"],
      type: this.type
    };
  }
  setDataType(t) {
    return this.type = t, this;
  }
  load(t, r, a, o) {
    function s(c, u) {
      zt ? c.colorSpace = u.colorSpace : c.encoding = u.encoding, c.minFilter = Ge, c.magFilter = Ge, c.generateMipmaps = !1, c.flipY = !1, r && r(c, u);
    }
    return super.load(t, s, a, o);
  }
}
const br = (e) => e === Object(e) && !Array.isArray(e) && typeof e != "function";
function hr(e, t) {
  const r = be((s) => s.gl), a = St(Wr, br(e) ? Object.values(e) : e);
  return f.useLayoutEffect(() => {
    t?.(a);
  }, [t]), f.useEffect(() => {
    if ("initTexture" in r) {
      let s = [];
      Array.isArray(a) ? s = a : a instanceof gt ? s = [a] : br(a) && (s = Object.values(a)), s.forEach((c) => {
        c instanceof gt && r.initTexture(c);
      });
    }
  }, [r, a]), f.useMemo(() => {
    if (br(e)) {
      const s = {};
      let c = 0;
      for (const u in e) s[u] = a[c++];
      return s;
    } else
      return a;
  }, [e, a]);
}
hr.preload = (e) => St.preload(Wr, e);
hr.clear = (e) => St.clear(Wr, e);
const Qo = (e) => typeof e == "function", Jo = /* @__PURE__ */ f.forwardRef(({
  envMap: e,
  resolution: t = 256,
  frames: r = 1 / 0,
  children: a,
  makeDefault: o,
  ...s
}, c) => {
  const u = be(({
    set: A
  }) => A), d = be(({
    camera: A
  }) => A), l = be(({
    size: A
  }) => A), v = f.useRef(null);
  f.useImperativeHandle(c, () => v.current, []);
  const m = f.useRef(null), g = Ya(t);
  f.useLayoutEffect(() => {
    s.manual || v.current.updateProjectionMatrix();
  }, [l, s]), f.useLayoutEffect(() => {
    v.current.updateProjectionMatrix();
  }), f.useLayoutEffect(() => {
    if (o) {
      const A = d;
      return u(() => ({
        camera: v.current
      })), () => u(() => ({
        camera: A
      }));
    }
  }, [v, o, u]);
  let _ = 0, R = null;
  const w = Qo(a);
  return _t((A) => {
    w && (r === 1 / 0 || _ < r) && (m.current.visible = !1, A.gl.setRenderTarget(g), R = A.scene.background, e && (A.scene.background = e), A.gl.render(A.scene, v.current), A.scene.background = R, A.gl.setRenderTarget(null), m.current.visible = !0, _++);
  }), /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement("orthographicCamera", Gr({
    left: l.width / -2,
    right: l.width / 2,
    top: l.height / 2,
    bottom: l.height / -2,
    ref: v
  }, s), !w && a), /* @__PURE__ */ f.createElement("group", {
    ref: m
  }, w && a(g.texture)));
});
var Ye = /* @__PURE__ */ (function(e) {
  return e[e.NONE = 0] = "NONE", e[e.START = 1] = "START", e[e.ACTIVE = 2] = "ACTIVE", e;
})(Ye || {});
const Tt = (e) => e && e.isOrthographicCamera, ei = (e) => e && e.isBox3, ti = (e) => 1 - Math.exp(-5 * e) + 7e-3 * e, ua = /* @__PURE__ */ f.createContext(null);
function vn({
  children: e,
  maxDuration: t = 1,
  margin: r = 1.2,
  observe: a,
  fit: o,
  clip: s,
  interpolateFunc: c = ti,
  onFit: u
}) {
  const d = f.useRef(null), {
    camera: l,
    size: v,
    invalidate: m
  } = be(), g = be((I) => I.controls), _ = f.useRef(u);
  _.current = u;
  const R = f.useRef({
    camPos: new ce(),
    camRot: new rr(),
    camZoom: 1
  }), w = f.useRef({
    camPos: void 0,
    camRot: void 0,
    camZoom: void 0,
    camUp: void 0,
    target: void 0
  }), A = f.useRef(Ye.NONE), T = f.useRef(0), [O] = f.useState(() => new Et()), j = f.useMemo(() => {
    function I() {
      const b = O.getSize(new ce()), N = O.getCenter(new ce()), x = Math.max(b.x, b.y, b.z), C = Tt(l) ? x * 4 : x / (2 * Math.atan(Math.PI * l.fov / 360)), q = Tt(l) ? x * 4 : C / l.aspect, W = r * Math.max(C, q);
      return {
        box: O,
        size: b,
        center: N,
        distance: W
      };
    }
    return {
      getSize: I,
      refresh(b) {
        if (ei(b)) O.copy(b);
        else {
          const N = b || d.current;
          if (!N) return this;
          N.updateWorldMatrix(!0, !0), O.setFromObject(N);
        }
        if (O.isEmpty()) {
          const N = l.position.length() || 10;
          O.setFromCenterAndSize(new ce(), new ce(N, N, N));
        }
        return R.current.camPos.copy(l.position), R.current.camRot.copy(l.quaternion), Tt(l) && (R.current.camZoom = l.zoom), w.current.camPos = void 0, w.current.camRot = void 0, w.current.camZoom = void 0, w.current.camUp = void 0, w.current.target = void 0, this;
      },
      reset() {
        const {
          center: b,
          distance: N
        } = I(), x = l.position.clone().sub(b).normalize();
        w.current.camPos = b.clone().addScaledVector(x, N), w.current.target = b.clone();
        const C = new Ht().lookAt(w.current.camPos, w.current.target, l.up);
        return w.current.camRot = new rr().setFromRotationMatrix(C), A.current = Ye.START, T.current = 0, this;
      },
      moveTo(b) {
        return w.current.camPos = Array.isArray(b) ? new ce(...b) : b.clone(), A.current = Ye.START, T.current = 0, this;
      },
      lookAt({
        target: b,
        up: N
      }) {
        w.current.target = Array.isArray(b) ? new ce(...b) : b.clone(), N ? w.current.camUp = Array.isArray(N) ? new ce(...N) : N.clone() : w.current.camUp = l.up.clone();
        const x = new Ht().lookAt(w.current.camPos || l.position, w.current.target, w.current.camUp);
        return w.current.camRot = new rr().setFromRotationMatrix(x), A.current = Ye.START, T.current = 0, this;
      },
      /**
       * @deprecated Use moveTo and lookAt instead
       */
      to({
        position: b,
        target: N
      }) {
        return this.moveTo(b).lookAt({
          target: N
        });
      },
      fit() {
        if (!Tt(l))
          return this.reset();
        let b = 0, N = 0;
        const x = [new ce(O.min.x, O.min.y, O.min.z), new ce(O.min.x, O.max.y, O.min.z), new ce(O.min.x, O.min.y, O.max.z), new ce(O.min.x, O.max.y, O.max.z), new ce(O.max.x, O.max.y, O.max.z), new ce(O.max.x, O.max.y, O.min.z), new ce(O.max.x, O.min.y, O.max.z), new ce(O.max.x, O.min.y, O.min.z)], C = w.current.camPos || l.position, q = w.current.target || g?.target, W = w.current.camUp || l.up, ee = q ? new Ht().lookAt(C, q, W).setPosition(C).invert() : l.matrixWorldInverse;
        for (const Z of x)
          Z.applyMatrix4(ee), b = Math.max(b, Math.abs(Z.y)), N = Math.max(N, Math.abs(Z.x));
        b *= 2, N *= 2;
        const B = (l.top - l.bottom) / b, k = (l.right - l.left) / N;
        return w.current.camZoom = Math.min(B, k) / r, A.current = Ye.START, T.current = 0, _.current && _.current(this.getSize()), this;
      },
      clip() {
        const {
          distance: b
        } = I();
        return l.near = b / 100, l.far = b * 100, l.updateProjectionMatrix(), g && (g.maxDistance = b * 10, g.update()), m(), this;
      }
    };
  }, [O, l, g, r, m]);
  f.useLayoutEffect(() => {
    if (g) {
      const I = () => {
        if (g && w.current.target && A.current !== Ye.NONE) {
          const b = new ce().setFromMatrixColumn(l.matrix, 2), N = R.current.camPos.distanceTo(g.target), x = (w.current.camPos || R.current.camPos).distanceTo(w.current.target), C = (1 - T.current) * N + T.current * x;
          g.target.copy(l.position).addScaledVector(b, -C), g.update();
        }
        A.current = Ye.NONE;
      };
      return g.addEventListener("start", I), () => g.removeEventListener("start", I);
    }
  }, [g]);
  const $ = f.useRef(0);
  return f.useLayoutEffect(() => {
    (a || $.current++ === 0) && (j.refresh(), o && j.reset().fit(), s && j.clip());
  }, [v, s, o, a, l, g]), _t((I, b) => {
    if (A.current === Ye.START)
      A.current = Ye.ACTIVE, m();
    else if (A.current === Ye.ACTIVE) {
      if (T.current += b / t, T.current >= 1)
        w.current.camPos && l.position.copy(w.current.camPos), w.current.camRot && l.quaternion.copy(w.current.camRot), w.current.camUp && l.up.copy(w.current.camUp), w.current.camZoom && Tt(l) && (l.zoom = w.current.camZoom), l.updateMatrixWorld(), l.updateProjectionMatrix(), g && w.current.target && (g.target.copy(w.current.target), g.update()), A.current = Ye.NONE;
      else {
        const N = c(T.current);
        w.current.camPos && l.position.lerpVectors(R.current.camPos, w.current.camPos, N), w.current.camRot && l.quaternion.slerpQuaternions(R.current.camRot, w.current.camRot, N), w.current.camUp && l.up.set(0, 1, 0).applyQuaternion(l.quaternion), w.current.camZoom && Tt(l) && (l.zoom = (1 - N) * R.current.camZoom + N * w.current.camZoom), l.updateMatrixWorld(), l.updateProjectionMatrix();
      }
      m();
    }
  }), /* @__PURE__ */ f.createElement("group", {
    ref: d
  }, /* @__PURE__ */ f.createElement(ua.Provider, {
    value: j
  }, e));
}
function ri() {
  return f.useContext(ua);
}
const da = (e, t, r) => {
  let a;
  switch (e) {
    case Fr:
      a = new Uint8ClampedArray(t * r * 4);
      break;
    case Xe:
      a = new Uint16Array(t * r * 4);
      break;
    case Ja:
      a = new Uint32Array(t * r * 4);
      break;
    case Qa:
      a = new Int8Array(t * r * 4);
      break;
    case qa:
      a = new Int16Array(t * r * 4);
      break;
    case Xa:
      a = new Int32Array(t * r * 4);
      break;
    case ut:
      a = new Float32Array(t * r * 4);
      break;
    default:
      throw new Error("Unsupported data type");
  }
  return a;
};
let Jt;
const ni = (e, t, r, a) => {
  if (Jt !== void 0)
    return Jt;
  const o = new Zn(1, 1, a);
  t.setRenderTarget(o);
  const s = new $r(new Gn(), new Wn({ color: 16777215 }));
  t.render(s, r), t.setRenderTarget(null);
  const c = da(e, o.width, o.height);
  return t.readRenderTargetPixels(o, 0, 0, o.width, o.height, c), o.dispose(), s.geometry.dispose(), s.material.dispose(), Jt = c[0] !== 0, Jt;
};
class qr {
  /**
   * Constructs a new QuadRenderer
   *
   * @param options Parameters for this QuadRenderer
   */
  constructor(t) {
    Se(this, "_renderer");
    Se(this, "_rendererIsDisposable", !1);
    Se(this, "_material");
    Se(this, "_scene");
    Se(this, "_camera");
    Se(this, "_quad");
    Se(this, "_renderTarget");
    Se(this, "_width");
    Se(this, "_height");
    Se(this, "_type");
    Se(this, "_colorSpace");
    Se(this, "_supportsReadPixels", !0);
    /**
     * Renders the input texture using the specified material
     */
    Se(this, "render", () => {
      this._renderer.setRenderTarget(this._renderTarget);
      try {
        this._renderer.render(this._scene, this._camera);
      } catch (t) {
        throw this._renderer.setRenderTarget(null), t;
      }
      this._renderer.setRenderTarget(null);
    });
    this._width = t.width, this._height = t.height, this._type = t.type, this._colorSpace = t.colorSpace;
    const r = {
      // fixed options
      format: Ot,
      depthBuffer: !1,
      stencilBuffer: !1,
      // user options
      type: this._type,
      // set in class property
      colorSpace: this._colorSpace,
      // set in class property
      anisotropy: t.renderTargetOptions?.anisotropy !== void 0 ? t.renderTargetOptions?.anisotropy : 1,
      generateMipmaps: t.renderTargetOptions?.generateMipmaps !== void 0 ? t.renderTargetOptions?.generateMipmaps : !1,
      magFilter: t.renderTargetOptions?.magFilter !== void 0 ? t.renderTargetOptions?.magFilter : Ge,
      minFilter: t.renderTargetOptions?.minFilter !== void 0 ? t.renderTargetOptions?.minFilter : Ge,
      samples: t.renderTargetOptions?.samples !== void 0 ? t.renderTargetOptions?.samples : void 0,
      wrapS: t.renderTargetOptions?.wrapS !== void 0 ? t.renderTargetOptions?.wrapS : at,
      wrapT: t.renderTargetOptions?.wrapT !== void 0 ? t.renderTargetOptions?.wrapT : at
    };
    if (this._material = t.material, t.renderer ? this._renderer = t.renderer : (this._renderer = qr.instantiateRenderer(), this._rendererIsDisposable = !0), this._scene = new Hn(), this._camera = new Zr(), this._camera.position.set(0, 0, 10), this._camera.left = -0.5, this._camera.right = 0.5, this._camera.top = 0.5, this._camera.bottom = -0.5, this._camera.updateProjectionMatrix(), !ni(this._type, this._renderer, this._camera, r)) {
      let a;
      switch (this._type) {
        case Xe:
          a = this._renderer.extensions.has("EXT_color_buffer_float") ? ut : void 0;
          break;
      }
      a !== void 0 ? (console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${ut}`), this._type = a) : (this._supportsReadPixels = !1, console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown"));
    }
    this._quad = new $r(new Gn(), this._material), this._quad.geometry.computeBoundingBox(), this._scene.add(this._quad), this._renderTarget = new Zn(this.width, this.height, r), this._renderTarget.texture.mapping = t.renderTargetOptions?.mapping !== void 0 ? t.renderTargetOptions?.mapping : ar;
  }
  /**
   * Instantiates a temporary renderer
   *
   * @returns
   */
  static instantiateRenderer() {
    const t = new Ka();
    return t.setSize(128, 128), t;
  }
  /**
   * Obtains a Buffer containing the rendered texture.
   *
   * @throws Error if the browser cannot read pixels from this RenderTarget type.
   * @returns a TypedArray containing RGBA values from this renderer
   */
  toArray() {
    if (!this._supportsReadPixels)
      throw new Error("Can't read pixels in this browser");
    const t = da(this._type, this._width, this._height);
    return this._renderer.readRenderTargetPixels(this._renderTarget, 0, 0, this._width, this._height, t), t;
  }
  /**
   * Performs a readPixel operation in the renderTarget
   * and returns a DataTexture containing the read data
   *
   * @param options options
   * @returns
   */
  toDataTexture(t) {
    const r = new $n(
      // fixed values
      this.toArray(),
      this.width,
      this.height,
      Ot,
      this._type,
      // user values
      t?.mapping || ar,
      t?.wrapS || at,
      t?.wrapT || at,
      t?.magFilter || Ge,
      t?.minFilter || Ge,
      t?.anisotropy || 1,
      // fixed value
      Or
    );
    return r.generateMipmaps = t?.generateMipmaps !== void 0 ? t?.generateMipmaps : !1, r;
  }
  /**
   * If using a disposable renderer, it will dispose it.
   */
  disposeOnDemandRenderer() {
    this._renderer.setRenderTarget(null), this._rendererIsDisposable && (this._renderer.dispose(), this._renderer.forceContextLoss());
  }
  /**
   * Will dispose of **all** assets used by this renderer.
   *
   *
   * @param disposeRenderTarget will dispose of the renderTarget which will not be usable later
   * set this to true if you passed the `renderTarget.texture` to a `PMREMGenerator`
   * or are otherwise done with it.
   *
   * @example
   * ```js
   * const loader = new HDRJPGLoader(renderer)
   * const result = await loader.loadAsync('gainmap.jpeg')
   * const mesh = new Mesh(geometry, new MeshBasicMaterial({ map: result.renderTarget.texture }) )
   * // DO NOT dispose the renderTarget here,
   * // it is used directly in the material
   * result.dispose()
   * ```
   *
   * @example
   * ```js
   * const loader = new HDRJPGLoader(renderer)
   * const pmremGenerator = new PMREMGenerator( renderer );
   * const result = await loader.loadAsync('gainmap.jpeg')
   * const envMap = pmremGenerator.fromEquirectangular(result.renderTarget.texture)
   * const mesh = new Mesh(geometry, new MeshStandardMaterial({ envMap }) )
   * // renderTarget can be disposed here
   * // because it was used to generate a PMREM texture
   * result.dispose(true)
   * ```
   */
  dispose(t) {
    this.disposeOnDemandRenderer(), t && this.renderTarget.dispose(), this.material instanceof lr && Object.values(this.material.uniforms).forEach((r) => {
      r.value instanceof gt && r.value.dispose();
    }), Object.values(this.material).forEach((r) => {
      r instanceof gt && r.dispose();
    }), this.material.dispose(), this._quad.geometry.dispose();
  }
  /**
   * Width of the texture
   */
  get width() {
    return this._width;
  }
  set width(t) {
    this._width = t, this._renderTarget.setSize(this._width, this._height);
  }
  /**
   * Height of the texture
   */
  get height() {
    return this._height;
  }
  set height(t) {
    this._height = t, this._renderTarget.setSize(this._width, this._height);
  }
  /**
   * The renderer used
   */
  get renderer() {
    return this._renderer;
  }
  /**
   * The `WebGLRenderTarget` used.
   */
  get renderTarget() {
    return this._renderTarget;
  }
  set renderTarget(t) {
    this._renderTarget = t, this._width = t.width, this._height = t.height;
  }
  /**
   * The `Material` used.
   */
  get material() {
    return this._material;
  }
  /**
   *
   */
  get type() {
    return this._type;
  }
  get colorSpace() {
    return this._colorSpace;
  }
}
class fa extends Error {
}
class ha extends Error {
}
const Ut = (e, t, r) => {
  const a = new RegExp(`${t}="([^"]*)"`, "i").exec(e);
  if (a)
    return a[1];
  const o = new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, "i").exec(e);
  if (o) {
    const s = o[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);
    return s && s.length === 3 ? s.map((c) => c.replace(/<\/?rdf:li>/g, "")) : o[1].trim();
  }
  if (r !== void 0)
    return r;
  throw new Error(`Can't find ${t} in gainmap metadata`);
}, ai = (e) => {
  let t;
  typeof TextDecoder < "u" ? t = new TextDecoder().decode(e) : t = e.toString();
  let r = t.indexOf("<x:xmpmeta");
  for (; r !== -1; ) {
    const a = t.indexOf("x:xmpmeta>", r), o = t.slice(r, a + 10);
    try {
      const s = Ut(o, "hdrgm:GainMapMin", "0"), c = Ut(o, "hdrgm:GainMapMax"), u = Ut(o, "hdrgm:Gamma", "1"), d = Ut(o, "hdrgm:OffsetSDR", "0.015625"), l = Ut(o, "hdrgm:OffsetHDR", "0.015625"), v = /hdrgm:HDRCapacityMin="([^"]*)"/.exec(o), m = v ? v[1] : "0", g = /hdrgm:HDRCapacityMax="([^"]*)"/.exec(o);
      if (!g)
        throw new Error("Incomplete gainmap metadata");
      const _ = g[1];
      return {
        gainMapMin: Array.isArray(s) ? s.map((R) => parseFloat(R)) : [parseFloat(s), parseFloat(s), parseFloat(s)],
        gainMapMax: Array.isArray(c) ? c.map((R) => parseFloat(R)) : [parseFloat(c), parseFloat(c), parseFloat(c)],
        gamma: Array.isArray(u) ? u.map((R) => parseFloat(R)) : [parseFloat(u), parseFloat(u), parseFloat(u)],
        offsetSdr: Array.isArray(d) ? d.map((R) => parseFloat(R)) : [parseFloat(d), parseFloat(d), parseFloat(d)],
        offsetHdr: Array.isArray(l) ? l.map((R) => parseFloat(R)) : [parseFloat(l), parseFloat(l), parseFloat(l)],
        hdrCapacityMin: parseFloat(m),
        hdrCapacityMax: parseFloat(_)
      };
    } catch {
    }
    r = t.indexOf("<x:xmpmeta", a);
  }
};
class oi {
  constructor(t) {
    Se(this, "options");
    this.options = {
      debug: t && t.debug !== void 0 ? t.debug : !1,
      extractFII: t && t.extractFII !== void 0 ? t.extractFII : !0,
      extractNonFII: t && t.extractNonFII !== void 0 ? t.extractNonFII : !0
    };
  }
  extract(t) {
    return new Promise((r, a) => {
      const o = this.options.debug, s = new DataView(t.buffer);
      if (s.getUint16(0) !== 65496) {
        a(new Error("Not a valid jpeg"));
        return;
      }
      const c = s.byteLength;
      let u = 2, d = 0, l;
      for (; u < c; ) {
        if (++d > 250) {
          a(new Error(`Found no marker after ${d} loops 😵`));
          return;
        }
        if (s.getUint8(u) !== 255) {
          a(new Error(`Not a valid marker at offset 0x${u.toString(16)}, found: 0x${s.getUint8(u).toString(16)}`));
          return;
        }
        if (l = s.getUint8(u + 1), o && console.log(`Marker: ${l.toString(16)}`), l === 226) {
          o && console.log("Found APP2 marker (0xffe2)");
          const v = u + 4;
          if (s.getUint32(v) === 1297106432) {
            const m = v + 4;
            let g;
            if (s.getUint16(m) === 18761)
              g = !1;
            else if (s.getUint16(m) === 19789)
              g = !0;
            else {
              a(new Error("No valid endianness marker found in TIFF header"));
              return;
            }
            if (s.getUint16(m + 2, !g) !== 42) {
              a(new Error("Not valid TIFF data! (no 0x002A marker)"));
              return;
            }
            const _ = s.getUint32(m + 4, !g);
            if (_ < 8) {
              a(new Error("Not valid TIFF data! (First offset less than 8)"));
              return;
            }
            const R = m + _, w = s.getUint16(R, !g), A = R + 2;
            let T = 0;
            for (let I = A; I < A + 12 * w; I += 12)
              s.getUint16(I, !g) === 45057 && (T = s.getUint32(I + 8, !g));
            const j = R + 2 + w * 12 + 4, $ = [];
            for (let I = j; I < j + T * 16; I += 16) {
              const b = {
                MPType: s.getUint32(I, !g),
                size: s.getUint32(I + 4, !g),
                // This offset is specified relative to the address of the MP Endian
                // field in the MP Header, unless the image is a First Individual Image,
                // in which case the value of the offset shall be NULL (0x00000000).
                dataOffset: s.getUint32(I + 8, !g),
                dependantImages: s.getUint32(I + 12, !g),
                start: -1,
                end: -1,
                isFII: !1
              };
              b.dataOffset ? (b.start = m + b.dataOffset, b.isFII = !1) : (b.start = 0, b.isFII = !0), b.end = b.start + b.size, $.push(b);
            }
            if (this.options.extractNonFII && $.length) {
              const I = new Blob([s]), b = [];
              for (const N of $) {
                if (N.isFII && !this.options.extractFII)
                  continue;
                const x = I.slice(N.start, N.end + 1, "image/jpeg");
                b.push(x);
              }
              r(b);
            }
          }
        }
        u += 2 + s.getUint16(u + 2);
      }
    });
  }
}
const ii = async (e) => {
  const t = ai(e);
  if (!t)
    throw new ha("Gain map XMP metadata not found");
  const a = await new oi({ extractFII: !0, extractNonFII: !0 }).extract(e);
  if (a.length !== 2)
    throw new fa("Gain map recovery image not found");
  return {
    sdr: new Uint8Array(await a[0].arrayBuffer()),
    gainMap: new Uint8Array(await a[1].arrayBuffer()),
    metadata: t
  };
}, xn = (e) => new Promise((t, r) => {
  const a = document.createElement("img");
  a.onload = () => {
    t(a);
  }, a.onerror = (o) => {
    r(o);
  }, a.src = URL.createObjectURL(e);
});
class si extends eo {
  constructor(r, a) {
    super(a);
    Se(this, "_renderer");
    Se(this, "_renderTargetOptions");
    Se(this, "_internalLoadingManager");
    Se(this, "_config");
    this._config = r, r.renderer && (this._renderer = r.renderer), this._internalLoadingManager = new to();
  }
  setRenderer(r) {
    return this._renderer = r, this;
  }
  setRenderTargetOptions(r) {
    return this._renderTargetOptions = r, this;
  }
  prepareQuadRenderer() {
    this._renderer || console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");
    const r = this._config.createMaterial({
      gainMapMax: [1, 1, 1],
      gainMapMin: [0, 0, 0],
      gamma: [1, 1, 1],
      offsetHdr: [1, 1, 1],
      offsetSdr: [1, 1, 1],
      hdrCapacityMax: 1,
      hdrCapacityMin: 0,
      maxDisplayBoost: 1,
      gainMap: new gt(),
      sdr: new gt()
    });
    return this._config.createQuadRenderer({
      width: 16,
      height: 16,
      type: Xe,
      colorSpace: Or,
      material: r,
      renderer: this._renderer,
      renderTargetOptions: this._renderTargetOptions
    });
  }
  async processImages(r, a, o) {
    const s = a ? new Blob([a], { type: "image/jpeg" }) : void 0, c = new Blob([r], { type: "image/jpeg" });
    let u, d, l = !1;
    if (typeof createImageBitmap > "u") {
      const v = await Promise.all([
        s ? xn(s) : Promise.resolve(void 0),
        xn(c)
      ]);
      d = v[0], u = v[1], l = o === "flipY";
    } else {
      const v = await Promise.all([
        s ? createImageBitmap(s, { imageOrientation: o || "flipY" }) : Promise.resolve(void 0),
        createImageBitmap(c, { imageOrientation: o || "flipY" })
      ]);
      d = v[0], u = v[1];
    }
    return { sdrImage: u, gainMapImage: d, needsFlip: l };
  }
  createTextures(r, a, o) {
    const s = new gt(a || new ImageData(2, 2), ar, at, at, Ge, hn, Ot, Fr, 1, Or);
    s.flipY = o, s.needsUpdate = !0;
    const c = new gt(r, ar, at, at, Ge, hn, Ot, Fr, 1, ur);
    return c.flipY = o, c.needsUpdate = !0, { gainMap: s, sdr: c };
  }
  updateQuadRenderer(r, a, o, s, c) {
    r.width = a.width, r.height = a.height, r.material.gainMap = o, r.material.sdr = s, r.material.gainMapMin = c.gainMapMin, r.material.gainMapMax = c.gainMapMax, r.material.offsetHdr = c.offsetHdr, r.material.offsetSdr = c.offsetSdr, r.material.gamma = c.gamma, r.material.hdrCapacityMin = c.hdrCapacityMin, r.material.hdrCapacityMax = c.hdrCapacityMax, r.material.maxDisplayBoost = Math.pow(2, c.hdrCapacityMax), r.material.needsUpdate = !0;
  }
}
const ci = (
  /* glsl */
  `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
), li = (
  /* glsl */
  `
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`
);
class ui extends lr {
  /**
   *
   * @param params
   */
  constructor({ gamma: r, offsetHdr: a, offsetSdr: o, gainMapMin: s, gainMapMax: c, maxDisplayBoost: u, hdrCapacityMin: d, hdrCapacityMax: l, sdr: v, gainMap: m }) {
    super({
      name: "GainMapDecoderMaterial",
      vertexShader: ci,
      fragmentShader: li,
      uniforms: {
        sdr: { value: v },
        gainMap: { value: m },
        gamma: { value: new ce(1 / r[0], 1 / r[1], 1 / r[2]) },
        offsetHdr: { value: new ce().fromArray(a) },
        offsetSdr: { value: new ce().fromArray(o) },
        gainMapMin: { value: new ce().fromArray(s) },
        gainMapMax: { value: new ce().fromArray(c) },
        weightFactor: {
          value: (Math.log2(u) - d) / (l - d)
        }
      },
      blending: ro,
      depthTest: !1,
      depthWrite: !1
    });
    Se(this, "_maxDisplayBoost");
    Se(this, "_hdrCapacityMin");
    Se(this, "_hdrCapacityMax");
    this._maxDisplayBoost = u, this._hdrCapacityMin = d, this._hdrCapacityMax = l, this.needsUpdate = !0, this.uniformsNeedUpdate = !0;
  }
  get sdr() {
    return this.uniforms.sdr.value;
  }
  set sdr(r) {
    this.uniforms.sdr.value = r;
  }
  get gainMap() {
    return this.uniforms.gainMap.value;
  }
  set gainMap(r) {
    this.uniforms.gainMap.value = r;
  }
  /**
   * @see {@link GainMapMetadata.offsetHdr}
   */
  get offsetHdr() {
    return this.uniforms.offsetHdr.value.toArray();
  }
  set offsetHdr(r) {
    this.uniforms.offsetHdr.value.fromArray(r);
  }
  /**
   * @see {@link GainMapMetadata.offsetSdr}
   */
  get offsetSdr() {
    return this.uniforms.offsetSdr.value.toArray();
  }
  set offsetSdr(r) {
    this.uniforms.offsetSdr.value.fromArray(r);
  }
  /**
   * @see {@link GainMapMetadata.gainMapMin}
   */
  get gainMapMin() {
    return this.uniforms.gainMapMin.value.toArray();
  }
  set gainMapMin(r) {
    this.uniforms.gainMapMin.value.fromArray(r);
  }
  /**
   * @see {@link GainMapMetadata.gainMapMax}
   */
  get gainMapMax() {
    return this.uniforms.gainMapMax.value.toArray();
  }
  set gainMapMax(r) {
    this.uniforms.gainMapMax.value.fromArray(r);
  }
  /**
   * @see {@link GainMapMetadata.gamma}
   */
  get gamma() {
    const r = this.uniforms.gamma.value;
    return [1 / r.x, 1 / r.y, 1 / r.z];
  }
  set gamma(r) {
    const a = this.uniforms.gamma.value;
    a.x = 1 / r[0], a.y = 1 / r[1], a.z = 1 / r[2];
  }
  /**
   * @see {@link GainMapMetadata.hdrCapacityMin}
   * @remarks Logarithmic space
   */
  get hdrCapacityMin() {
    return this._hdrCapacityMin;
  }
  set hdrCapacityMin(r) {
    this._hdrCapacityMin = r, this.calculateWeight();
  }
  /**
   * @see {@link GainMapMetadata.hdrCapacityMin}
   * @remarks Logarithmic space
   */
  get hdrCapacityMax() {
    return this._hdrCapacityMax;
  }
  set hdrCapacityMax(r) {
    this._hdrCapacityMax = r, this.calculateWeight();
  }
  /**
   * @see {@link GainmapDecodingParameters.maxDisplayBoost}
   * @remarks Non Logarithmic space
   */
  get maxDisplayBoost() {
    return this._maxDisplayBoost;
  }
  set maxDisplayBoost(r) {
    this._maxDisplayBoost = Math.max(1, Math.min(65504, r)), this.calculateWeight();
  }
  calculateWeight() {
    const r = (Math.log2(this._maxDisplayBoost) - this._hdrCapacityMin) / (this._hdrCapacityMax - this._hdrCapacityMin);
    this.uniforms.weightFactor.value = Math.max(0, Math.min(1, r));
  }
}
class pa extends si {
  constructor(t, r) {
    super({
      renderer: t,
      createMaterial: (a) => new ui(a),
      createQuadRenderer: (a) => new qr(a)
    }, r);
  }
  /**
   * @private
   * @param quadRenderer
   * @param metadata
   * @param sdrBuffer
   * @param gainMapBuffer
   */
  async render(t, r, a, o) {
    const { sdrImage: s, gainMapImage: c, needsFlip: u } = await this.processImages(a, o, "flipY"), { gainMap: d, sdr: l } = this.createTextures(s, c, u);
    this.updateQuadRenderer(t, s, d, l, r), t.render();
  }
}
class di extends pa {
  /**
   * Loads a gainmap using separate data
   * * sdr image
   * * gain map image
   * * metadata json
   *
   * useful for webp gain maps
   *
   * @param urls An array in the form of [sdr.jpg, gainmap.jpg, metadata.json]
   * @param onLoad Load complete callback, will receive the result
   * @param onProgress Progress callback, will receive a `ProgressEvent`
   * @param onError Error callback
   * @returns
   */
  load([t, r, a], o, s, c) {
    const u = this.prepareQuadRenderer();
    let d, l, v;
    const m = async () => {
      if (d && l && v) {
        try {
          await this.render(u, v, d, l);
        } catch (C) {
          this.manager.itemError(t), this.manager.itemError(r), this.manager.itemError(a), typeof c == "function" && c(C), u.disposeOnDemandRenderer();
          return;
        }
        typeof o == "function" && o(u), this.manager.itemEnd(t), this.manager.itemEnd(r), this.manager.itemEnd(a), u.disposeOnDemandRenderer();
      }
    };
    let g = !0, _ = 0, R = 0, w = !0, A = 0, T = 0, O = !0, j = 0, $ = 0;
    const I = () => {
      if (typeof s == "function") {
        const C = _ + A + j, q = R + T + $, W = g && w && O;
        s(new ProgressEvent("progress", { lengthComputable: W, loaded: q, total: C }));
      }
    };
    this.manager.itemStart(t), this.manager.itemStart(r), this.manager.itemStart(a);
    const b = new nr(this._internalLoadingManager);
    b.setResponseType("arraybuffer"), b.setRequestHeader(this.requestHeader), b.setPath(this.path), b.setWithCredentials(this.withCredentials), b.load(t, async (C) => {
      if (typeof C == "string")
        throw new Error("Invalid sdr buffer");
      d = C, await m();
    }, (C) => {
      g = C.lengthComputable, R = C.loaded, _ = C.total, I();
    }, (C) => {
      this.manager.itemError(t), typeof c == "function" && c(C);
    });
    const N = new nr(this._internalLoadingManager);
    N.setResponseType("arraybuffer"), N.setRequestHeader(this.requestHeader), N.setPath(this.path), N.setWithCredentials(this.withCredentials), N.load(r, async (C) => {
      if (typeof C == "string")
        throw new Error("Invalid gainmap buffer");
      l = C, await m();
    }, (C) => {
      w = C.lengthComputable, T = C.loaded, A = C.total, I();
    }, (C) => {
      this.manager.itemError(r), typeof c == "function" && c(C);
    });
    const x = new nr(this._internalLoadingManager);
    return x.setRequestHeader(this.requestHeader), x.setPath(this.path), x.setWithCredentials(this.withCredentials), x.load(a, async (C) => {
      if (typeof C != "string")
        throw new Error("Invalid metadata string");
      v = JSON.parse(C), await m();
    }, (C) => {
      O = C.lengthComputable, $ = C.loaded, j = C.total, I();
    }, (C) => {
      this.manager.itemError(a), typeof c == "function" && c(C);
    }), u;
  }
}
class fi extends pa {
  /**
   * Loads a JPEG containing gain map metadata
   * Renders a normal SDR image if gainmap data is not found
   *
   * @param url Path to a JPEG file containing embedded gain map metadata
   * @param onLoad Load complete callback, will receive the result
   * @param onProgress Progress callback, will receive a `ProgressEvent`
   * @param onError Error callback
   * @returns
   */
  load(t, r, a, o) {
    const s = this.prepareQuadRenderer(), c = new nr(this._internalLoadingManager);
    return c.setResponseType("arraybuffer"), c.setRequestHeader(this.requestHeader), c.setPath(this.path), c.setWithCredentials(this.withCredentials), this.manager.itemStart(t), c.load(t, async (u) => {
      if (typeof u == "string")
        throw new Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");
      const d = new Uint8Array(u);
      let l, v, m;
      try {
        const g = await ii(d);
        l = g.sdr, v = g.gainMap, m = g.metadata;
      } catch (g) {
        if (g instanceof ha || g instanceof fa)
          console.warn(`Failure to reconstruct an HDR image from ${t}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`), m = {
            gainMapMin: [0, 0, 0],
            gainMapMax: [1, 1, 1],
            gamma: [1, 1, 1],
            hdrCapacityMin: 0,
            hdrCapacityMax: 1,
            offsetHdr: [0, 0, 0],
            offsetSdr: [0, 0, 0]
          }, l = d;
        else
          throw g;
      }
      try {
        await this.render(s, m, l.buffer, v?.buffer);
      } catch (g) {
        this.manager.itemError(t), typeof o == "function" && o(g), s.disposeOnDemandRenderer();
        return;
      }
      typeof r == "function" && r(s), this.manager.itemEnd(t), s.disposeOnDemandRenderer();
    }, a, (u) => {
      this.manager.itemError(t), typeof o == "function" && o(u);
    }), s;
  }
}
const $t = {
  apartment: "lebombo_1k.hdr",
  city: "potsdamer_platz_1k.hdr",
  dawn: "kiara_1_dawn_1k.hdr",
  forest: "forest_slope_1k.hdr",
  lobby: "st_fagans_interior_1k.hdr",
  night: "dikhololo_night_1k.hdr",
  park: "rooitou_park_1k.hdr",
  studio: "studio_small_03_1k.hdr",
  sunset: "venice_sunset_1k.hdr",
  warehouse: "empty_warehouse_01_1k.hdr"
}, ma = "https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/", At = (e) => Array.isArray(e), Qr = ["/px.png", "/nx.png", "/py.png", "/ny.png", "/pz.png", "/nz.png"];
function pr({
  files: e = Qr,
  path: t = "",
  preset: r = void 0,
  colorSpace: a = void 0,
  extensions: o
} = {}) {
  r && (Jr(r), e = $t[r], t = ma);
  const s = At(e), {
    extension: c,
    isCubemap: u
  } = en(e), d = tn(c);
  if (!d) throw new Error("useEnvironment: Unrecognized file extension: " + e);
  const l = be((_) => _.gl);
  f.useLayoutEffect(() => {
    if (c !== "webp" && c !== "jpg" && c !== "jpeg") return;
    function _() {
      St.clear(d, s ? [e] : e);
    }
    l.domElement.addEventListener("webglcontextlost", _, {
      once: !0
    });
  }, [e, l.domElement]);
  const v = St(d, s ? [e] : e, (_) => {
    (c === "webp" || c === "jpg" || c === "jpeg") && _.setRenderer(l), _.setPath == null || _.setPath(t), o && o(_);
  });
  let m = s ? (
    // @ts-ignore
    v[0]
  ) : v;
  if (c === "jpg" || c === "jpeg" || c === "webp") {
    var g;
    m = (g = m.renderTarget) == null ? void 0 : g.texture;
  }
  return m.mapping = u ? no : ao, m.colorSpace = a ?? (u ? "srgb" : "srgb-linear"), m;
}
const hi = {
  files: Qr,
  path: "",
  preset: void 0,
  extensions: void 0
};
pr.preload = (e) => {
  const t = {
    ...hi,
    ...e
  };
  let {
    files: r,
    path: a = ""
  } = t;
  const {
    preset: o,
    extensions: s
  } = t;
  o && (Jr(o), r = $t[o], a = ma);
  const {
    extension: c
  } = en(r);
  if (c === "webp" || c === "jpg" || c === "jpeg")
    throw new Error("useEnvironment: Preloading gainmaps is not supported");
  const u = tn(c);
  if (!u) throw new Error("useEnvironment: Unrecognized file extension: " + r);
  St.preload(u, At(r) ? [r] : r, (d) => {
    d.setPath == null || d.setPath(a), s && s(d);
  });
};
const pi = {
  files: Qr,
  preset: void 0
};
pr.clear = (e) => {
  const t = {
    ...pi,
    ...e
  };
  let {
    files: r
  } = t;
  const {
    preset: a
  } = t;
  a && (Jr(a), r = $t[a]);
  const {
    extension: o
  } = en(r), s = tn(o);
  if (!s) throw new Error("useEnvironment: Unrecognized file extension: " + r);
  St.clear(s, At(r) ? [r] : r);
};
function Jr(e) {
  if (!(e in $t)) throw new Error("Preset must be one of: " + Object.keys($t).join(", "));
}
function en(e) {
  var t;
  const r = At(e) && e.length === 6, a = At(e) && e.length === 3 && e.some((c) => c.endsWith("json")), o = At(e) ? e[0] : e;
  return {
    extension: r ? "cube" : a ? "webp" : o.startsWith("data:application/exr") ? "exr" : o.startsWith("data:application/hdr") ? "hdr" : o.startsWith("data:image/jpeg") ? "jpg" : (t = o.split(".").pop()) == null || (t = t.split("?")) == null || (t = t.shift()) == null ? void 0 : t.toLowerCase(),
    isCubemap: r,
    isGainmap: a
  };
}
function tn(e) {
  return e === "cube" ? oo : e === "hdr" ? Xo : e === "exr" ? qo : e === "jpg" || e === "jpeg" ? fi : e === "webp" ? di : null;
}
const mi = (e) => e.current && e.current.isScene, gi = (e) => mi(e) ? e.current : e;
function rn(e, t, r, a, o = {}) {
  var s, c, u, d;
  o = {
    backgroundBlurriness: 0,
    backgroundIntensity: 1,
    backgroundRotation: [0, 0, 0],
    environmentIntensity: 1,
    environmentRotation: [0, 0, 0],
    ...o
  };
  const l = gi(t || r), v = l.background, m = l.environment, g = {
    // @ts-ignore
    backgroundBlurriness: l.backgroundBlurriness,
    // @ts-ignore
    backgroundIntensity: l.backgroundIntensity,
    // @ts-ignore
    backgroundRotation: (s = (c = l.backgroundRotation) == null || c.clone == null ? void 0 : c.clone()) !== null && s !== void 0 ? s : [0, 0, 0],
    // @ts-ignore
    environmentIntensity: l.environmentIntensity,
    // @ts-ignore
    environmentRotation: (u = (d = l.environmentRotation) == null || d.clone == null ? void 0 : d.clone()) !== null && u !== void 0 ? u : [0, 0, 0]
  };
  return e !== "only" && (l.environment = a), e && (l.background = a), pn(l, o), () => {
    e !== "only" && (l.environment = m), e && (l.background = v), pn(l, g);
  };
}
function nn({
  scene: e,
  background: t = !1,
  map: r,
  ...a
}) {
  const o = be((s) => s.scene);
  return f.useLayoutEffect(() => {
    if (r) return rn(t, e, o, r, a);
  }), null;
}
function ga({
  background: e = !1,
  scene: t,
  blur: r,
  backgroundBlurriness: a,
  backgroundIntensity: o,
  backgroundRotation: s,
  environmentIntensity: c,
  environmentRotation: u,
  ...d
}) {
  const l = pr(d), v = be((m) => m.scene);
  return f.useLayoutEffect(() => rn(e, t, v, l, {
    backgroundBlurriness: r ?? a,
    backgroundIntensity: o,
    backgroundRotation: s,
    environmentIntensity: c,
    environmentRotation: u
  })), f.useEffect(() => () => {
    l.dispose();
  }, [l]), null;
}
function vi({
  children: e,
  near: t = 0.1,
  far: r = 1e3,
  resolution: a = 256,
  frames: o = 1,
  map: s,
  background: c = !1,
  blur: u,
  backgroundBlurriness: d,
  backgroundIntensity: l,
  backgroundRotation: v,
  environmentIntensity: m,
  environmentRotation: g,
  scene: _,
  files: R,
  path: w,
  preset: A = void 0,
  extensions: T
}) {
  const O = be((x) => x.gl), j = be((x) => x.scene), $ = f.useRef(null), [I] = f.useState(() => new Hn()), b = f.useMemo(() => {
    const x = new so(a);
    return x.texture.type = Xe, x;
  }, [a]);
  f.useEffect(() => () => {
    b.dispose();
  }, [b]), f.useLayoutEffect(() => {
    if (o === 1) {
      const x = O.autoClear;
      O.autoClear = !0, $.current.update(O, I), O.autoClear = x;
    }
    return rn(c, _, j, b.texture, {
      backgroundBlurriness: u ?? d,
      backgroundIntensity: l,
      backgroundRotation: v,
      environmentIntensity: m,
      environmentRotation: g
    });
  }, [e, I, b.texture, _, j, c, o, O]);
  let N = 1;
  return _t(() => {
    if (o === 1 / 0 || N < o) {
      const x = O.autoClear;
      O.autoClear = !0, $.current.update(O, I), O.autoClear = x, N++;
    }
  }), /* @__PURE__ */ f.createElement(f.Fragment, null, co(/* @__PURE__ */ f.createElement(f.Fragment, null, e, /* @__PURE__ */ f.createElement("cubeCamera", {
    ref: $,
    args: [t, r, b]
  }), R || A ? /* @__PURE__ */ f.createElement(ga, {
    background: !0,
    files: R,
    preset: A,
    path: w,
    extensions: T
  }) : s ? /* @__PURE__ */ f.createElement(nn, {
    background: !0,
    map: s,
    extensions: T
  }) : null), I));
}
function xi(e) {
  var t, r, a, o;
  const s = pr(e), c = e.map || s;
  f.useMemo(() => io({
    GroundProjectedEnvImpl: Ko
  }), []), f.useEffect(() => () => {
    s.dispose();
  }, [s]);
  const u = f.useMemo(() => [c], [c]), d = (t = e.ground) == null ? void 0 : t.height, l = (r = e.ground) == null ? void 0 : r.radius, v = (a = (o = e.ground) == null ? void 0 : o.scale) !== null && a !== void 0 ? a : 1e3;
  return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(nn, Gr({}, e, {
    map: c
  })), /* @__PURE__ */ f.createElement("groundProjectedEnvImpl", {
    args: u,
    scale: v,
    height: d,
    radius: l
  }));
}
function Mi(e) {
  return e.ground ? /* @__PURE__ */ f.createElement(xi, e) : e.map ? /* @__PURE__ */ f.createElement(nn, e) : e.children ? /* @__PURE__ */ f.createElement(vi, e) : /* @__PURE__ */ f.createElement(ga, e);
}
function Mn(e) {
  const t = /* @__PURE__ */ new Map();
  e.traverse((r) => {
    const a = r;
    if (!a.isMesh) return;
    const s = (Array.isArray(a.material) ? a.material : [a.material]).map((c) => {
      if (c instanceof or || c instanceof lo || !(c instanceof Wn))
        return c;
      const u = t.get(c);
      if (u) return u;
      const d = new or({
        color: c.color,
        map: c.map,
        transparent: c.transparent,
        opacity: c.opacity,
        side: c.side,
        roughness: 0.82,
        metalness: 0.04
      });
      return d.name = c.name, t.set(c, d), d;
    });
    a.material = s.length === 1 ? s[0] : s;
  });
}
function yi(e) {
  return {
    width: Math.max(e.max.x - e.min.x, 0),
    depth: Math.max(e.max.z - e.min.z, 0)
  };
}
function wi(e) {
  const t = kn(e), r = yi(e);
  return {
    offset: Nn(e),
    unitScale: t,
    footprint: {
      width: r.width * t,
      depth: r.depth * t
    },
    modelHeight: Math.max((e.max.y - e.min.y) * t, 0)
  };
}
function va(e, t) {
  e.visible = t > 1e-3, e.visible && e.traverse((r) => {
    const a = r;
    if (!a.isMesh) return;
    (Array.isArray(a.material) ? a.material : [a.material]).forEach((s) => {
      s && (t < 1 ? (s.transparent = !0, s.opacity = t, s.depthWrite = !1) : (s.transparent = !1, s.opacity = 1, s.depthWrite = !0));
    });
  });
}
class Ei extends f.Component {
  constructor() {
    super(...arguments), this.state = { failed: !1 };
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Si({
  blobUrl: e,
  opacity: t,
  exposeRoof: r,
  mountElevation: a,
  onModelHeight: o,
  onModelFootprint: s,
  children: c
}) {
  const { scene: u } = Vr(e), { offset: d, unitScale: l, modelHeight: v, footprint: m } = f.useMemo(() => {
    const R = new Et().setFromObject(u);
    return wi(R);
  }, [u]);
  f.useEffect(() => {
    o?.(v);
  }, [v, o]), f.useEffect(() => {
    s?.(m);
  }, [m, s]);
  const g = f.useMemo(() => (Mn(u), Vn(u, { roofAware: !0 })), [u]), _ = g.merged?.group ?? u;
  return f.useEffect(() => {
    Mn(u), Yr(e, u);
  }, [u, e]), f.useEffect(() => {
    if (va(_, t), !r) return;
    const R = Math.min(Xn, t), w = g.exposure ? Yn(_, g.exposure, {
      opacity: R
    }) : Kn(u, { opacity: R });
    return () => w.restore();
  }, [u, g, _, t, r, a]), /* @__PURE__ */ h.jsx("group", { scale: l, children: /* @__PURE__ */ h.jsxs("group", { position: [d.x, d.y, d.z], children: [
    /* @__PURE__ */ h.jsx("primitive", { object: _, dispose: null }),
    c
  ] }) });
}
function Pr({
  url: e,
  opacity: t = 1,
  exposeRoof: r = !1,
  mountElevation: a = 0,
  onStatus: o,
  onModelHeight: s,
  onModelFootprint: c,
  children: u
}) {
  const { blobUrl: d, status: l } = Vt(e);
  return f.useEffect(() => {
    o && o(l === "error" ? "error" : l === "ready" ? "ready" : "loading");
  }, [l, o]), l === "error" || !d ? null : /* @__PURE__ */ h.jsx(Ei, { onError: () => o?.("error"), children: /* @__PURE__ */ h.jsx(f.Suspense, { fallback: null, children: /* @__PURE__ */ h.jsx(
    Si,
    {
      blobUrl: d,
      opacity: t,
      exposeRoof: r,
      mountElevation: a,
      onModelHeight: s,
      onModelFootprint: c,
      children: u
    }
  ) }) });
}
class _i extends f.Component {
  constructor() {
    super(...arguments), this.state = { failed: !1 };
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function bi({
  url: e,
  opacity: t,
  selfNormalize: r,
  roofAware: a,
  exposeInterior: o,
  mountElevation: s,
  onReady: c
}) {
  const { scene: u } = Vr(e);
  f.useEffect(() => {
    c?.();
  }, [u, c]);
  const d = f.useMemo(
    () => Vn(u, { roofAware: a }),
    [u, a]
  ), l = d.merged;
  f.useEffect(() => {
    Yr(e, u);
  }, [e, u]);
  const v = l?.group ?? u, m = f.useMemo(() => {
    if (!r) return null;
    const g = new Et().setFromObject(u);
    return {
      offset: Nn(g),
      unitScale: kn(g)
    };
  }, [u, r]);
  return f.useEffect(() => {
    if (v.traverse((R) => {
      const w = R;
      w.isMesh && (w.raycast = () => {
      });
    }), va(v, t), !o) return;
    const g = Math.min(Xn, t), _ = d.exposure ? Yn(v, d.exposure, {
      opacity: g
    }) : Kn(v, { opacity: g });
    return () => _.restore();
  }, [v, t, d, o, s]), m ? /* @__PURE__ */ h.jsx("group", { scale: m.unitScale, children: /* @__PURE__ */ h.jsx(
    "group",
    {
      position: [
        m.offset.x,
        m.offset.y,
        m.offset.z
      ],
      children: /* @__PURE__ */ h.jsx("primitive", { object: v, dispose: null })
    }
  ) }) : /* @__PURE__ */ h.jsx("primitive", { object: v, dispose: null });
}
function er({
  layer: e,
  selfNormalize: t = !1,
  exposeInterior: r = !1,
  mountElevation: a = 0,
  onStatus: o
}) {
  const { blobUrl: s, status: c } = Vt(e.url), u = f.useRef(o);
  f.useEffect(() => {
    u.current = o;
  }, [o]), f.useEffect(() => {
    c === "error" && u.current?.("error");
  }, [c]);
  const d = f.useCallback(() => u.current?.("ready"), []), l = e.type === "ARCHITECTURAL";
  return c === "error" || !s ? null : /* @__PURE__ */ h.jsx(_i, { children: /* @__PURE__ */ h.jsx(f.Suspense, { fallback: null, children: /* @__PURE__ */ h.jsx(
    bi,
    {
      url: s,
      opacity: e.opacity,
      selfNormalize: t && !e.preNormalized,
      roofAware: l,
      exposeInterior: r && l,
      mountElevation: a,
      onReady: o ? d : void 0
    }
  ) }) });
}
const Ft = 20, Lt = 20;
function Ri({
  blobUrl: e,
  width: t,
  height: r,
  elevation: a,
  opacity: o
}) {
  const s = hr(e);
  return /* @__PURE__ */ h.jsxs(
    "mesh",
    {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, a, 0],
      receiveShadow: !0,
      children: [
        /* @__PURE__ */ h.jsx("planeGeometry", { args: [t, r] }),
        /* @__PURE__ */ h.jsx(
          "meshStandardMaterial",
          {
            map: s,
            toneMapped: !1,
            transparent: o < 1,
            opacity: o,
            depthWrite: o >= 1
          }
        )
      ]
    }
  );
}
function yn({
  url: e,
  width: t = Ft,
  height: r = Lt,
  elevation: a = 0,
  opacity: o = 1,
  fallback: s = "plane",
  onStatus: c
}) {
  const { blobUrl: u, status: d } = Vt(e);
  return f.useEffect(() => {
    c && c(d === "error" ? "error" : d === "ready" ? "ready" : "loading");
  }, [d, c]), d === "error" || !u ? s === "plane" ? /* @__PURE__ */ h.jsx(jr, { width: t, height: r }) : null : /* @__PURE__ */ h.jsx(
    Ri,
    {
      blobUrl: u,
      width: t,
      height: r,
      elevation: a,
      opacity: o
    }
  );
}
function jr({
  width: e = Ft,
  height: t = Lt
}) {
  return /* @__PURE__ */ h.jsxs("mesh", { rotation: [-Math.PI / 2, 0, 0], position: [0, 0, 0], receiveShadow: !0, children: [
    /* @__PURE__ */ h.jsx("planeGeometry", { args: [e, t] }),
    /* @__PURE__ */ h.jsx("meshStandardMaterial", { color: "#262320" })
  ] });
}
function Ci({
  zone: e,
  width: t = Ft,
  height: r = Lt
}) {
  const a = f.useMemo(() => {
    if (!e.polygon2d || e.polygon2d.length < 3)
      return null;
    const o = new dr();
    return e.polygon2d.forEach((s, c) => {
      const u = (s.x - 0.5) * t, d = (0.5 - s.y) * r;
      c === 0 ? o.moveTo(u, d) : o.lineTo(u, d);
    }), o.closePath(), new fr(o);
  }, [r, t, e.polygon2d]);
  return a ? /* @__PURE__ */ h.jsx("mesh", { geometry: a, rotation: [-Math.PI / 2, 0, 0], position: [0, 0.01, 0], children: /* @__PURE__ */ h.jsx(
    "meshBasicMaterial",
    {
      color: e.color ?? "#00C2CB",
      transparent: !0,
      opacity: 0.25,
      side: ot
    }
  ) }) : null;
}
function Ti({
  space: e,
  width: t = Ft,
  height: r = Lt
}) {
  const a = e.color ?? Pn(e.kind, e.subKind).color, o = f.useMemo(() => {
    if (!e.polygon2d || e.polygon2d.length < 3)
      return null;
    const s = new dr();
    return e.polygon2d.forEach((c, u) => {
      const d = (c.x - 0.5) * t, l = (0.5 - c.y) * r;
      u === 0 ? s.moveTo(d, l) : s.lineTo(d, l);
    }), s.closePath(), new fr(s);
  }, [r, t, e.polygon2d]);
  return o ? /* @__PURE__ */ h.jsx("mesh", { geometry: o, rotation: [-Math.PI / 2, 0, 0], position: [0, 0.012, 0], children: /* @__PURE__ */ h.jsx(
    "meshBasicMaterial",
    {
      color: a,
      transparent: !0,
      opacity: 0.25,
      side: ot
    }
  ) }) : null;
}
function Ii(e, t) {
  if (e.currentFloor === t) return !0;
  const { destinationFloor: r, direction: a } = e;
  return r == null || a === "idle" ? !1 : r === t || e.currentFloor === t;
}
function Ai(e, t, r) {
  return e === "building" || t == null || !r ? "stack" : Ii(r, t) ? "floor-car" : "floor-lobby";
}
function Oi(e) {
  return e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
}
function xa(e) {
  return e.destinationFloor != null && e.direction !== "idle" && e.destinationFloor !== e.currentFloor;
}
function Fi(e) {
  return xa(e) && e.destinationFloor != null ? e.destinationFloor : e.currentFloor;
}
function Li({
  elevatorState: e,
  manifestFloors: t,
  stack: r,
  localYOffset: a,
  authoredFloorId: o,
  baseX: s,
  baseZ: c,
  floorLocalY: u = !1,
  floorElevationOffset: d = 0,
  onMotionActivity: l,
  children: v
}) {
  const m = f.useRef(null), g = be(($) => $.invalidate), _ = f.useRef(l);
  _.current = l;
  const R = f.useRef(!1), w = f.useRef(
    cn(
      e.currentFloor,
      t,
      r,
      a,
      o
    )
  ), A = f.useRef({
    active: !1,
    startY: w.current,
    endY: w.current,
    progress: 0,
    duration: 0
  }), T = f.useRef(null), O = ($) => u ? a + d : cn(
    $,
    t,
    r,
    a,
    o
  ), j = xa(e);
  return f.useEffect(() => {
    if (!j || e.destinationFloor == null) {
      T.current = null, A.current.active = !1;
      return;
    }
    const $ = e.destinationFloor, I = O($);
    if (T.current === $ && (A.current.active || Math.abs(w.current - I) < 0.01))
      return;
    T.current = $;
    const b = w.current, x = Math.abs(I - b) / un * ln;
    A.current = {
      active: !0,
      startY: b,
      endY: I,
      progress: 0,
      duration: Math.max(x, ln * 0.25)
    };
  }, [
    j,
    e.destinationFloor,
    e.direction,
    t,
    r,
    a,
    o
  ]), f.useEffect(() => {
    g();
  }, [e, g]), f.useEffect(
    () => () => {
      R.current && (R.current = !1, _.current?.(!1));
    },
    []
  ), _t(($, I) => {
    const b = m.current;
    if (!b) return;
    let N = !1;
    if (A.current.active) {
      A.current.progress += I / A.current.duration;
      const x = Math.min(1, A.current.progress), C = Oi(x);
      w.current = A.current.startY + (A.current.endY - A.current.startY) * C, x >= 1 ? (A.current.active = !1, w.current = A.current.endY) : N = !0;
    } else {
      const x = O(Fi(e));
      if (j)
        w.current = x;
      else {
        const C = x - w.current;
        Math.abs(C) > un ? w.current = x : Math.abs(C) > 1e-3 ? (w.current += C * Math.min(1, I * 12), N = !0) : w.current = x;
      }
    }
    b.position.set(s, w.current, c), N && g(), R.current !== N && (R.current = N, _.current?.(N));
  }), /* @__PURE__ */ h.jsx("group", { ref: m, children: v });
}
const ki = /bulb|light|lamp|glow|emissive/i;
function wn() {
  return null;
}
function Ni(e, t, r = !1) {
  const { emissive: a } = Ur(
    t.brightnessPercent,
    t.isOn
  ), s = a * (r ? 1.25 : 1), c = new Kr(t.colorHex), u = [];
  e.traverse((m) => {
    const g = m;
    g.isMesh && u.push(g);
  });
  const d = u.filter((m) => ki.test(m.name)), l = d.length > 0 ? d : u, v = t.isOn ? s * (d.length > 0 ? 1 : 0.65) : 0;
  for (const m of l) {
    const g = m.material;
    (Array.isArray(g) ? g : [g]).forEach((R) => {
      R instanceof or && (R.emissive.copy(c), R.emissiveIntensity = v, R.needsUpdate = !0);
    });
  }
}
function Pi({
  lightState: e,
  selected: t = !1,
  mountLights: r = !0
}) {
  const { spotLight: a, pointFill: o, emissive: s } = f.useMemo(
    () => Ur(e.brightnessPercent, e.isOn),
    [e.brightnessPercent, e.isOn]
  ), c = t ? 1.15 : 1, u = e.brightnessPercent / 100, d = 0.1 + u * 0.06, l = 0.22 + u * 0.18;
  return e.isOn ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    r && /* @__PURE__ */ h.jsx(
      "spotLight",
      {
        color: e.colorHex,
        intensity: a * c,
        angle: 0.55,
        penumbra: 0.45,
        distance: 20,
        decay: 2,
        castShadow: !1,
        children: /* @__PURE__ */ h.jsx("object3D", { attach: "target", position: [0, -3, 0] })
      }
    ),
    r && /* @__PURE__ */ h.jsx(
      "pointLight",
      {
        color: e.colorHex,
        intensity: o * c,
        distance: 18,
        decay: 2,
        castShadow: !1
      }
    ),
    /* @__PURE__ */ h.jsxs("mesh", { raycast: wn, scale: d, children: [
      /* @__PURE__ */ h.jsx("sphereGeometry", { args: [1, 16, 16] }),
      /* @__PURE__ */ h.jsx(
        "meshBasicMaterial",
        {
          color: e.colorHex,
          transparent: !0,
          opacity: 0.55 + s * 0.08,
          depthWrite: !1,
          toneMapped: !1
        }
      )
    ] }),
    /* @__PURE__ */ h.jsxs("mesh", { raycast: wn, scale: l, children: [
      /* @__PURE__ */ h.jsx("sphereGeometry", { args: [1, 12, 12] }),
      /* @__PURE__ */ h.jsx(
        "meshBasicMaterial",
        {
          color: e.colorHex,
          transparent: !0,
          opacity: 0.12 + u * 0.1,
          depthWrite: !1,
          toneMapped: !1,
          blending: qn
        }
      )
    ] })
  ] }) : null;
}
function ji(e) {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = e.clone();
  return Ma(e, a, function(o, s) {
    t.set(s, o), r.set(o, s);
  }), a.traverse(function(o) {
    if (!o.isSkinnedMesh) return;
    const s = o, c = t.get(o), u = c.skeleton.bones;
    s.skeleton = c.skeleton.clone(), s.bindMatrix.copy(c.bindMatrix), s.skeleton.bones = u.map(function(d) {
      return r.get(d);
    }), s.bind(s.skeleton, s.bindMatrix);
  }), a;
}
function Ma(e, t, r) {
  r(e, t);
  for (let a = 0; a < e.children.length; a++)
    Ma(e.children[a], t.children[a], r);
}
function Di(e) {
  return typeof e == "number" || typeof e == "string" || typeof e == "boolean" ? e : null;
}
function zi(e) {
  const { program: t } = e;
  let r = null, a = !1, o = null, s = {}, c = "", u = "", d, l = [];
  const v = /* @__PURE__ */ new Set();
  let m = !1;
  const g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map();
  let w = !1, A = !1, T = !1, O = null, j = "", $ = "";
  const I = { evaluations: 0, applies: 0, skippedApplies: 0 };
  function b(B) {
    T !== B && (T = B, e.onActivityChange?.(B));
  }
  function N() {
    O !== null && (e.clearTimeoutFn(O), O = null);
  }
  function x(B) {
    return t.channelsUsed.map((k) => k in B ? `${k}=${String(B[k])}` : `${k}?`).join("|");
  }
  function C(B) {
    const k = R.get(B.key);
    if (k) return k;
    const Z = e.clipsByName.get(B.clip);
    if (!Z)
      return e.warnOnce(
        B.clip,
        `clip "${B.clip}" is not in the loaded model — skipping (was the visual replaced after the profile was authored?)`
      ), null;
    const V = B.trackFilter ? B.trackFilter.nodeNamePrefixes.join(",") : "", J = `${B.clip}|${B.additive ? "add" : "raw"}|${V}`;
    let ne = _.get(J);
    ne || (ne = Z, B.trackFilter && (ne = e.filterClip(ne, B.trackFilter.nodeNamePrefixes)), B.additive && (ne = e.makeAdditiveClone(ne)), _.set(J, ne));
    let K = ne;
    for (const [H, de] of R)
      if (H !== B.key && de === K) {
        K = e.cloneClip(ne);
        break;
      }
    return R.set(B.key, K), K;
  }
  function q(B) {
    return B.map(
      (k) => `${k.key}~${k.weight.toFixed(5)}~${k.timeScale.toFixed(5)}~${k.mode}~${k.time !== void 0 ? k.time.toFixed(5) : ""}`
    ).sort().join(";");
  }
  function W(B, k) {
    const Z = q(B);
    if (Z !== j) {
      j = Z, I.applies++;
      const J = /* @__PURE__ */ new Set();
      let ne = !1;
      for (const K of B) {
        J.add(K.key);
        let H = g.get(K.key);
        if (!H) {
          const de = C(K);
          if (!de) continue;
          H = e.mixer.clipAction(de), H.reset(), H.play(), g.set(K.key, H);
        }
        if (H.enabled = !0, H.setEffectiveWeight(K.weight), K.mode === "loop" ? (H.setLoop(e.loopRepeat, 1 / 0), H.clampWhenFinished = !1, H.paused = !1, H.timeScale = K.timeScale) : K.mode === "once" ? (H.setLoop(e.loopOnce, 1), H.clampWhenFinished = !0, H.paused = !1, H.timeScale = K.timeScale) : H.paused = !0, K.time !== void 0) {
          const ae = R.get(K.key)?.duration ?? K.time;
          H.time = Math.max(0, Math.min(ae, K.time));
        }
        K.mode !== "pin" && (ne = !0);
      }
      for (const [K, H] of g)
        J.has(K) || (H.stop(), g.delete(K));
      A = ne, ne || e.mixer.update(0), e.invalidate();
    } else
      I.skippedApplies++;
    k && Z !== $ && ($ = Z, e.onPoseSettled?.());
  }
  function ee() {
    if (a) return;
    const B = e.nowSec(), k = l.filter(
      (ne) => !v.has(ne.id)
    ), Z = {
      nowSec: B,
      status: o,
      readings: s,
      commands: k,
      wallClock: { minutesSinceMidnight: e.wallClockMinutes() },
      ...d ? { simulate: d } : {}
    };
    I.evaluations++;
    const V = Fa(t, r, Z);
    r = V.state, m = !0;
    const J = V.output;
    if (J.consumedCommandIds.length > 0) {
      for (const ne of J.consumedCommandIds) v.add(ne);
      if (v.size > 64) {
        const ne = [...v].slice(-32);
        v.clear();
        for (const K of ne) v.add(K);
      }
      e.onCommandsConsumed?.(J.consumedCommandIds);
    }
    if (w = J.evalActive, W(J.tracks, J.poseSettled), b(w || A), N(), J.nextEvalAtSec !== null) {
      const ne = Math.max(0, (J.nextEvalAtSec - B) * 1e3) + 4;
      O = e.setTimeoutFn(() => {
        O = null, ee();
      }, ne);
    }
  }
  return {
    setInputs(B) {
      if (a) return;
      let k = !m;
      B.status !== o && (o = B.status, k = !0);
      const Z = {};
      for (const [K, H] of Object.entries(B.readings ?? {})) {
        const de = Di(H);
        de !== null && (Z[K] = de);
      }
      const V = x(Z);
      V !== c ? (s = Z, c = V, k = !0) : s = Z;
      const J = B.simulate, ne = J ? JSON.stringify(J) : "";
      ne !== u && (u = ne, d = J, k = !0), l = B.commands ?? [], l.some((K) => !v.has(K.id)) && (k = !0), k && ee();
    },
    frame(B) {
      a || (w && ee(), (A || w) && (e.mixer.update(B), e.invalidate()));
    },
    resettle() {
      a || (r = null, j = "", ee());
    },
    dispose() {
      a = !0, N(), e.mixer.stopAllAction(), g.clear(), b(!1);
    },
    isActive() {
      return T;
    },
    stats: I
  };
}
function Ui(e, t) {
  const r = e.tracks.filter(
    (a) => t.some((o) => a.name.startsWith(o))
  );
  return new mo(`${e.name}∴filtered`, e.duration, r);
}
function Bi({
  root: e,
  clips: t,
  target: r,
  readings: a,
  onPoseSettled: o,
  onActivityChange: s,
  onCommandsConsumed: c
}) {
  const u = f.useRef(null), d = f.useRef(/* @__PURE__ */ new Set()), l = be((I) => I.invalidate), v = f.useRef(o);
  v.current = o;
  const m = f.useRef(s);
  m.current = s;
  const g = f.useRef(c);
  g.current = c;
  const _ = f.useRef(l);
  _.current = l;
  const R = r?.program ?? null, w = r?.semanticHash ?? null, A = f.useMemo(() => {
    const I = /* @__PURE__ */ new Map();
    for (const b of t) I.set(b.name, b);
    return I;
  }, [t]), T = f.useRef(r);
  T.current = r;
  const O = f.useRef(a);
  O.current = a, f.useEffect(() => {
    if (!e || !R || t.length === 0) return;
    const I = new uo(e), b = zi({
      program: R,
      mixer: I,
      clipsByName: A,
      loopOnce: ho,
      loopRepeat: fo,
      makeAdditiveClone: (x) => po.makeClipAdditive(
        x.clone()
      ),
      filterClip: (x, C) => Ui(x, C),
      cloneClip: (x) => x.clone(),
      nowSec: () => performance.now() / 1e3,
      wallClockMinutes: () => {
        const x = /* @__PURE__ */ new Date();
        return x.getHours() * 60 + x.getMinutes();
      },
      setTimeoutFn: (x, C) => window.setTimeout(x, C),
      clearTimeoutFn: (x) => window.clearTimeout(x),
      invalidate: () => _.current(),
      onActivityChange: (x) => m.current?.(x),
      onPoseSettled: () => v.current?.(),
      onCommandsConsumed: (x) => g.current?.(x),
      warnOnce: (x, C) => (d.current, void 0)
    });
    u.current = b;
    const N = T.current;
    return b.setInputs({
      status: N?.status ?? null,
      readings: O.current ?? {},
      commands: N?.commands,
      simulate: N?.simulate
    }), () => {
      b.dispose(), I.stopAllAction(), I.uncacheRoot(e), u.current = null;
    };
  }, [e, w, A]), f.useEffect(() => {
    const I = u.current;
    !I || !r || I.setInputs({
      status: r.status,
      readings: a ?? {},
      commands: r.commands,
      simulate: r.simulate
    });
  });
  const j = r?.resettleNonce ?? 0, $ = f.useRef(j);
  f.useEffect(() => {
    j !== $.current && ($.current = j, u.current?.resettle());
  }, [j]), _t((I, b) => {
    u.current?.frame(b);
  });
}
const Xt = 0.04;
function ya(e, t = Xt) {
  const r = new ce(), a = new ce();
  return e.getSize(r), e.getCenter(a), {
    size: [
      r.x + 2 * t,
      r.y + 2 * t,
      r.z + 2 * t
    ],
    center: [a.x, a.y, a.z]
  };
}
function Hi(e, t = Xt) {
  e.updateWorldMatrix(!0, !0);
  const r = new Et().setFromObject(e);
  if (r.isEmpty()) return null;
  const a = e.parent;
  return a && r.applyMatrix4(new Ht().copy(a.matrixWorld).invert()), ya(r, t);
}
function Gi(e, t = Xt) {
  return {
    size: [
      e.x + 2 * t,
      e.y + 2 * t,
      e.z + 2 * t
    ],
    center: [0, 0, 0]
  };
}
function Zi(e, t, r = Xt) {
  return {
    size: [e + 2 * r, t + 2 * r, 2 * r],
    center: [0, 0, 0]
  };
}
function $i(e, t = Xt) {
  const a = e ? 0.75 : 0.6, o = e ? Math.max(0.6, 0.3) : 0.6;
  return {
    size: [0.6 + 2 * t, o + 2 * t, a + 2 * t],
    center: e ? [0, 0, 0.225] : [0, 0, 0]
  };
}
const Wi = 0.9;
function wa({
  color: e,
  selected: t,
  size: r,
  center: a
}) {
  return /* @__PURE__ */ h.jsxs("mesh", { raycast: Vi, position: a, children: [
    /* @__PURE__ */ h.jsx("boxGeometry", { args: r }),
    /* @__PURE__ */ h.jsx(
      "meshBasicMaterial",
      {
        color: e,
        transparent: !0,
        opacity: t ? 0.28 : 0.16,
        depthWrite: !1
      }
    )
  ] });
}
function Vi() {
  return null;
}
class Ea extends f.Component {
  constructor() {
    super(...arguments), this.state = { failed: !1 };
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
function Yi({
  blobUrl: e,
  color: t,
  selected: r,
  hovered: a,
  lightState: o,
  nativeScale: s = !1,
  animationTarget: c,
  animationReadings: u,
  onPoseSettled: d,
  onAnimationActivity: l,
  onAnimationCommandsConsumed: v
}) {
  const { scene: m, animations: g } = Vr(e);
  f.useEffect(() => {
    Yr(e, m);
  }, [e, m]);
  const _ = f.useMemo(() => {
    let O = !1;
    m.traverse(($) => {
      $.isSkinnedMesh && (O = !0);
    });
    const j = O ? ji(m) : m.clone(!0);
    return j.traverse(($) => {
      const I = $;
      I.isMesh && (I.raycast = () => {
      }, Array.isArray(I.material) ? I.material = I.material.map((b) => b.clone()) : I.material && (I.material = I.material.clone()));
    }), j;
  }, [m]);
  Bi({
    root: c ? _ : null,
    clips: g,
    target: c ?? null,
    readings: u,
    onPoseSettled: d,
    onActivityChange: l,
    onCommandsConsumed: v
  });
  const { unitScale: R, offset: w, modelSize: A } = f.useMemo(() => {
    if (s) {
      const N = new Et().setFromObject(m), x = new ce();
      return N.getSize(x), {
        unitScale: 1,
        offset: new ce(0, 0, 0),
        modelSize: x
      };
    }
    const O = new Et().setFromObject(m), j = new ce();
    O.getSize(j);
    const $ = Math.max(j.x, j.y, j.z) || 1, I = new ce();
    O.getCenter(I);
    const b = Wi / $;
    return {
      unitScale: b,
      offset: I.multiplyScalar(-1),
      modelSize: j.multiplyScalar(b)
    };
  }, [m, s]), T = f.useMemo(() => {
    if (s) {
      const O = new Et().setFromObject(m);
      return ya(O);
    }
    return Gi(A);
  }, [m, s, A]);
  return f.useEffect(() => {
    o && Ni(_, o, r || a);
  }, [_, o, r, a]), /* @__PURE__ */ h.jsxs("group", { children: [
    /* @__PURE__ */ h.jsx("group", { scale: R, children: /* @__PURE__ */ h.jsx("group", { position: [w.x, w.y, w.z], children: /* @__PURE__ */ h.jsx("primitive", { object: _, dispose: null }) }) }),
    (r || a) && /* @__PURE__ */ h.jsx(
      wa,
      {
        color: t,
        selected: r,
        size: T.size,
        center: T.center
      }
    )
  ] });
}
function Ki({
  url: e,
  color: t,
  selected: r,
  hovered: a,
  fallback: o,
  lightState: s,
  nativeScale: c = !1,
  animationTarget: u,
  animationReadings: d,
  onPoseSettled: l,
  onAnimationActivity: v,
  onAnimationCommandsConsumed: m
}) {
  const { blobUrl: g, status: _ } = Vt(e);
  return _ === "error" || !g ? /* @__PURE__ */ h.jsx(h.Fragment, { children: o }) : /* @__PURE__ */ h.jsx(Ea, { fallback: o, children: /* @__PURE__ */ h.jsx(f.Suspense, { fallback: o, children: /* @__PURE__ */ h.jsx(
    Yi,
    {
      blobUrl: g,
      color: t,
      selected: r,
      hovered: a,
      lightState: s,
      nativeScale: c,
      animationTarget: u,
      animationReadings: d,
      onPoseSettled: l,
      onAnimationActivity: v,
      onAnimationCommandsConsumed: m
    }
  ) }) });
}
function Xi({
  blobUrl: e,
  color: t,
  selected: r,
  hovered: a,
  width: o,
  height: s
}) {
  const c = hr(e), [u, d] = La(o, s), l = f.useMemo(
    () => Zi(u, d),
    [u, d]
  );
  return /* @__PURE__ */ h.jsxs("group", { children: [
    /* @__PURE__ */ h.jsx("sprite", { scale: [u, d, 1], children: /* @__PURE__ */ h.jsx(
      "spriteMaterial",
      {
        map: c,
        transparent: !0,
        alphaTest: 0.05,
        toneMapped: !1
      }
    ) }),
    (r || a) && /* @__PURE__ */ h.jsx(
      wa,
      {
        color: t,
        selected: r,
        size: l.size,
        center: l.center
      }
    )
  ] });
}
function qi({
  url: e,
  color: t,
  selected: r,
  hovered: a,
  fallback: o,
  width: s,
  height: c
}) {
  const { blobUrl: u, status: d } = Vt(e);
  return d === "error" || !u ? /* @__PURE__ */ h.jsx(h.Fragment, { children: o }) : /* @__PURE__ */ h.jsx(Ea, { fallback: o, children: /* @__PURE__ */ h.jsx(f.Suspense, { fallback: o, children: /* @__PURE__ */ h.jsx(
    Xi,
    {
      blobUrl: u,
      color: t,
      selected: r,
      hovered: a,
      width: s,
      height: c
    }
  ) }) });
}
function Qi(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.center[0] === t.center[0] && e.center[1] === t.center[1] && e.center[2] === t.center[2] && e.size[0] === t.size[0] && e.size[1] === t.size[1] && e.size[2] === t.size[2];
}
function Ji({
  targetRef: e,
  revision: t,
  fallbackBounds: r = null,
  onSelect: a,
  onPointerOver: o,
  onPointerOut: s
}) {
  const [c, u] = f.useState(r);
  return f.useLayoutEffect(() => {
    const d = e.current, l = d ? Hi(d) ?? r : r;
    u((v) => Qi(v, l) ? v : l);
  }, [e, t, r]), c ? /* @__PURE__ */ h.jsx(
    "mesh",
    {
      visible: !1,
      position: c.center,
      onClick: (d) => {
        d.stopPropagation(), a();
      },
      onPointerOver: (d) => {
        d.stopPropagation(), o();
      },
      onPointerOut: () => s(),
      children: /* @__PURE__ */ h.jsx("boxGeometry", { args: c.size })
    }
  ) : null;
}
const Sa = {
  HVAC: "#0891b2",
  // cyan
  LIGHTING: "#d97706",
  // amber
  CCTV: "#7c3aed",
  // violet
  SENSOR: "#059669",
  // emerald
  ELEVATOR: "#2563eb",
  // blue
  ENERGY: "#ea580c",
  // orange
  WATER: "#0284c7",
  // sky
  FIRE: "#dc2626",
  // red
  ACCESS_CONTROL: "#4f46e5",
  // indigo
  SMART_BIN: "#16a34a",
  // green
  DOOR: "#9a3412",
  // woody brown
  CUSTOM: "#475569"
  // slate
}, es = Sa.CUSTOM, En = {
  temperature: "#ef4444",
  // red
  humidity: "#3b82f6",
  // blue
  co2: "#6366f1",
  // indigo
  pm25: "#8b5cf6",
  // violet
  voc: "#a855f7",
  // purple
  air_quality: "#14b8a6",
  // teal
  motion: "#f59e0b",
  // amber
  door_contact: "#d97706",
  // amber-600
  window_contact: "#ea580c",
  // orange-600
  glass_break: "#dc2626",
  // red-600
  occupancy: "#10b981",
  // emerald
  leak_detection: "#0284c7",
  // sky
  flow_rate: "#0ea5e9",
  // sky-500
  water_pressure: "#06b6d4",
  // cyan
  water_quality: "#22d3ee",
  // cyan-400
  power_meter: "#eab308",
  // yellow
  current_sensor: "#facc15",
  // yellow-400
  voltage_monitor: "#f97316",
  // orange
  vibration: "#64748b",
  // slate
  tilt: "#475569",
  // slate-600
  strain: "#334155",
  // slate-700
  // Imported combined housing (temperature + humidity + CO2) and tank level.
  environment: "#84cc16",
  // lime
  water_level: "#0369a1"
  // sky-700
};
function ts(e) {
  return Math.max(0, Math.min(255, Math.round(e)));
}
function rs(e) {
  const t = e.replace("#", ""), r = t.length === 3 ? t.split("").map((a) => a + a).join("") : t;
  return [
    parseInt(r.slice(0, 2), 16),
    parseInt(r.slice(2, 4), 16),
    parseInt(r.slice(4, 6), 16)
  ];
}
function ns([e, t, r]) {
  return `#${[e, t, r].map((a) => ts(a).toString(16).padStart(2, "0")).join("")}`;
}
function Rr(e, t) {
  const [r, a, o] = rs(e), s = t >= 0 ? 255 : 0, c = Math.abs(t);
  return ns([
    r + (s - r) * c,
    a + (s - a) * c,
    o + (s - o) * c
  ]);
}
const sr = {
  // ─── Category defaults ──────────────────────────────────────────────
  HVAC: '<path d="M2 8h12a3 3 0 1 0-3-3.2"/><path d="M2 12.5h17a3 3 0 1 1-3 3.2"/><path d="M2 17h10a2.6 2.6 0 1 1-2.6 2.8"/>',
  LIGHTING: '<path d="M8.5 18.5h7"/><path d="M9.5 21.5h5"/><path d="M12 2.5a7 7 0 0 0-4.2 12.6c.8.6 1.2 1.5 1.2 2.4h6c0-.9.4-1.8 1.2-2.4A7 7 0 0 0 12 2.5Z"/>',
  CCTV: '<rect x="2.5" y="8" width="12" height="6" rx="3" transform="rotate(-12 8.5 11)"/><circle cx="5.6" cy="10.3" r="1.4" fill="#fff" stroke="none"/><path d="M13.6 9.4l4.4-1.4v6l-4.4-1.4"/><path d="M8 14.4l-1 3.4"/>',
  SENSOR: '<rect x="7" y="12" width="10" height="8" rx="1.5"/><path d="M12 12V9.2"/><path d="M9 9.2a4.5 4.5 0 0 1 6 0"/><path d="M6.6 6.8a8 8 0 0 1 10.8 0"/>',
  ELEVATOR: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18"/><path d="M8 11l1.6-2.4 1.6 2.4"/><path d="M13 13l1.6 2.4 1.6-2.4"/>',
  ENERGY: '<path d="M13 2 5 13.5h5.5L9.5 22 19 10h-6z" fill="#fff" stroke="none"/>',
  WATER: '<path d="M12 3s6.2 6.4 6.2 10.4A6.2 6.2 0 0 1 5.8 13.4C5.8 9.4 12 3 12 3Z"/><path d="M9.4 13.8a2.6 2.6 0 0 0 2.1 2.5"/>',
  FIRE: '<path d="M12 2c3 3.6 5 6.1 5 9.2A5 5 0 0 1 7 11.2c0-1.6.6-2.8 1.6-3.9.3 1 .9 1.7 1.7 2.1C10.4 7.5 12 5.7 12 2Z"/>',
  ACCESS_CONTROL: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><circle cx="9.5" cy="7" r="1" fill="#fff" stroke="none"/><circle cx="14.5" cy="7" r="1" fill="#fff" stroke="none"/><circle cx="9.5" cy="11" r="1" fill="#fff" stroke="none"/><circle cx="14.5" cy="11" r="1" fill="#fff" stroke="none"/><circle cx="9.5" cy="15" r="1" fill="#fff" stroke="none"/><circle cx="14.5" cy="15" r="1" fill="#fff" stroke="none"/><path d="M9.5 18.5h5"/>',
  SMART_BIN: '<path d="M5 7h14"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/><path d="M6.5 7l1 12.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5L17.5 7"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  DOOR: '<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M5.5 21h13"/><circle cx="14.5" cy="12" r="1" fill="#fff" stroke="none"/>',
  CUSTOM: '<path d="M12 2.5l7.5 4.3v8.4L12 19.5l-7.5-4.3V6.8z"/><circle cx="12" cy="11" r="2.6" fill="#fff" stroke="none"/>',
  // ─── SENSOR sub-kinds (23) ──────────────────────────────────────────
  "SENSOR::temperature": '<path d="M14 13.8V5a2.5 2.5 0 0 0-5 0v8.8a4.5 4.5 0 1 0 5 0Z"/><path d="M11.5 17.5V9.5"/><circle cx="11.5" cy="17.5" r="2" fill="#fff" stroke="none"/>',
  "SENSOR::humidity": '<path d="M12 3.5s5 5.2 5 8.7A5 5 0 0 1 7 12.2c0-3.5 5-8.7 5-8.7Z"/><circle cx="10.3" cy="10.2" r="1" fill="#fff" stroke="none"/><circle cx="13.7" cy="13.4" r="1" fill="#fff" stroke="none"/><path d="M14 9.2l-4 5.2"/>',
  "SENSOR::co2": '<circle cx="12" cy="12" r="3"/><circle cx="4.6" cy="12" r="2.2"/><circle cx="19.4" cy="12" r="2.2"/><path d="M6.6 11.2h2.8M6.6 12.8h2.8"/><path d="M14.6 11.2h2.6M14.6 12.8h2.6"/>',
  "SENSOR::pm25": '<circle cx="7" cy="8" r="1.4" fill="#fff" stroke="none"/><circle cx="13" cy="6.4" r="1.1" fill="#fff" stroke="none"/><circle cx="17" cy="10" r="1.3" fill="#fff" stroke="none"/><circle cx="9.6" cy="13" r="1.6" fill="#fff" stroke="none"/><circle cx="15" cy="15" r="1.2" fill="#fff" stroke="none"/><circle cx="6.6" cy="17" r="1" fill="#fff" stroke="none"/><circle cx="12" cy="18" r="1.3" fill="#fff" stroke="none"/>',
  "SENSOR::voc": '<path d="M10 3v5l-4.3 8.5A2 2 0 0 0 7.5 19.5h9a2 2 0 0 0 1.8-3L14 8V3"/><path d="M9 3h6"/><path d="M7.6 14h8.8"/><path d="M15.5 5.2c1 0 1 1.3 2 1.3"/>',
  "SENSOR::air_quality": '<path d="M4 16.5a8 8 0 0 1 16 0"/><path d="M12 16.5l4-3.6"/><circle cx="12" cy="16.5" r="1.4" fill="#fff" stroke="none"/><path d="M4 16.5h1.4M18.6 16.5H20M12 8.5v1.4"/>',
  "SENSOR::motion": '<circle cx="10" cy="5.5" r="2"/><path d="M10 8v6M7.5 11l2.5-1.3 2.5 1.3M7.6 20l2.4-6M10 14l2.4 6"/><path d="M15.8 6.2a5 5 0 0 1 0 8"/>',
  "SENSOR::door_contact": '<rect x="6" y="4" width="9" height="16" rx="1"/><path d="M5.5 20h9.5"/><circle cx="12.5" cy="12" r="0.9" fill="#fff" stroke="none"/><path d="M18 7v3.5M18 13.5V17"/>',
  "SENSOR::window_contact": '<rect x="4" y="4.5" width="16" height="12" rx="1"/><path d="M12 4.5v12M4 10.5h16"/><path d="M4 20h16"/>',
  "SENSOR::glass_break": '<rect x="4" y="4" width="16" height="16" rx="1"/><circle cx="11.5" cy="11" r="0.7" fill="#fff" stroke="none"/><path d="M11.5 11 8 5.5M11.5 11 17 6.5M11.5 11 18.5 12.5M11.5 11 14.5 18M11.5 11 7 17.5M11.5 11 5 9.5"/>',
  "SENSOR::occupancy": '<circle cx="8" cy="6.8" r="2.2"/><path d="M4.5 18v-2a3.5 3.5 0 0 1 7 0v2"/><circle cx="16" cy="6.8" r="2.2"/><path d="M12.5 18v-2a3.5 3.5 0 0 1 7 0v2"/>',
  "SENSOR::leak_detection": '<path d="M12 3.5s5 5.2 5 8.7A5 5 0 0 1 7 12.2C7 8.7 12 3.5 12 3.5Z"/><path d="M12 8.8v3.4"/><circle cx="12" cy="14.8" r="0.6" fill="#fff" stroke="none"/>',
  "SENSOR::flow_rate": '<path d="M3 9h12M3 15h12"/><path d="M13 5.5l5 6.5-5 6.5"/>',
  "SENSOR::water_pressure": '<path d="M4 16.5a8 8 0 0 1 16 0"/><path d="M12 16.5l3.6-4.2"/><circle cx="12" cy="16.5" r="1.3" fill="#fff" stroke="none"/><path d="M6.6 6.5s1.7 1.8 1.7 3a1.7 1.7 0 0 1-3.4 0C4.9 8.3 6.6 6.5 6.6 6.5Z"/>',
  "SENSOR::water_quality": '<path d="M12 3s5 5.4 5 9.2A5 5 0 0 1 7 12.2C7 8.4 12 3 12 3Z"/><path d="M9.4 12.6l1.9 1.9 3.3-3.6"/>',
  "SENSOR::power_meter": '<path d="M4 16.5a8 8 0 0 1 16 0"/><circle cx="12" cy="16.5" r="1.2" fill="#fff" stroke="none"/><path d="M12.8 6.5l-3.3 4.4h2.4l-.7 3.1 3.3-4.4h-2.4z" fill="#fff" stroke="none"/>',
  "SENSOR::current_sensor": '<path d="M15.5 5.6A7 7 0 1 0 18.4 12"/><path d="M6.2 12c1.5-3 3-3 4.5 0s3 3 4.5 0"/>',
  "SENSOR::voltage_monitor": '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M12.6 8.4l-3.1 4.3h2.4l-.7 2.9 3-4.2h-2.3z" fill="#fff" stroke="none"/>',
  "SENSOR::vibration": '<rect x="9" y="8" width="6" height="8" rx="1"/><path d="M6 8.2c-1.6 1.6-1.6 6 0 7.6M3.8 6c-2.6 2.6-2.6 9.4 0 12M18 8.2c1.6 1.6 1.6 6 0 7.6M20.2 6c2.6 2.6 2.6 9.4 0 12"/>',
  "SENSOR::tilt": '<path d="M4 18.5h16"/><path d="M4 18.5 16 8"/><path d="M4 18.5a7 7 0 0 1 4.7-4.4"/><circle cx="13" cy="10.5" r="1.6" fill="#fff" stroke="none"/>',
  "SENSOR::strain": '<rect x="4" y="9" width="16" height="6" rx="1"/><path d="M6 9v6M9 9v6M12 9v6M15 9v6M18 9v6"/><path d="M2 12h2M20 12h2"/>',
  "SENSOR::environment": '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M8.4 14.6V9.4a1.5 1.5 0 0 1 3 0v5.2a2.4 2.4 0 1 1-3 0Z"/><path d="M16 8.6s1.9 2.2 1.9 3.5a1.9 1.9 0 0 1-3.8 0c0-1.3 1.9-3.5 1.9-3.5Z"/><path d="M14.4 16.4h3.4"/>',
  "SENSOR::water_level": '<path d="M5.5 4v14.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V4"/><path d="M5.5 13.2c1.6 0 2.1-1.2 3.2-1.2s1.6 1.2 3.2 1.2 2.1-1.2 3.2-1.2 1.6 1.2 3.2 1.2"/><path d="M5.5 16.8c1.6 0 2.1-1.2 3.2-1.2s1.6 1.2 3.2 1.2 2.1-1.2 3.2-1.2 1.6 1.2 3.2 1.2"/>',
  // ─── FIRE sub-kinds (4) ─────────────────────────────────────────────
  "FIRE::smoke": '<ellipse cx="12" cy="9" rx="8" ry="3"/><path d="M4 9v1.6a8 3 0 0 0 16 0V9"/><circle cx="12" cy="9.6" r="1" fill="#fff" stroke="none"/><path d="M8.8 16c0-1.6 2-1.6 2-3.2M13.2 16.4c0-1.6 2-1.6 2-3.2"/>',
  "FIRE::fire": '<path d="M12 2c3 3.6 5 6.1 5 9.2A5 5 0 0 1 7 11.2c0-1.6.6-2.8 1.6-3.9.3 1 .9 1.7 1.7 2.1C10.4 7.5 12 5.7 12 2Z"/>',
  "FIRE::gas_leak": '<path d="M7 15a3.5 3.5 0 0 1 .3-7 4.5 4.5 0 0 1 8.7-.6A3 3 0 0 1 16.5 15H7Z"/><path d="M9 18.5v.01M12 19.5v.01M15 18.5v.01" stroke-width="2.6"/>',
  "FIRE::carbon_monoxide": '<circle cx="8" cy="12" r="3.6"/><circle cx="17" cy="12" r="2.6"/><path d="M11.8 11h2.2M11.8 12.4h2.2"/>',
  // ─── HVAC sub-kinds (6) ─────────────────────────────────────────────
  "HVAC::ahu": '<rect x="3" y="6" width="18" height="12" rx="1.5"/><circle cx="9" cy="12" r="3.2"/><path d="M9 12l2.1-2M9 12l-.6 3"/><path d="M15.5 9v6M17.8 9v6"/>',
  "HVAC::vav": '<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M7 8v8M17 8v8"/><path d="M8.5 9.5l7 5"/>',
  "HVAC::thermostat": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.3" fill="#fff" stroke="none"/><path d="M12 5.5v1.8M12 16.7v1.8M5.5 12h1.8M16.7 12h1.8M8 8l1.2 1.2"/>',
  "HVAC::duct_pressure": '<rect x="3" y="8" width="10" height="8" rx="1"/><path d="M13 12h2.4"/><circle cx="18" cy="12" r="3.4"/><path d="M18 12l1.6-1.6"/>',
  "HVAC::fcu": '<rect x="4" y="9" width="16" height="7" rx="1"/><circle cx="8" cy="12.5" r="2.2"/><path d="M13 10.5v5M15.5 10.5v5M18 10.5v5"/>',
  "HVAC::exhaust": '<circle cx="10.5" cy="12" r="6.8"/><path d="M10.5 12c0-3 2-4 3.8-2.8M10.5 12c3 0 4 2 2.8 3.8M10.5 12c0 3-2 4-3.8 2.8M10.5 12c-3 0-4-2-2.8-3.8"/><path d="M18.5 6l3 2.4-3 2.4M21.5 8.4h-5"/>',
  // ─── LIGHTING sub-kinds (4) ─────────────────────────────────────────
  "LIGHTING::basic": '<path d="M9 19h6M10 22h4M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4A6.5 6.5 0 0 0 12 3Z"/>',
  "LIGHTING::dimmable": '<path d="M12 2.5a6 6 0 0 0-3.7 10.7c.6.5.9 1.2.9 2h5.6c0-.8.3-1.5.9-2A6 6 0 0 0 12 2.5Z"/><path d="M8 18.5h8"/><circle cx="13.5" cy="18.5" r="1.6" fill="#fff" stroke="none"/><path d="M10 21.5h4"/>',
  "LIGHTING::tunable": '<path d="M12 2.5a6 6 0 0 0-3.7 10.7c.6.5.9 1.2.9 2h5.6c0-.8.3-1.5.9-2A6 6 0 0 0 12 2.5Z"/><path d="M12 2.6v13.6"/><path d="M9 18.5h6M10 21.5h4"/>',
  "LIGHTING::rgb": '<path d="M12 2.5a6 6 0 0 0-3.7 10.7c.6.5.9 1.2.9 2h5.6c0-.8.3-1.5.9-2A6 6 0 0 0 12 2.5Z"/><path d="M9 18.5h6M10 21.5h4"/><circle cx="9.9" cy="8.4" r="1.1" fill="#fff" stroke="none"/><circle cx="14.1" cy="8.4" r="1.1" fill="#fff" stroke="none"/><circle cx="12" cy="11" r="1.1" fill="#fff" stroke="none"/>',
  // ─── CCTV sub-kinds (6) ─────────────────────────────────────────────
  "CCTV::ptz": '<rect x="5.5" y="8" width="10" height="6" rx="2" transform="rotate(-10 10.5 11)"/><circle cx="8.4" cy="10.6" r="1.3" fill="#fff" stroke="none"/><path d="M5 16.5a5 5 0 0 0 8.4 1.4"/><path d="M13.4 17.9l.3-2.3M13.4 17.9l-2.2.7"/>',
  "CCTV::dome": '<path d="M4 13.2a8 8 0 0 1 16 0Z"/><path d="M3 13.2h18"/><circle cx="12" cy="10.2" r="1.6" fill="#fff" stroke="none"/>',
  "CCTV::bullet": '<rect x="4" y="8" width="13" height="6" rx="3"/><circle cx="7.5" cy="11" r="1.6" fill="#fff" stroke="none"/><path d="M12 14v4M9 18h6"/>',
  "CCTV::fixed": '<rect x="4" y="8" width="12" height="7" rx="1.5"/><circle cx="8" cy="11.5" r="1.8" fill="#fff" stroke="none"/><path d="M16 10l4.5-1.6v8.2L16 13"/>',
  "CCTV::fisheye": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M6.3 17.7l2.1-2.1"/>',
  "CCTV::thermal": '<rect x="4" y="8" width="12" height="7" rx="1.5"/><circle cx="8" cy="11.5" r="1.8" fill="#fff" stroke="none"/><path d="M17.5 8.4c1.1.9 1.1 2.3 0 3.2M20 6.8c2 1.7 2 5 0 6.8"/>',
  // ─── ELEVATOR sub-kinds (2) ─────────────────────────────────────────
  "ELEVATOR::passenger": '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18"/><circle cx="8" cy="7.5" r="1.6"/><path d="M8 9.4v4M6.5 10.6h3M6.8 18l1.2-4.6L9.2 18"/><path d="M15.5 8.5l1.5-2 1.5 2M15.5 15.5l1.5 2 1.5-2"/>',
  "ELEVATOR::service": '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18"/><path d="M6.5 8.5l1.5-2 1.5 2M6.5 15.5l1.5 2 1.5-2"/><path d="M15 9h3.2v5.2H15zM15 14.2l-.6 3.1M18.2 14.2l.6 3.1"/>',
  // ─── ACCESS_CONTROL sub-kinds (7) ───────────────────────────────────
  "ACCESS_CONTROL::gate": '<path d="M4.5 20.5V5.5M4.5 8h14l2 3-2 3h-14"/><path d="M4.5 20.5h6"/><path d="M8 9.5l2 3M12 9.5l2 3M16 9.5l1.4 2.1"/>',
  "ACCESS_CONTROL::lobby": '<rect x="7" y="3" width="10" height="18" rx="2"/><circle cx="12" cy="7.5" r="1.4" fill="#fff" stroke="none"/><path d="M9.5 12h5M9.5 14.5h5M9.5 17h5"/>',
  "ACCESS_CONTROL::video": '<rect x="4" y="5" width="16" height="11" rx="1.5"/><circle cx="11" cy="9.6" r="2.2"/><circle cx="16.4" cy="7.4" r="0.8" fill="#fff" stroke="none"/><path d="M8 19.5h8M12 16v3.5"/>',
  "ACCESS_CONTROL::unit": '<rect x="6" y="3" width="12" height="14" rx="2"/><rect x="9" y="6" width="6" height="4" rx="1"/><circle cx="12" cy="13" r="1.4" fill="#fff" stroke="none"/><path d="M8.8 20.5c0-1.8 1.5-3.2 3.2-3.2s3.2 1.4 3.2 3.2"/>',
  "ACCESS_CONTROL::audio": '<path d="M6 4.5c0 8 5.5 13.5 13.5 13.5l-2.4-3.5-3 .9c-2-1.2-3.7-2.9-4.9-4.9l.9-3z"/>',
  "ACCESS_CONTROL::parking_lock": '<rect x="4" y="3.5" width="16" height="16" rx="2.5"/><path d="M9 16V8h3.5a2.5 2.5 0 0 1 0 5H9"/>'
};
function an(e, t) {
  if (t) {
    const r = ka(e, t);
    if (sr[r]) return r;
  }
  return sr[e] ? e : "CUSTOM";
}
function as(e) {
  return Sa[e] ?? es;
}
function os(e, t) {
  return e === "SENSOR" && t && En[t] ? En[t] : as(e);
}
function is(e, t, r = {}) {
  const a = r.size ?? 40, o = r.radius ?? 11, s = an(e, t), c = sr[s] ?? sr.CUSTOM, u = os(e, t), d = Rr(u, 0.22), l = Rr(u, -0.08), v = Rr(u, 0.34), m = `dvi-${s.replace(/[^a-z0-9]/gi, "-")}`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${a}" height="${a}" role="img">`,
    `<defs><linearGradient id="${m}" x1="0" y1="0" x2="0" y2="1">`,
    `<stop offset="0" stop-color="${d}"/><stop offset="1" stop-color="${l}"/>`,
    "</linearGradient></defs>",
    `<rect x="1.25" y="1.25" width="37.5" height="37.5" rx="${o}" fill="url(#${m})" stroke="${v}" stroke-width="1.5"/>`,
    `<rect x="2.75" y="2.75" width="34.5" height="34.5" rx="${Math.max(o - 1.5, 2)}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>`,
    `<g transform="translate(8 8)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${c}</g>`,
    "</svg>"
  ].join("");
}
function ss(e, t, r = {}) {
  const a = is(e, t, r);
  return `data:image/svg+xml,${encodeURIComponent(a)}`;
}
const wt = 256, on = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map();
function cs(e, t, r) {
  return typeof document > "u" || typeof Image > "u" ? Promise.resolve(null) : new Promise((a) => {
    const o = new Image();
    o.decoding = "async", o.onload = () => {
      try {
        const s = document.createElement("canvas");
        s.width = wt, s.height = wt;
        const c = s.getContext("2d");
        if (!c) {
          a(null);
          return;
        }
        c.clearRect(0, 0, wt, wt), c.drawImage(o, 0, 0, wt, wt);
        const u = new Qn(s);
        u.colorSpace = ur, u.anisotropy = 4, u.needsUpdate = !0, on.set(r, u), a(u);
      } catch {
        a(null);
      } finally {
        cr.delete(r);
      }
    }, o.onerror = () => {
      cr.delete(r), a(null);
    }, o.src = ss(e, t, { size: wt });
  });
}
function ls(e, t) {
  const r = an(e, t), a = on.get(r);
  if (a) return Promise.resolve(a);
  let o = cr.get(r);
  return o || (o = cs(e, t, r), cr.set(r, o)), o;
}
function Sn(e, t) {
  return on.get(an(e, t)) ?? null;
}
function us(e, t) {
  const [, r] = f.useState(0), a = Sn(e, t);
  return f.useEffect(() => {
    if (Sn(e, t)) return;
    let o = !0;
    return ls(e, t).then(() => {
      o && r((s) => s + 1);
    }), () => {
      o = !1;
    };
  }, [e, t]), a;
}
function ds({
  type: e,
  subKind: t,
  size: r = 0.85,
  fallback: a = null,
  onReady: o
}) {
  const s = us(e, t);
  return f.useEffect(() => {
    s && o?.();
  }, [s, o]), s ? /* @__PURE__ */ h.jsxs("group", { children: [
    /* @__PURE__ */ h.jsx("sprite", { scale: [r, r, 1], children: /* @__PURE__ */ h.jsx("spriteMaterial", { map: s, transparent: !0, alphaTest: 0.5, toneMapped: !1 }) }),
    /* @__PURE__ */ h.jsxs("mesh", { visible: !1, raycast: fs, children: [
      /* @__PURE__ */ h.jsx("boxGeometry", { args: [r, r, r] }),
      /* @__PURE__ */ h.jsx("meshBasicMaterial", {})
    ] })
  ] }) : /* @__PURE__ */ h.jsx(h.Fragment, { children: a });
}
function fs() {
  return null;
}
const hs = {
  online: "#69E1B7",
  maintenance: "#FF9F1C",
  offline: "#9A938C",
  error: "#F96C5A"
}, Cr = 0.2;
function _n() {
  return null;
}
function ps({
  color: e,
  selected: t,
  inSelectedZone: r,
  showCone: a,
  lightState: o,
  muted: s = !1
}) {
  const c = o?.colorHex ?? e, u = o ? Ur(o.brightnessPercent, o.isOn) : null, d = u ? u.emissive * (t ? 1.25 : r ? 1.1 : 1) : t ? 0.8 : r ? 0.55 : s ? 0.15 : 0.3;
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsxs("mesh", { raycast: _n, children: [
      /* @__PURE__ */ h.jsx("sphereGeometry", { args: [0.3, 16, 16] }),
      /* @__PURE__ */ h.jsx(
        "meshStandardMaterial",
        {
          color: c,
          emissive: c,
          emissiveIntensity: d
        }
      )
    ] }),
    a && /* @__PURE__ */ h.jsxs(
      "mesh",
      {
        raycast: _n,
        position: [0, 0, 0.45],
        rotation: [Math.PI / 2, 0, 0],
        children: [
          /* @__PURE__ */ h.jsx("coneGeometry", { args: [0.12, 0.3, 12] }),
          /* @__PURE__ */ h.jsx(
            "meshStandardMaterial",
            {
              color: c,
              emissive: c,
              emissiveIntensity: d * 1.1
            }
          )
        ]
      }
    )
  ] });
}
const _a = f.memo(function({
  placement: t,
  status: r,
  lightState: a = null,
  elevatorState: o = null,
  manifestFloors: s = [],
  selected: c,
  inSelectedZone: u = !1,
  onSelect: d,
  elevationOffset: l = 0,
  use3dPosition: v = !1,
  visual: m = null,
  viewMode: g = "building",
  activeFloorId: _ = null,
  mapWidth: R = Ft,
  mapHeight: w = Lt,
  animationTarget: A = null,
  animationReadings: T = null,
  lightBudgeted: O = !0,
  onAnimationActivity: j,
  onAnimationCommandsConsumed: $
}) {
  const I = jn("DigitalTwin"), [b, N] = f.useState(!1), [x, C] = f.useState(0), q = f.useCallback(
    () => C((Ee) => Ee + 1),
    []
  ), W = t.id, ee = f.useCallback(
    (Ee) => j?.(W, Ee),
    [W, j]
  ), B = f.useCallback(
    (Ee) => $?.(W, Ee),
    [W, $]
  ), k = f.useRef(null), Z = t.type === "LIGHTING", V = t.type === "ELEVATOR", J = f.useMemo(() => _ ? s.find((Ee) => Ee.id === _)?.floorNumber ?? null : null, [_, s]), ne = V && o != null ? Ai(g, J, o) : null, K = ne === "floor-lobby", H = V && o != null && s.length > 0 && ne !== "floor-lobby", de = f.useMemo(() => !K || !o ? null : s.find(
    ($e) => $e.floorNumber === o.currentFloor
  )?.label ?? String(o.currentFloor), [o, K, s]), ae = Z && a ? a.colorHex : t.color ?? hs[r], le = v ? t.position3d : null, Te = t.metadata?.nativeScale === !0;
  let Le = 0, oe = Cr, Oe = 0;
  if (le)
    Le = le.x, oe = le.y + (Te ? 0 : Cr), Oe = le.z;
  else {
    const Ee = t.position2d ?? { x: 0.5, y: 0.5 }, $e = Br(
      Ee,
      R,
      w,
      Cr
    );
    Le = $e.x, oe = $e.y, Oe = $e.z;
  }
  const _e = K || H ? oe : oe + l, it = [Le, _e, Oe], ge = v && t.rotation3d ? [t.rotation3d.x, t.rotation3d.y, t.rotation3d.z] : [0, 0, 0], te = c || u, Re = Hr(t.scale3d), Ce = te || b ? 1.4 : 1, Ze = [
    m?.visualKind ?? "",
    m?.url ?? "",
    Ce,
    Re.x,
    Re.y,
    Re.z,
    v ? 1 : 0,
    x
  ].join("|"), qe = f.useMemo(
    () => $i(v),
    [v]
  ), st = /* @__PURE__ */ h.jsx(
    ps,
    {
      color: ae,
      selected: c,
      inSelectedZone: u,
      showCone: v,
      lightState: a,
      muted: K
    }
  ), Ne = /* @__PURE__ */ h.jsx(
    ds,
    {
      type: t.type,
      subKind: t.subKind,
      onReady: q,
      fallback: st
    }
  ), De = /* @__PURE__ */ h.jsxs("group", { rotation: ge, children: [
    /* @__PURE__ */ h.jsxs(
      "group",
      {
        scale: [
          Re.x * Ce,
          Re.y * Ce,
          Re.z * Ce
        ],
        children: [
          /* @__PURE__ */ h.jsx("group", { ref: k, children: m?.visualKind === "sprite2d" ? /* @__PURE__ */ h.jsx(
            qi,
            {
              url: m.url,
              color: ae,
              selected: te,
              hovered: b,
              width: m.width,
              height: m.height,
              fallback: Ne
            }
          ) : v && m?.visualKind === "model3d" ? /* @__PURE__ */ h.jsx(
            Ki,
            {
              url: m.url,
              color: ae,
              selected: te,
              hovered: b,
              lightState: Z ? a : null,
              nativeScale: t.metadata?.nativeScale === !0,
              animationTarget: A,
              animationReadings: T,
              onPoseSettled: q,
              onAnimationActivity: ee,
              onAnimationCommandsConsumed: B,
              fallback: Ne
            }
          ) : Ne }),
          /* @__PURE__ */ h.jsx(
            Ji,
            {
              targetRef: k,
              revision: Ze,
              fallbackBounds: qe,
              onSelect: () => d(t.id),
              onPointerOver: () => N(!0),
              onPointerOut: () => N(!1)
            }
          )
        ]
      }
    ),
    v && Z && a && /* @__PURE__ */ h.jsx(
      Pi,
      {
        lightState: a,
        selected: c,
        mountLights: O
      }
    ),
    (b || c) && /* @__PURE__ */ h.jsx(ir, { distanceFactor: 20, position: [0, 0.6, 0], center: !0, children: /* @__PURE__ */ h.jsxs("div", { className: "pointer-events-none flex items-center gap-1 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-xs font-bold text-white", children: [
      /* @__PURE__ */ h.jsx("span", { children: K && de ? `${t.name} · ${I("elevatorCarAtFloor", { floor: de })}` : t.name }),
      Na(t) && /* @__PURE__ */ h.jsx(
        "span",
        {
          title: I("importedDeviceTooltip"),
          className: "rounded bg-[var(--color-emad-green,#69E1B7)]/90 px-1 text-[9px] font-bold uppercase tracking-wide text-[var(--color-warm-black,#181715)]",
          children: I("importedDeviceBadge")
        }
      )
    ] }) })
  ] });
  if (H && o) {
    const Ee = Pa(s);
    return /* @__PURE__ */ h.jsx(
      Li,
      {
        elevatorState: o,
        manifestFloors: s,
        stack: Ee,
        localYOffset: oe,
        authoredFloorId: t.floorId,
        baseX: Le,
        baseZ: Oe,
        floorLocalY: ne === "floor-car",
        onMotionActivity: ee,
        children: De
      }
    );
  }
  return /* @__PURE__ */ h.jsx("group", { position: it, children: De });
}), ms = new zn(0.3, 1), gs = new or({
  vertexColors: !0,
  roughness: 0.68,
  metalness: 0.05
});
function vs({
  instances: e,
  onSelect: t
}) {
  const r = f.useRef(null), a = be((o) => o.invalidate);
  return f.useLayoutEffect(() => {
    const o = r.current;
    if (!o) return;
    const s = new Ht(), c = new ce(), u = new rr(), d = new ce(), l = new go(), v = new Kr();
    e.forEach((m, g) => {
      c.set(...m.position), l.set(
        m.rotation.x,
        m.rotation.y,
        m.rotation.z
      ), u.setFromEuler(l), d.set(m.scale.x, m.scale.y, m.scale.z), s.compose(c, u, d), o.setMatrixAt(g, s), o.setColorAt(g, v.set(m.color));
    }), o.count = e.length, o.instanceMatrix.needsUpdate = !0, o.instanceColor && (o.instanceColor.needsUpdate = !0), o.computeBoundingSphere(), a();
  }, [e, a]), /* @__PURE__ */ h.jsx(
    "instancedMesh",
    {
      ref: r,
      args: [ms, gs, Math.max(1, e.length)],
      count: e.length,
      castShadow: !1,
      receiveShadow: !1,
      dispose: null,
      onClick: (o) => {
        if (o.instanceId == null) return;
        const s = e[o.instanceId];
        s && (o.stopPropagation(), t(s.id));
      }
    }
  );
}
function ba({
  instances: e,
  onSelect: t
}) {
  const r = f.useMemo(() => {
    const a = /* @__PURE__ */ new Map();
    for (const o of e) {
      const s = a.get(o.cellKey);
      s ? s.push(o) : a.set(o.cellKey, [o]);
    }
    return [...a.entries()];
  }, [e]);
  return /* @__PURE__ */ h.jsx(h.Fragment, { children: r.map(([a, o]) => /* @__PURE__ */ h.jsx(
    vs,
    {
      instances: o,
      onSelect: t
    },
    a
  )) });
}
const xs = {
  online: "#69E1B7",
  maintenance: "#FF9F1C",
  offline: "#9A938C",
  error: "#F96C5A"
};
function Ms({
  mapUrl: e,
  mapWidth: t,
  mapHeight: r,
  onMapStatus: a,
  mapLayers: o = [],
  onLayerStatus: s,
  zones: c,
  spaces: u = [],
  placements: d,
  statusByPlacement: l,
  deviceVisualsByPlacement: v,
  selectedId: m,
  onSelect: g
}) {
  const _ = f.useMemo(() => Jn(), []), R = d.length > _.proxyThreshold, w = f.useMemo(() => R ? new Set(m ? [m] : []) : new Set(d.map((T) => T.id)), [d, R, m]), A = f.useMemo(
    () => R ? d.flatMap((T) => {
      if (w.has(T.id)) return [];
      const O = Br(
        T.position2d ?? { x: 0.5, y: 0.5 },
        t,
        r,
        0.2
      );
      return [
        {
          id: T.id,
          cellKey: T.spatialCellKey ?? `${T.floorId}:n${Math.floor(
            (T.position2d?.x ?? 0.5) * 10
          )}:${Math.floor(
            (T.position2d?.y ?? 0.5) * 10
          )}`,
          position: [O.x, O.y, O.z],
          rotation: { x: 0, y: 0, z: 0 },
          scale: Hr(T.scale3d),
          color: T.color ?? xs[l.get(T.id) ?? "offline"]
        }
      ];
    }) : [],
    [
      w,
      r,
      t,
      d,
      R,
      l
    ]
  );
  return /* @__PURE__ */ h.jsxs("group", { children: [
    /* @__PURE__ */ h.jsx(
      f.Suspense,
      {
        fallback: /* @__PURE__ */ h.jsx(jr, { width: t, height: r }),
        children: e ? /* @__PURE__ */ h.jsx(
          yn,
          {
            url: e,
            width: t,
            height: r,
            onStatus: a
          }
        ) : /* @__PURE__ */ h.jsx(jr, { width: t, height: r })
      }
    ),
    o.map((T, O) => /* @__PURE__ */ h.jsx(f.Suspense, { fallback: null, children: /* @__PURE__ */ h.jsx(
      yn,
      {
        url: T.url,
        width: t,
        height: r,
        elevation: 0.015 + O * 6e-3,
        opacity: T.opacity,
        fallback: "none",
        onStatus: (j) => s?.(T.layerId, j)
      }
    ) }, T.layerId)),
    c.map((T) => /* @__PURE__ */ h.jsx(
      Ci,
      {
        zone: T,
        width: t,
        height: r
      },
      T.id
    )),
    u.map((T) => /* @__PURE__ */ h.jsx(
      Ti,
      {
        space: T,
        width: t,
        height: r
      },
      T.id
    )),
    A.length > 0 && /* @__PURE__ */ h.jsx(
      ba,
      {
        instances: A,
        onSelect: g
      }
    ),
    d.filter((T) => w.has(T.id)).map((T) => /* @__PURE__ */ h.jsx(
      _a,
      {
        placement: T,
        status: l.get(T.id) ?? "offline",
        visual: v.get(T.id) ?? null,
        selected: m === T.id,
        onSelect: g,
        mapWidth: t,
        mapHeight: r
      },
      T.id
    ))
  ] });
}
function ys(e, t) {
  return t === "linear" ? e : e < 0.5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2;
}
function Tr(e, t, r, a, o) {
  return 0.5 * (2 * t + (-e + r) * o + (2 * e - 5 * t + 4 * r - a) * o * o + (-e + 3 * t - 3 * r + a) * o * o * o);
}
function bn(e, t, r, a, o) {
  return {
    x: Tr(e.x, t.x, r.x, a.x, o),
    y: Tr(e.y, t.y, r.y, a.y, o),
    z: Tr(e.z, t.z, r.z, a.z, o)
  };
}
function Ir(e, t, r) {
  return r ? (e % t + t) % t : Math.min(t - 1, Math.max(0, e));
}
function ws(e, t) {
  if (e.length < 2) return 0;
  let r = 0;
  for (let a = 0; a < e.length; a += 1)
    r += e[a].dwellMs, (!(a === e.length - 1) || t) && (r += e[a].travelMs);
  return r;
}
function Es(e, t, r) {
  const a = e.length;
  if (a < 2) return null;
  const o = ws(e, t);
  let s = r, c = !1;
  t ? s = (r % o + o) % o : s >= o && (s = o, c = !0);
  let u = 0;
  for (let d = 0; d < a; d += 1) {
    const l = e[d];
    if (s <= u + l.dwellMs)
      return { pose: Rn(l.pose), done: c };
    if (u += l.dwellMs, d === a - 1 && !t) break;
    const m = l.travelMs;
    if (s <= u + m || m === 0) {
      const g = m === 0 ? 1 : (s - u) / m, _ = ys(Math.min(1, Math.max(0, g)), l.easing), R = d, w = Ir(d + 1, a, t), A = e[Ir(R - 1, a, t)].pose, T = e[R].pose, O = e[w].pose, j = e[Ir(w + 1, a, t)].pose;
      return {
        pose: {
          position: bn(
            A.position,
            T.position,
            O.position,
            j.position,
            _
          ),
          target: bn(
            A.target,
            T.target,
            O.target,
            j.target,
            _
          )
        },
        done: c
      };
    }
    u += m;
  }
  return { pose: Rn(e[a - 1].pose), done: c };
}
function Rn(e) {
  return {
    position: { ...e.position },
    target: { ...e.target }
  };
}
function Ss({
  tourPlayback: e,
  onPlayingChange: t,
  onEnd: r
}) {
  const a = be((g) => g.camera), o = be((g) => g.invalidate), s = f.useRef(0), c = f.useRef(null), u = f.useRef(new ce()), [, d] = f.useState(0), l = () => {
    c.current && (c.current = null, t(!1), r(), d((g) => g + 1));
  }, v = f.useRef(l);
  f.useEffect(() => {
    v.current = l;
  }), f.useEffect(() => {
    if (!e) {
      v.current();
      return;
    }
    e.nonce !== s.current && (s.current = e.nonce, !(e.tour.keyframes.length < 2) && (c.current = { tour: e.tour, elapsedMs: 0 }, t(!0), o()));
  }, [o, t, e]);
  const m = f.useRef(
    null
  );
  return f.useEffect(() => {
    m.current != null && (clearTimeout(m.current), m.current = null);
    const g = (_) => {
      c.current && (_.code !== "Escape" && _.code !== "Space" || (_.preventDefault(), _.stopPropagation(), v.current()));
    };
    return window.addEventListener("keydown", g, { capture: !0 }), () => {
      window.removeEventListener("keydown", g, { capture: !0 }), m.current = setTimeout(() => v.current(), 0);
    };
  }, []), _t((g, _) => {
    const R = c.current;
    if (!R) return;
    R.elapsedMs += Math.min(_, 0.05) * 1e3;
    const w = Es(
      R.tour.keyframes,
      R.tour.loop,
      R.elapsedMs
    );
    if (!w) {
      v.current();
      return;
    }
    if (a.position.set(
      w.pose.position.x,
      w.pose.position.y,
      w.pose.position.z
    ), u.current.set(
      w.pose.target.x,
      w.pose.target.y,
      w.pose.target.z
    ), a.lookAt(u.current), w.done) {
      v.current();
      return;
    }
    o();
  }), null;
}
const _s = 3;
function tr(e) {
  return typeof e == "number" && Number.isFinite(e);
}
function bs(e) {
  if (!e || typeof e != "object") return null;
  const t = e, r = t.polygonLocal;
  if (!Array.isArray(r) || r.length < 3) return null;
  const a = [];
  for (const o of r) {
    if (!o || typeof o != "object") return null;
    const { x: s, z: c } = o;
    if (!tr(s) || !tr(c)) return null;
    a.push({ x: s, z: c });
  }
  return {
    polygonLocal: a,
    baseY: tr(t.baseY) ? t.baseY : 0,
    heightMeters: tr(t.heightMeters) ? t.heightMeters : _s
  };
}
function Rs(e) {
  if (e.length === 0) return { x: 0, z: 0 };
  let t = 0, r = 0;
  for (const a of e)
    t += a.x, r += a.z;
  return { x: t / e.length, z: r / e.length };
}
const Cs = "#00C2CB";
function Cn() {
  return null;
}
function Ts({
  zone: e,
  elevationOffset: t = 0,
  selected: r,
  onSelect: a
}) {
  const [o, s] = f.useState(!1), c = f.useMemo(() => bs(e.bounds3d), [e.bounds3d]), u = e.color ?? Cs, d = f.useMemo(() => {
    if (!c) return null;
    const m = new dr();
    c.polygonLocal.forEach((R, w) => {
      w === 0 ? m.moveTo(R.x, -R.z) : m.lineTo(R.x, -R.z);
    }), m.closePath();
    const g = new ea(m, {
      depth: Math.max(c.heightMeters, 0.1),
      bevelEnabled: !1
    });
    g.rotateX(-Math.PI / 2);
    const _ = new fr(m);
    return _.rotateX(-Math.PI / 2), {
      volume: g,
      edges: new ta(g),
      base: _
    };
  }, [c]);
  f.useEffect(
    () => () => {
      d?.volume.dispose(), d?.edges.dispose(), d?.base.dispose();
    },
    [d]
  );
  const l = f.useMemo(
    () => c ? Rs(c.polygonLocal) : null,
    [c]
  );
  if (!c || !d || !l) return null;
  const v = r || o;
  return /* @__PURE__ */ h.jsxs("group", { position: [0, t + c.baseY, 0], children: [
    /* @__PURE__ */ h.jsx("mesh", { geometry: d.volume, raycast: Cn, children: /* @__PURE__ */ h.jsx(
      "meshStandardMaterial",
      {
        color: u,
        transparent: !0,
        opacity: v ? 0.26 : 0.12,
        depthWrite: !1,
        side: ot
      }
    ) }),
    /* @__PURE__ */ h.jsx("lineSegments", { geometry: d.edges, raycast: Cn, children: /* @__PURE__ */ h.jsx(
      "lineBasicMaterial",
      {
        color: u,
        transparent: !0,
        opacity: v ? 0.9 : 0.5
      }
    ) }),
    /* @__PURE__ */ h.jsx(
      "mesh",
      {
        geometry: d.base,
        position: [0, 0.03, 0],
        onClick: (m) => {
          m.delta > 4 || (m.stopPropagation(), a(e.id));
        },
        onPointerOver: (m) => {
          m.stopPropagation(), s(!0);
        },
        onPointerOut: () => s(!1),
        children: /* @__PURE__ */ h.jsx(
          "meshBasicMaterial",
          {
            color: u,
            transparent: !0,
            opacity: v ? 0.22 : 0.08,
            depthWrite: !1,
            side: ot
          }
        )
      }
    ),
    v && /* @__PURE__ */ h.jsx(
      ir,
      {
        distanceFactor: 26,
        position: [l.x, c.heightMeters + 0.4, l.z],
        center: !0,
        children: /* @__PURE__ */ h.jsx(
          "div",
          {
            className: "pointer-events-none whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold text-white",
            style: { backgroundColor: `${u}cc` },
            children: e.name
          }
        )
      }
    )
  ] });
}
const Is = 3, As = 0.2, Os = 60;
function Wt(e) {
  return typeof e == "number" && Number.isFinite(e);
}
function Fs(e) {
  if (!Array.isArray(e) || e.length < Is)
    return null;
  const t = [];
  for (const r of e) {
    if (!r || typeof r != "object") return null;
    const { x: a, z: o } = r;
    if (!Wt(a) || !Wt(o)) return null;
    t.push({ x: a, z: o });
  }
  return t;
}
function Ls(e) {
  if (!e || typeof e != "object") return null;
  const { x: t, z: r } = e;
  return !Wt(t) || !Wt(r) ? null : { x: t, z: r };
}
function ks(e) {
  if (e.length === 0) return { x: 0, z: 0 };
  let t = 0, r = 0;
  for (const a of e)
    t += a.x, r += a.z;
  return { x: t / e.length, z: r / e.length };
}
function Tn(e) {
  return Wt(e) && e > 0 ? e : null;
}
function Ns(e) {
  const t = Tn(e.authoredHeightMeters) ?? Tn(e.wallHeightMeters) ?? e.defaultHeightMeters;
  return Math.min(
    Math.max(t, As),
    Os
  );
}
const In = 6, Ps = (
  /* glsl */
  `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`
), js = (
  /* glsl */
  `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uPower;
  uniform float uBase;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(
      1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0),
      uPower
    );
    float alpha = (uBase + (1.0 - uBase) * fresnel) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`
);
function Ds(e = {}) {
  const {
    color: t = "#38bdf8",
    opacity: r = 0.5,
    power: a = 2.2,
    base: o = 0.35
  } = e;
  return new lr({
    uniforms: {
      uColor: { value: new Kr(t) },
      uOpacity: { value: r },
      uPower: { value: a },
      uBase: { value: o }
    },
    vertexShader: Ps,
    fragmentShader: js,
    transparent: !0,
    depthTest: !0,
    depthWrite: !1,
    // Draw only where occluded by opaque geometry in front of this fragment.
    depthFunc: ra,
    blending: qn,
    side: ot
  });
}
function Bt() {
  return null;
}
const zs = 0.12;
function Us({
  space: e,
  elevationOffset: t = 0,
  wallHeightMeters: r = null,
  selected: a,
  onSelect: o,
  colorOverride: s,
  labelAlways: c = !1,
  emphasis: u = !1,
  baseOpacity: d = 0.4,
  xray: l = !1
}) {
  const [v, m] = f.useState(!1), g = f.useMemo(
    () => Pn(e.kind, e.subKind),
    [e.kind, e.subKind]
  ), _ = s === void 0 ? e.color ?? g.color : s ?? ja, R = f.useMemo(
    () => Fs(e.polygonLocal),
    [e.polygonLocal]
  ), w = f.useMemo(
    () => Ls(e.pointLocal),
    [e.pointLocal]
  ), A = f.useMemo(() => {
    if (g.volumeStyle === "plate")
      return Math.max(g.skirtingMeters, 0.05);
    const x = Ns({
      authoredHeightMeters: e.heightMeters,
      wallHeightMeters: g.volumeStyle === "room" ? r : null,
      defaultHeightMeters: g.heightMeters
    });
    return Math.max(x, 0.1);
  }, [e.heightMeters, g, r]), T = f.useMemo(() => {
    if (!R) return null;
    const x = new dr();
    R.forEach((W, ee) => {
      ee === 0 ? x.moveTo(W.x, -W.z) : x.lineTo(W.x, -W.z);
    }), x.closePath();
    const C = new ea(x, {
      depth: A,
      bevelEnabled: !1
    });
    C.rotateX(-Math.PI / 2);
    const q = new fr(x);
    return q.rotateX(-Math.PI / 2), {
      volume: C,
      edges: new ta(C),
      base: q
    };
  }, [R, A]);
  f.useEffect(
    () => () => {
      T?.volume.dispose(), T?.edges.dispose(), T?.base.dispose();
    },
    [T]
  );
  const O = f.useMemo(
    () => R ? ks(R) : null,
    [R]
  ), j = a || v, $ = j || c || u, I = u ? g.volumeStyle !== "plate" ? Math.min(d, 0.3) : d : zs, b = a ? Math.min(0.9, I + 0.18) : v ? Math.min(0.85, I + 0.1) : I, N = f.useMemo(
    () => Ds({ color: _ }),
    [_]
  );
  return f.useEffect(() => () => N.dispose(), [N]), e.geometryType === "POINT" ? w ? /* @__PURE__ */ h.jsxs("group", { position: [w.x, t + (e.baseY ?? 0), w.z], children: [
    /* @__PURE__ */ h.jsxs(
      "mesh",
      {
        position: [0, 0.9, 0],
        onClick: (x) => {
          x.stopPropagation(), o(e.id);
        },
        onPointerOver: (x) => {
          x.stopPropagation(), m(!0);
        },
        onPointerOut: () => m(!1),
        children: [
          /* @__PURE__ */ h.jsx("sphereGeometry", { args: [a ? 0.34 : 0.26, 16, 16] }),
          /* @__PURE__ */ h.jsx(
            "meshStandardMaterial",
            {
              color: _,
              emissive: _,
              emissiveIntensity: j ? 0.7 : 0.3
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ h.jsxs("mesh", { position: [0, 0.35, 0], raycast: Bt, children: [
      /* @__PURE__ */ h.jsx("cylinderGeometry", { args: [0.03, 0.03, 0.7, 8] }),
      /* @__PURE__ */ h.jsx("meshStandardMaterial", { color: _ })
    ] }),
    $ && /* @__PURE__ */ h.jsx(ir, { distanceFactor: 22, position: [0, 1.5, 0], center: !0, children: /* @__PURE__ */ h.jsx(
      "div",
      {
        className: "pointer-events-none whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold text-white",
        style: { backgroundColor: `${_}cc` },
        children: e.name
      }
    ) })
  ] }) : null : !R || !T || !O ? null : /* @__PURE__ */ h.jsxs("group", { position: [0, t + (e.baseY ?? 0), 0], children: [
    /* @__PURE__ */ h.jsx("mesh", { geometry: T.volume, raycast: Bt, children: /* @__PURE__ */ h.jsx(
      "meshStandardMaterial",
      {
        color: _,
        transparent: !0,
        opacity: b,
        depthWrite: !1,
        side: ot
      }
    ) }),
    /* @__PURE__ */ h.jsx("lineSegments", { geometry: T.edges, raycast: Bt, children: /* @__PURE__ */ h.jsx(
      "lineBasicMaterial",
      {
        color: _,
        transparent: !0,
        opacity: j ? 0.9 : u ? 0.75 : 0.5,
        linewidth: a ? 2 : 1
      }
    ) }),
    l && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        "mesh",
        {
          geometry: T.volume,
          raycast: Bt,
          renderOrder: In,
          children: /* @__PURE__ */ h.jsx("primitive", { object: N, attach: "material" })
        }
      ),
      /* @__PURE__ */ h.jsx(
        "lineSegments",
        {
          geometry: T.edges,
          raycast: Bt,
          renderOrder: In + 1,
          children: /* @__PURE__ */ h.jsx(
            "lineBasicMaterial",
            {
              color: _,
              transparent: !0,
              opacity: j ? 0.95 : 0.7,
              depthWrite: !1,
              depthTest: !0,
              depthFunc: ra
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ h.jsx(
      "mesh",
      {
        geometry: T.base,
        position: [0, 0.035, 0],
        onClick: (x) => {
          x.delta > 4 || (x.stopPropagation(), o(e.id));
        },
        onPointerOver: (x) => {
          x.stopPropagation(), m(!0);
        },
        onPointerOut: () => m(!1),
        children: /* @__PURE__ */ h.jsx(
          "meshBasicMaterial",
          {
            color: _,
            transparent: !0,
            opacity: j ? 0.22 : u ? 0.16 : 0.08,
            depthWrite: !1,
            side: ot
          }
        )
      }
    ),
    $ && /* @__PURE__ */ h.jsx(
      ir,
      {
        distanceFactor: 26,
        position: [O.x, A + 0.4, O.z],
        center: !0,
        children: /* @__PURE__ */ h.jsx(
          "div",
          {
            className: "pointer-events-none whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold text-white",
            style: { backgroundColor: `${_}cc` },
            children: e.name
          }
        )
      }
    )
  ] });
}
function Bs(e, t) {
  if (!dn(e) || !dn(t))
    return null;
  const r = Da(
    t.anchor.lat,
    t.anchor.lng,
    e,
    t.anchor.elevationMeters ?? void 0
  ), a = ((t.headingDegrees ?? 0) - (e.headingDegrees ?? 0)) * Math.PI / 180;
  return { position: r, rotationY: a };
}
const An = {
  AVAILABLE: "#22c55e",
  RESERVED: "#f59e0b",
  OCCUPIED: "#ef4444",
  MAINTENANCE: "#8b5cf6",
  INACTIVE: "#64748b"
};
function Hs(e) {
  return e ? An[e] : An.INACTIVE;
}
const Zt = 128, Gs = 0.46, Zs = 0.75, $s = 0.42, Ws = 0.08, Vs = -1, Dr = 1.18, Ys = 0.11, Ra = 0.2, Ks = 640, Xs = "#f8fafc", qs = "rgba(2, 6, 23, 0.92)", Qs = "Inter, Arial, sans-serif";
function Js(e, t) {
  return t ? [e, t] : [e];
}
function zr(e) {
  return e === 0 ? 1 : Gs;
}
function On(e) {
  return `900 ${e}px ${Qs}`;
}
function ec(e, t) {
  return e.length * t * 0.62;
}
function tc(e) {
  const t = Zt * Ra, r = Math.max(...e, 1), a = e.reduce(
    (u, d, l) => u + Zt * zr(l) * Dr,
    0
  ), o = r + t * 2, s = a + t * 2, c = Math.min(1, Ks / Math.max(o, s));
  return {
    width: Math.max(8, Math.round(o * c)),
    height: Math.max(8, Math.round(s * c)),
    renderScale: c
  };
}
function rc(e) {
  const t = Math.max(e.widthMeters, 0.2), r = Math.max(e.lengthMeters, 0.2), a = e.canvasAspect > 0 ? e.canvasAspect : 1;
  let o = t * Zs, s = o / a;
  const c = r * $s;
  if (s > c) {
    const l = c / s;
    o *= l, s *= l;
  }
  const u = r * Ws, d = Math.max(r / 2 - u - s / 2, 0);
  return {
    widthMeters: o,
    lengthMeters: s,
    offsetAlongLengthMeters: Vs * d
  };
}
function nc(e, t) {
  const r = Js(
    t.spotNumber,
    t.dimensionLabel
  ), a = e.getContext("2d"), o = r.map((l, v) => {
    const m = Zt * zr(v);
    return a ? (a.font = On(m), a.measureText(l).width) : ec(l, m);
  }), s = tc(o), c = rc({
    widthMeters: t.widthMeters,
    lengthMeters: t.lengthMeters,
    canvasAspect: s.width / s.height
  });
  if (e.width = s.width, e.height = s.height, !a) return c;
  a.clearRect(0, 0, s.width, s.height), a.textAlign = "center", a.textBaseline = "alphabetic", a.lineJoin = "round", a.miterLimit = 2;
  let d = Zt * Ra * s.renderScale;
  return r.forEach((l, v) => {
    const m = Zt * zr(v) * s.renderScale;
    d += m * Dr, a.font = On(m), a.lineWidth = m * Ys, a.strokeStyle = qs, a.fillStyle = Xs;
    const g = d - m * (Dr - 1) * 0.6;
    a.strokeText(l, s.width / 2, g), a.fillText(l, s.width / 2, g);
  }), c;
}
function ac(e) {
  const t = document.createElement("canvas"), r = nc(t, e), a = new Qn(t);
  return a.colorSpace = ur, a.needsUpdate = !0, a.magFilter = Ge, a.minFilter = vo, a.generateMipmaps = !0, a.anisotropy = 8, { texture: a, placement: r };
}
function oc() {
}
function ic({
  spotNumber: e,
  dimensionLabel: t,
  widthMeters: r,
  lengthMeters: a,
  heightMeters: o = 0.06,
  opacity: s = 1
}) {
  const c = f.useMemo(
    () => ac({
      spotNumber: e,
      dimensionLabel: t,
      widthMeters: r,
      lengthMeters: a
    }),
    [t, a, e, r]
  );
  return f.useEffect(() => () => c.texture.dispose(), [c]), /* @__PURE__ */ h.jsxs(
    "mesh",
    {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, o, c.placement.offsetAlongLengthMeters],
      scale: [c.placement.widthMeters, c.placement.lengthMeters, 1],
      raycast: oc,
      renderOrder: 2,
      children: [
        /* @__PURE__ */ h.jsx("planeGeometry", { args: [1, 1] }),
        /* @__PURE__ */ h.jsx(
          "meshBasicMaterial",
          {
            map: c.texture,
            transparent: !0,
            opacity: s,
            toneMapped: !1,
            depthTest: !0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2
          }
        )
      ]
    }
  );
}
function Ar(e, t) {
  return e ?? { x: t, y: t, z: t };
}
function sc({
  lot: e,
  asset: t,
  elevation: r,
  stateBySpot: a,
  selectedSpotId: o,
  onSelectSpot: s,
  geoPlacement: c,
  opacity: u
}) {
  const d = e.transform ?? {}, l = Ar(d.position, 0), v = Ar(d.rotation, 0), m = Ar(d.scale, 1), g = /* @__PURE__ */ h.jsxs(
    "group",
    {
      position: [l.x, l.y + r, l.z],
      rotation: [v.x, v.y, v.z],
      scale: [m.x, m.y, m.z],
      children: [
        t?.url ? /* @__PURE__ */ h.jsx(Pr, { url: t.url, opacity: u }) : null,
        e.spots.map((_) => {
          const R = _.id === o, w = Hs(a.get(_.parkingSpotId));
          return /* @__PURE__ */ h.jsxs(
            "group",
            {
              position: [
                _.geometry.centerLocal.x,
                _.geometry.centerLocal.y + 0.08,
                _.geometry.centerLocal.z
              ],
              rotation: [
                0,
                xo.degToRad(_.geometry.rotationYDegrees),
                0
              ],
              onClick: (A) => {
                A.stopPropagation(), s(_.id);
              },
              children: [
                /* @__PURE__ */ h.jsxs(
                  "mesh",
                  {
                    scale: [
                      _.geometry.widthMeters,
                      1,
                      _.geometry.lengthMeters
                    ],
                    children: [
                      /* @__PURE__ */ h.jsx("boxGeometry", { args: [1, 0.1, 1] }),
                      /* @__PURE__ */ h.jsx(
                        "meshStandardMaterial",
                        {
                          color: w,
                          transparent: !0,
                          opacity: (R ? 0.95 : 0.72) * u,
                          emissive: R ? w : "#000000",
                          emissiveIntensity: R ? 0.35 : 0
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ h.jsx(
                  ic,
                  {
                    spotNumber: _.spotNumber,
                    widthMeters: _.geometry.widthMeters,
                    lengthMeters: _.geometry.lengthMeters,
                    opacity: u
                  }
                )
              ]
            },
            _.id
          );
        })
      ]
    }
  );
  return c ? /* @__PURE__ */ h.jsx(
    "group",
    {
      position: [
        c.position.x,
        c.position.y,
        c.position.z
      ],
      rotation: [0, c.rotationY, 0],
      children: g
    }
  ) : g;
}
function cc({
  lots: e,
  assets: t,
  stateBySpot: r,
  selectedSpotId: a,
  floorElevations: o,
  stacked: s,
  onSelectSpot: c,
  buildingCoordinateMeta: u,
  opacityByLotId: d = /* @__PURE__ */ new Map()
}) {
  return e.map((l) => {
    if (l.placementMode === "FLOOR" && !l.floorId || l.placementMode !== "FLOOR" && l.placementMode !== "OUTDOOR")
      return null;
    const v = t.find((_) => _.id === l.modelAssetId), m = l.placementMode === "FLOOR" && l.floorId && s ? o.get(l.floorId) ?? 0 : 0, g = l.placementMode === "OUTDOOR" ? Bs(
      u,
      l.coordinateMeta
    ) : null;
    return /* @__PURE__ */ h.jsx(
      sc,
      {
        lot: l,
        asset: v,
        elevation: m,
        stateBySpot: r,
        selectedSpotId: a,
        onSelectSpot: c,
        geoPlacement: g,
        opacity: d.get(l.id) ?? 1
      },
      l.id
    );
  });
}
function lc() {
  const e = be((t) => t.gl);
  return f.useEffect(() => {
    e.shadowMap.type = Mo, e.toneMapping = yo, e.toneMappingExposure = 1.15;
  }, [e]), null;
}
function uc({
  activeOnLightCount: e
}) {
  return f.useEffect(() => {
  }, [e]), null;
}
function dc({
  activeOnLightCount: e,
  hasLightingDevices: t
}) {
  const r = t, a = r && e > 0, o = r ? a ? 0.08 : 0.18 : 0.7, s = r ? a ? 0.2 : 0.35 : 1.1, c = r ? a ? 0 : 0.15 : 1;
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx("ambientLight", { intensity: o }),
    /* @__PURE__ */ h.jsx(
      "directionalLight",
      {
        position: [10, 20, 10],
        intensity: s,
        castShadow: !0
      }
    ),
    /* @__PURE__ */ h.jsx(f.Suspense, { fallback: null, children: /* @__PURE__ */ h.jsx(
      Mi,
      {
        preset: r ? "night" : "city",
        environmentIntensity: c
      }
    ) })
  ] });
}
const fc = 0.12;
function hc() {
  return null;
}
const Fn = f.memo(function({
  points: t,
  metric: r,
  range: a,
  opacity: o,
  footprint: s,
  elevation: c,
  resolution: u,
  decayExponent: d,
  isolineInterval: l
}) {
  const v = be(($) => $.invalidate), m = s.width, g = s.depth, _ = f.useMemo(
    () => ({ width: m, depth: g }),
    [m, g]
  ), R = f.useMemo(
    () => za(t, _),
    [t, _]
  ), w = f.useMemo(
    () => Ua(R, _, {
      resolution: u,
      decayExponent: d
    }),
    [R, _, u, d]
  ), A = f.useMemo(() => w ? Ba(w, {
    gradient: r.gradient,
    range: a,
    isolineInterval: l
  }) : null, [w, r, a, l]), T = w?.cols ?? 0, O = w?.rows ?? 0, j = f.useMemo(() => {
    if (T === 0 || O === 0) return null;
    const $ = new Uint8Array(T * O * 4), I = new $n(
      $,
      T,
      O,
      Ot
    );
    return I.magFilter = Ge, I.minFilter = Ge, I.wrapS = at, I.wrapT = at, I.flipY = !1, I.colorSpace = ur, I;
  }, [T, O]);
  return f.useEffect(() => () => j?.dispose(), [j]), f.useEffect(() => {
    !j || !A || (j.image.data.set(A), j.needsUpdate = !0, v());
  }, [j, A, v]), !j || !w || m <= 0 || g <= 0 ? null : /* @__PURE__ */ h.jsxs(
    "mesh",
    {
      position: [0, c + fc, 0],
      rotation: [-Math.PI / 2, 0, 0],
      raycast: hc,
      children: [
        /* @__PURE__ */ h.jsx("planeGeometry", { args: [m, g] }),
        /* @__PURE__ */ h.jsx(
          "meshBasicMaterial",
          {
            map: j,
            transparent: !0,
            opacity: o,
            toneMapped: !1,
            depthWrite: !1,
            side: ot
          }
        )
      ]
    }
  );
}), pc = {
  online: "#69E1B7",
  maintenance: "#FF9F1C",
  offline: "#9A938C",
  error: "#F96C5A"
};
function mc() {
  const e = be((r) => r.controls), t = be((r) => r.performance.regress);
  return f.useEffect(() => {
    if (!e) return;
    let r = !1;
    const a = () => {
      r = !0;
    }, o = () => {
      r = !1;
    }, s = () => {
      r && t();
    };
    return e.addEventListener("start", a), e.addEventListener("end", o), e.addEventListener("change", s), () => {
      e.removeEventListener("start", a), e.removeEventListener("end", o), e.removeEventListener("change", s);
    };
  }, [e, t]), null;
}
function Ln({
  intent: e,
  fitNonce: t,
  suspended: r = !1
}) {
  const a = ri(), o = f.useRef(null);
  return f.useEffect(() => {
    const s = `${e.requestId}:${t}`;
    if (o.current === s || (o.current = s, r)) return;
    const c = requestAnimationFrame(() => {
      const u = a.refresh(), { center: d, distance: l } = u.getSize();
      if (e.kind === "pose" && e.pose) {
        u.moveTo([
          e.pose.position.x,
          e.pose.position.y,
          e.pose.position.z
        ]).lookAt({
          target: [
            e.pose.target.x,
            e.pose.target.y,
            e.pose.target.z
          ],
          up: [0, 1, 0]
        }).clip();
        return;
      }
      if (e.kind === "top") {
        u.moveTo([d.x, d.y + l, d.z]).lookAt({ target: d, up: [0, 0, -1] }).clip();
        return;
      }
      if (e.kind === "isometric") {
        const v = l / Math.sqrt(3);
        u.moveTo([
          d.x + v,
          d.y + v,
          d.z + v
        ]).lookAt({ target: d, up: [0, 1, 0] }).clip();
        return;
      }
      u.fit().clip();
    });
    return () => cancelAnimationFrame(c);
  }, [a, t, e.kind, e.pose, e.requestId, r]), null;
}
const Mc = f.memo(function({
  mode: t,
  modelUrl: r,
  modelOpacity: a = 1,
  mapUrl: o,
  mapWidth: s = Ft,
  mapHeight: c = Lt,
  buildingModels: u,
  layerOnly3d: d = !1,
  floorElevations: l,
  floorModelHeights: v = /* @__PURE__ */ new Map(),
  layerModels: m,
  mapLayers: g = [],
  zones: _,
  spaces: R = [],
  spaceColorById: w = /* @__PURE__ */ new Map(),
  spacesEmphasis: A = !1,
  spacesXray: T = !1,
  spacesOpacity: O = 0.4,
  placements: j,
  statusByPlacement: $,
  lightStateByPlacement: I = /* @__PURE__ */ new Map(),
  elevatorStateByPlacement: b = /* @__PURE__ */ new Map(),
  manifestFloors: N = [],
  activeOnLightCount: x = 0,
  hasLightingDevices: C = !1,
  deviceVisualsByPlacement: q = /* @__PURE__ */ new Map(),
  animationTargetByPlacement: W = /* @__PURE__ */ new Map(),
  animationReadingsByPlacement: ee = /* @__PURE__ */ new Map(),
  onAnimationCommandsConsumed: B,
  selectedId: k,
  selectedZoneId: Z,
  selectedSpaceId: V = null,
  onSelect: J,
  onSelectZone: ne,
  onSelectSpace: K = () => {
  },
  activeFloorId: H = null,
  parkingLots: de = [],
  parkingAssets: ae = [],
  parkingStateBySpot: le = /* @__PURE__ */ new Map(),
  parkingOpacityByLot: Te = /* @__PURE__ */ new Map(),
  selectedParkingSpotId: Le = null,
  onSelectParkingSpot: oe = () => {
  },
  buildingCoordinateMeta: Oe = null,
  onFloorModelHeight: _e,
  onFloorModelFootprint: it,
  cutaway: ge = null,
  heatmap: te = null,
  lightingMode: Re,
  cameraIntent: Ce = { kind: "fit", requestId: 0 },
  tourPlayback: Ze = null,
  onTourEnd: qe
}) {
  const st = jn("DigitalTwin"), Ne = Ha(), De = f.useMemo(Jn, []), [Ee, $e] = f.useState(!1), ke = t === "building3d" && (u.length > 0 || d), dt = t === "floor3d" && (!!r || d), xt = ke || dt, kt = ke ? "building" : "floor", Qe = xt && j.length > De.proxyThreshold, Mt = f.useMemo(() => {
    if (!Qe)
      return new Set(j.map((Q) => Q.id));
    const y = /* @__PURE__ */ new Set();
    k && y.add(k);
    for (const Q of j) {
      if (y.size >= De.detailedDeviceLimit) break;
      const ze = I.get(Q.id), Ie = b.get(Q.id);
      (q.get(Q.id) || ze?.isOn || Ie?.direction !== "idle") && y.add(Q.id);
    }
    return y;
  }, [
    q,
    b,
    I,
    j,
    Qe,
    De.detailedDeviceLimit,
    k
  ]), Je = Qe ? j.filter(
    (y) => Mt.has(y.id)
  ) : j, Nt = f.useMemo(() => Qe ? j.flatMap((y) => {
    if (Mt.has(y.id)) return [];
    const Q = y.position3d, ze = Br(
      y.position2d ?? { x: 0.5, y: 0.5 },
      s,
      c,
      0.2
    ), Ie = ke ? l.get(y.floorId) ?? 0 : 0, ht = Q ? [Q.x, Q.y + Ie + 0.2, Q.z] : [ze.x, ze.y + Ie, ze.z];
    return [
      {
        id: y.id,
        cellKey: y.spatialCellKey ?? `${y.floorId}:${Math.floor(ht[0] / 20)}:${Math.floor(
          ht[2] / 20
        )}`,
        position: ht,
        rotation: y.rotation3d ?? { x: 0, y: 0, z: 0 },
        scale: Hr(y.scale3d),
        color: y.color ?? pc[$.get(y.id) ?? "offline"]
      }
    ];
  }) : [], [
    Mt,
    l,
    ke,
    c,
    s,
    j,
    Qe,
    $
  ]), [bt, mr] = f.useState(() => /* @__PURE__ */ new Set()), gr = f.useCallback(
    (y, Q) => {
      mr((ze) => {
        if (ze.has(y) === Q) return ze;
        const Ie = new Set(ze);
        return Q ? Ie.add(y) : Ie.delete(y), Ie;
      });
    },
    []
  ), vr = bt.size > 0, [ft, Pe] = f.useState({}), Rt = f.useRef({}), [rt, Be] = f.useState(0), ye = f.useCallback((y, Q) => {
    const ze = Rt.current[y];
    Rt.current = {
      ...Rt.current,
      [y]: Q
    }, Q === "ready" && ze !== "ready" && Be((Ie) => Ie + 1), Pe(
      (Ie) => Ie[y] === Q ? Ie : { ...Ie, [y]: Q }
    );
  }, []), qt = f.useMemo(() => ke ? u.length > 0 ? u.map((y) => `floor:${y.id}`) : m.map((y) => `layer:${y.layerId}`) : dt ? r ? ["floor-model"] : m.filter((y) => y.preNormalized).map((y) => `layer:${y.layerId}`) : o ? ["map", ...g.map((y) => `layer-map:${y.layerId}`)] : [], [ke, dt, u, m, r, o, g]), G = qt.filter(
    (y) => ft[y] === "loading"
  ).length, ct = qt.filter(
    (y) => ft[y] === "error"
  ).length, xr = new Set(u.map((y) => y.id)), Mr = m.filter(
    (y) => !xr.has(y.floorId) || y.preNormalized
  ), yr = [
    t,
    u.length,
    m.length,
    j.length,
    R.length,
    _.length,
    de.length,
    x,
    Re ?? "auto",
    ge?.cutFloorId ?? "",
    T ? 1 : 0,
    rt
  ].join("|"), wr = f.useMemo(() => {
    const y = /* @__PURE__ */ new Set(), Q = De.maxFixtureLights;
    if (Q <= 0) return y;
    const ze = j.filter(
      (et) => et.type === "LIGHTING" && I.get(et.id)?.isOn === !0
    ), Ie = ge?.cutFloorId ?? H, ht = (et) => (et.id === k ? 2 : 0) + (Ie && et.floorId === Ie ? 1 : 0), Er = [...ze].sort((et, Ct) => ht(Ct) - ht(et));
    for (const et of Er) {
      if (y.size >= Q) break;
      y.add(et.id);
    }
    return y;
  }, [
    H,
    ge?.cutFloorId,
    I,
    j,
    De.maxFixtureLights,
    k
  ]);
  return /* @__PURE__ */ h.jsxs("div", { className: "relative h-full w-full", children: [
    /* @__PURE__ */ h.jsxs(
      wo,
      {
        dir: "ltr",
        role: "img",
        "aria-label": st("stageAriaLabel"),
        shadows: De.shadows,
        dpr: De.dpr,
        frameloop: "demand",
        performance: { min: 0.75, debounce: 120 },
        className: "h-full w-full",
        gl: { antialias: !0, localClippingEnabled: !0 },
        children: [
          /* @__PURE__ */ h.jsx(Eo, {}),
          /* @__PURE__ */ h.jsx(So, {}),
          /* @__PURE__ */ h.jsx(mc, {}),
          /* @__PURE__ */ h.jsx(
            _o,
            {
              animating: vr,
              contentKey: yr
            }
          ),
          /* @__PURE__ */ h.jsx("color", { attach: "background", args: ["#0d0c0b"] }),
          xt ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx(lc, {}),
            /* @__PURE__ */ h.jsx(uc, { activeOnLightCount: x }),
            /* @__PURE__ */ h.jsx(
              dc,
              {
                activeOnLightCount: x,
                hasLightingDevices: Re ? Re === "night" : C
              }
            ),
            /* @__PURE__ */ h.jsx(
              bo,
              {
                makeDefault: !0,
                position: ke ? [32, 30, 42] : [18, 16, 24],
                fov: 45
              }
            ),
            /* @__PURE__ */ h.jsx(mn, { makeDefault: !0, enableDamping: !0, enabled: !Ee }),
            /* @__PURE__ */ h.jsx(
              Ss,
              {
                tourPlayback: Ze ?? null,
                onPlayingChange: $e,
                onEnd: qe ?? (() => {
                })
              }
            ),
            /* @__PURE__ */ h.jsxs(
              vn,
              {
                fit: !0,
                clip: !0,
                margin: fn,
                maxDuration: Ne ? 0.01 : 0.32,
                children: [
                  /* @__PURE__ */ h.jsx(
                    Ln,
                    {
                      intent: Ce,
                      fitNonce: rt,
                      suspended: Ee
                    }
                  ),
                  /* @__PURE__ */ h.jsx(f.Suspense, { fallback: null, children: ke ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                    u.map((y) => /* @__PURE__ */ h.jsx("group", { position: [0, y.elevation, 0], children: /* @__PURE__ */ h.jsx(
                      Pr,
                      {
                        url: y.url,
                        opacity: y.opacity,
                        exposeRoof: ge?.cutFloorId === y.id,
                        mountElevation: y.elevation,
                        onStatus: (Q) => ye(`floor:${y.id}`, Q),
                        onModelHeight: (Q) => _e?.(y.id, Q),
                        onModelFootprint: (Q) => it?.(y.id, Q),
                        children: m.filter(
                          (Q) => Q.floorId === y.id && !Q.preNormalized
                        ).map((Q) => /* @__PURE__ */ h.jsx(
                          er,
                          {
                            layer: Q,
                            exposeInterior: ge?.cutFloorId === y.id,
                            mountElevation: y.elevation
                          },
                          Q.layerId
                        ))
                      }
                    ) }, y.id)),
                    Mr.map((y) => /* @__PURE__ */ h.jsx(
                      "group",
                      {
                        position: [0, l.get(y.floorId) ?? 0, 0],
                        children: /* @__PURE__ */ h.jsx(
                          er,
                          {
                            layer: y,
                            selfNormalize: !0,
                            exposeInterior: ge?.cutFloorId === y.floorId,
                            mountElevation: l.get(y.floorId) ?? 0,
                            onStatus: u.length === 0 ? (Q) => ye(`layer:${y.layerId}`, Q) : void 0
                          }
                        )
                      },
                      `orphan-${y.layerId}`
                    ))
                  ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                    r && /* @__PURE__ */ h.jsx(
                      Pr,
                      {
                        url: r,
                        opacity: a,
                        exposeRoof: !0,
                        onStatus: (y) => ye("floor-model", y),
                        onModelHeight: H ? (y) => _e?.(H, y) : void 0,
                        onModelFootprint: H ? (y) => it?.(H, y) : void 0,
                        children: m.filter((y) => !y.preNormalized).map((y) => /* @__PURE__ */ h.jsx(
                          er,
                          {
                            layer: y,
                            exposeInterior: !0
                          },
                          y.layerId
                        ))
                      }
                    ),
                    m.filter((y) => y.preNormalized).map((y) => /* @__PURE__ */ h.jsx(
                      er,
                      {
                        layer: y,
                        exposeInterior: !0,
                        onStatus: r ? void 0 : (Q) => ye(`layer:${y.layerId}`, Q)
                      },
                      y.layerId
                    ))
                  ] }) }),
                  _.map((y) => /* @__PURE__ */ h.jsx(
                    Ts,
                    {
                      zone: y,
                      elevationOffset: ke ? l.get(y.floorId) ?? 0 : 0,
                      selected: Z === y.id,
                      onSelect: (Q) => ne(Z === Q ? null : Q)
                    },
                    y.id
                  )),
                  R.map((y) => /* @__PURE__ */ h.jsx(
                    Us,
                    {
                      space: y,
                      elevationOffset: ke && y.floorId ? l.get(y.floorId) ?? 0 : 0,
                      wallHeightMeters: y.floorId ? v.get(y.floorId) ?? null : null,
                      selected: V === y.id,
                      onSelect: (Q) => K(V === Q ? null : Q),
                      colorOverride: w.get(y.id),
                      labelAlways: R.length <= 20,
                      emphasis: A,
                      baseOpacity: O,
                      xray: T
                    },
                    y.id
                  )),
                  te && (ke ? [...te.pointsByFloor.entries()].map(
                    ([y, Q]) => Q.length > 0 && !Ga(ge, y) ? /* @__PURE__ */ h.jsx(
                      Fn,
                      {
                        points: Q,
                        metric: te.metric,
                        range: te.range,
                        opacity: te.opacity,
                        footprint: te.footprintByFloor.get(y) ?? {
                          width: s,
                          depth: c
                        },
                        elevation: l.get(y) ?? 0,
                        decayExponent: te.decayExponent,
                        isolineInterval: te.isolineInterval
                      },
                      `heatmap-${y}`
                    ) : null
                  ) : (() => {
                    const y = H ? te.pointsByFloor.get(H) : void 0;
                    return !y || y.length === 0 ? null : /* @__PURE__ */ h.jsx(
                      Fn,
                      {
                        points: y,
                        metric: te.metric,
                        range: te.range,
                        opacity: te.opacity,
                        footprint: (H ? te.footprintByFloor.get(H) : void 0) ?? {
                          width: s,
                          depth: c
                        },
                        elevation: 0,
                        decayExponent: te.decayExponent,
                        isolineInterval: te.isolineInterval
                      }
                    );
                  })()),
                  Nt.length > 0 && /* @__PURE__ */ h.jsx(
                    ba,
                    {
                      instances: Nt,
                      onSelect: J
                    }
                  ),
                  Je.map((y) => /* @__PURE__ */ h.jsx(
                    _a,
                    {
                      placement: y,
                      status: $.get(y.id) ?? "offline",
                      lightState: y.type === "LIGHTING" ? I.get(y.id) ?? null : null,
                      elevatorState: y.type === "ELEVATOR" ? b.get(y.id) ?? null : null,
                      manifestFloors: N,
                      selected: k === y.id,
                      inSelectedZone: Z != null && y.zoneShapeId === Z,
                      onSelect: J,
                      use3dPosition: !0,
                      elevationOffset: ke ? l.get(y.floorId) ?? 0 : 0,
                      visual: q.get(y.id) ?? null,
                      viewMode: kt,
                      activeFloorId: dt ? H : null,
                      lightBudgeted: wr.has(y.id),
                      animationTarget: W.get(y.id) ?? null,
                      animationReadings: ee.get(y.id) ?? null,
                      onAnimationActivity: gr,
                      onAnimationCommandsConsumed: B
                    },
                    y.id
                  )),
                  /* @__PURE__ */ h.jsx(
                    cc,
                    {
                      lots: de,
                      assets: ae,
                      stateBySpot: le,
                      selectedSpotId: Le,
                      floorElevations: l,
                      stacked: ke,
                      onSelectSpot: oe,
                      buildingCoordinateMeta: Oe,
                      opacityByLotId: Te
                    }
                  )
                ]
              }
            )
          ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx("ambientLight", { intensity: 0.7 }),
            /* @__PURE__ */ h.jsx("directionalLight", { position: [10, 20, 10], intensity: 1.1 }),
            /* @__PURE__ */ h.jsx(Jo, { makeDefault: !0, position: [0, 30, 0], zoom: 28 }),
            /* @__PURE__ */ h.jsx(
              mn,
              {
                makeDefault: !0,
                enableRotate: !1,
                enableDamping: !0,
                minZoom: 10,
                maxZoom: 120
              }
            ),
            /* @__PURE__ */ h.jsxs(
              vn,
              {
                fit: !0,
                clip: !0,
                margin: fn,
                maxDuration: Ne ? 0.01 : 0.24,
                children: [
                  /* @__PURE__ */ h.jsx(
                    Ln,
                    {
                      intent: Ce,
                      fitNonce: rt,
                      suspended: Ee
                    }
                  ),
                  /* @__PURE__ */ h.jsx(
                    Ms,
                    {
                      mapUrl: o,
                      mapWidth: s,
                      mapHeight: c,
                      onMapStatus: (y) => ye("map", y),
                      mapLayers: g,
                      onLayerStatus: (y, Q) => ye(`layer-map:${y}`, Q),
                      zones: _,
                      spaces: R,
                      placements: j,
                      statusByPlacement: $,
                      deviceVisualsByPlacement: q,
                      selectedId: k,
                      onSelect: J
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    (G > 0 || ct > 0) && /* @__PURE__ */ h.jsxs("div", { className: "pointer-events-none absolute start-3 top-3 flex flex-col gap-2", children: [
      G > 0 && /* @__PURE__ */ h.jsxs("span", { className: "inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-bold text-white/80 shadow-lg backdrop-blur", children: [
        /* @__PURE__ */ h.jsx(Za, { className: "h-3.5 w-3.5 animate-spin text-emad-green" }),
        st("modelLoading")
      ] }),
      ct > 0 && /* @__PURE__ */ h.jsxs("span", { className: "inline-flex items-center gap-2 rounded-lg border border-[var(--color-emad-red,#F96C5A)]/40 bg-[var(--twinc-glass)] px-3 py-1.5 text-xs font-bold text-[var(--color-emad-red,#F96C5A)] shadow-lg backdrop-blur", children: [
        /* @__PURE__ */ h.jsx($a, { className: "h-3.5 w-3.5" }),
        st("modelLoadError", { count: ct })
      ] })
    ] })
  ] });
});
export {
  Mc as DigitalTwinCanvas
};
