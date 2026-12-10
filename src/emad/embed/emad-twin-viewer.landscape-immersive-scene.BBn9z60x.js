import { r as S, o as Oe, F as De, i as ve, G as Fe, j as M, L as Pe } from "./emad-twin-viewer.index.DpE1Jo1q.js";
import { u as G, w as ke, ax as z, A as xe, a0 as I, b as Re, ab as L, n as O, z as X, ay as He, az as Ge, aA as Ue, i as q, V as U, aB as je, Q as Ee, aC as Be, aD as Ae, T as Ke, aE as Ve, aF as P, aG as ze, an as Me, aH as Xe, aI as We, aJ as qe, L as W, aK as ye, aL as ne, aM as Ye, C as se, aN as Qe, aO as Q, aP as $e, $ as Y, D as Se, o as K, aQ as Je, aR as oe, aS as Ze, M as et, aT as ae, aU as tt, aV as nt, aW as st, aX as rt, aY as $, P as it, ao as ot, O as at, aZ as ct, ag as lt, a_ as ut, a$ as ft, b0 as we, b1 as dt, g as ce, b2 as le, b3 as ue, b4 as fe, b5 as de, b6 as ht, b7 as pt, B as mt, b8 as gt, b9 as Tt, ba as xt, m as Rt, R as Et, t as At, bb as he, bc as Mt, aj as yt, ar as St, as as wt, at as bt, au as _t, av as Lt, aw as Nt } from "./emad-twin-viewer.performance-monitor.CKyrEt1L.js";
function It({
  pixelated: l
}) {
  const t = G((i) => i.gl), e = G((i) => i.internal.active), r = G((i) => i.performance.current), n = G((i) => i.viewport.initialDpr), s = G((i) => i.setDpr);
  return S.useEffect(() => {
    const i = t.domElement;
    return () => {
      e && s(n), l && i && (i.style.imageRendering = "auto");
    };
  }, []), S.useEffect(() => {
    s(r * n), l && t.domElement && (t.domElement.style.imageRendering = r === 1 ? "auto" : "pixelated");
  }, [r]), null;
}
class Ct extends ke {
  /**
   * Constructs a new glTF loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(t) {
    super(t), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
      return new Pt(e);
    }), this.register(function(e) {
      return new kt(e);
    }), this.register(function(e) {
      return new Xt(e);
    }), this.register(function(e) {
      return new Wt(e);
    }), this.register(function(e) {
      return new qt(e);
    }), this.register(function(e) {
      return new Gt(e);
    }), this.register(function(e) {
      return new Ut(e);
    }), this.register(function(e) {
      return new jt(e);
    }), this.register(function(e) {
      return new Bt(e);
    }), this.register(function(e) {
      return new Ft(e);
    }), this.register(function(e) {
      return new Kt(e);
    }), this.register(function(e) {
      return new Ht(e);
    }), this.register(function(e) {
      return new zt(e);
    }), this.register(function(e) {
      return new Vt(e);
    }), this.register(function(e) {
      return new Dt(e);
    }), this.register(function(e) {
      return new Yt(e);
    }), this.register(function(e) {
      return new Qt(e);
    });
  }
  /**
   * Starts loading from the given URL and passes the loaded glTF asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(t, e, r, n) {
    const s = this;
    let i;
    if (this.resourcePath !== "")
      i = this.resourcePath;
    else if (this.path !== "") {
      const c = z.extractUrlBase(t);
      i = z.resolveURL(c, this.path);
    } else
      i = z.extractUrlBase(t);
    this.manager.itemStart(t);
    const o = function(c) {
      n ? n(c) : console.error(c), s.manager.itemError(t), s.manager.itemEnd(t);
    }, a = new xe(this.manager);
    a.setPath(this.path), a.setResponseType("arraybuffer"), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(t, function(c) {
      try {
        s.parse(c, i, function(f) {
          e(f), s.manager.itemEnd(t);
        }, o);
      } catch (f) {
        o(f);
      }
    }, r, o);
  }
  /**
   * Sets the given Draco loader to this loader. Required for decoding assets
   * compressed with the `KHR_draco_mesh_compression` extension.
   *
   * @param {DRACOLoader} dracoLoader - The Draco loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setDRACOLoader(t) {
    return this.dracoLoader = t, this;
  }
  /**
   * Sets the given KTX2 loader to this loader. Required for loading KTX2
   * compressed textures.
   *
   * @param {KTX2Loader} ktx2Loader - The KTX2 loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setKTX2Loader(t) {
    return this.ktx2Loader = t, this;
  }
  /**
   * Sets the given meshopt decoder. Required for decoding assets
   * compressed with the `EXT_meshopt_compression` extension.
   *
   * @param {Object} meshoptDecoder - The meshopt decoder to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setMeshoptDecoder(t) {
    return this.meshoptDecoder = t, this;
  }
  /**
   * Registers a plugin callback. This API is internally used to implement the various
   * glTF extensions but can also used by third-party code to add additional logic
   * to the loader.
   *
   * @param {function(parser:GLTFParser)} callback - The callback function to register.
   * @return {GLTFLoader} A reference to this loader.
   */
  register(t) {
    return this.pluginCallbacks.indexOf(t) === -1 && this.pluginCallbacks.push(t), this;
  }
  /**
   * Unregisters a plugin callback.
   *
   * @param {Function} callback - The callback function to unregister.
   * @return {GLTFLoader} A reference to this loader.
   */
  unregister(t) {
    return this.pluginCallbacks.indexOf(t) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t), 1), this;
  }
  /**
   * Parses the given FBX data and returns the resulting group.
   *
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  parse(t, e, r, n) {
    let s;
    const i = {}, o = {}, a = new TextDecoder();
    if (typeof t == "string")
      s = JSON.parse(t);
    else if (t instanceof ArrayBuffer)
      if (a.decode(new Uint8Array(t, 0, 4)) === be) {
        try {
          i[E.KHR_BINARY_GLTF] = new $t(t);
        } catch (u) {
          n && n(u);
          return;
        }
        s = JSON.parse(i[E.KHR_BINARY_GLTF].content);
      } else
        s = JSON.parse(a.decode(t));
    else
      s = t;
    if (s.asset === void 0 || s.asset.version[0] < 2) {
      n && n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const c = new fn(s, {
      path: e || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    c.fileLoader.setRequestHeader(this.requestHeader);
    for (let f = 0; f < this.pluginCallbacks.length; f++) {
      const u = this.pluginCallbacks[f](c);
      u.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[u.name] = u, i[u.name] = !0;
    }
    if (s.extensionsUsed)
      for (let f = 0; f < s.extensionsUsed.length; ++f) {
        const u = s.extensionsUsed[f], d = s.extensionsRequired || [];
        switch (u) {
          case E.KHR_MATERIALS_UNLIT:
            i[u] = new vt();
            break;
          case E.KHR_DRACO_MESH_COMPRESSION:
            i[u] = new Jt(s, this.dracoLoader);
            break;
          case E.KHR_TEXTURE_TRANSFORM:
            i[u] = new Zt();
            break;
          case E.KHR_MESH_QUANTIZATION:
            i[u] = new en();
            break;
          default:
            d.indexOf(u) >= 0 && o[u] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + u + '".');
        }
      }
    c.setExtensions(i), c.setPlugins(o), c.parse(r, n);
  }
  /**
   * Async version of {@link GLTFLoader#parse}.
   *
   * @async
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @return {Promise<GLTFLoader~LoadObject>} A Promise that resolves with the loaded glTF when the parsing has been finished.
   */
  parseAsync(t, e) {
    const r = this;
    return new Promise(function(n, s) {
      r.parse(t, e, n, s);
    });
  }
}
function Ot() {
  let l = {};
  return {
    get: function(t) {
      return l[t];
    },
    add: function(t, e) {
      l[t] = e;
    },
    remove: function(t) {
      delete l[t];
    },
    removeAll: function() {
      l = {};
    }
  };
}
const E = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class Dt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_LIGHTS_PUNCTUAL, this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const t = this.parser, e = this.parser.json.nodes || [];
    for (let r = 0, n = e.length; r < n; r++) {
      const s = e[r];
      s.extensions && s.extensions[this.name] && s.extensions[this.name].light !== void 0 && t._addNodeRef(this.cache, s.extensions[this.name].light);
    }
  }
  _loadLight(t) {
    const e = this.parser, r = "light:" + t;
    let n = e.cache.get(r);
    if (n) return n;
    const s = e.json, a = ((s.extensions && s.extensions[this.name] || {}).lights || [])[t];
    let c;
    const f = new L(16777215);
    a.color !== void 0 && f.setRGB(a.color[0], a.color[1], a.color[2], O);
    const u = a.range !== void 0 ? a.range : 0;
    switch (a.type) {
      case "directional":
        c = new Ue(f), c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      case "point":
        c = new Ge(f), c.distance = u;
        break;
      case "spot":
        c = new He(f), c.distance = u, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle !== void 0 ? a.spot.innerConeAngle : 0, a.spot.outerConeAngle = a.spot.outerConeAngle !== void 0 ? a.spot.outerConeAngle : Math.PI / 4, c.angle = a.spot.outerConeAngle, c.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, c.target.position.set(0, 0, -1), c.add(c.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
    }
    return c.position.set(0, 0, 0), N(c, a), a.intensity !== void 0 && (c.intensity = a.intensity), c.name = e.createUniqueName(a.name || "light_" + t), n = Promise.resolve(c), e.cache.add(r, n), n;
  }
  getDependency(t, e) {
    if (t === "light")
      return this._loadLight(e);
  }
  createNodeAttachment(t) {
    const e = this, r = this.parser, s = r.json.nodes[t], o = (s.extensions && s.extensions[this.name] || {}).light;
    return o === void 0 ? null : this._loadLight(o).then(function(a) {
      return r._getNodeRef(e.cache, o, a);
    });
  }
}
class vt {
  constructor() {
    this.name = E.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return K;
  }
  extendParams(t, e, r) {
    const n = [];
    t.color = new L(1, 1, 1), t.opacity = 1;
    const s = e.pbrMetallicRoughness;
    if (s) {
      if (Array.isArray(s.baseColorFactor)) {
        const i = s.baseColorFactor;
        t.color.setRGB(i[0], i[1], i[2], O), t.opacity = i[3];
      }
      s.baseColorTexture !== void 0 && n.push(r.assignTexture(t, "map", s.baseColorTexture, X));
    }
    return Promise.all(n);
  }
}
class Ft {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(t, e) {
    const n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = n.extensions[this.name].emissiveStrength;
    return s !== void 0 && (e.emissiveIntensity = s), Promise.resolve();
  }
}
class Pt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    if (i.clearcoatFactor !== void 0 && (e.clearcoat = i.clearcoatFactor), i.clearcoatTexture !== void 0 && s.push(r.assignTexture(e, "clearcoatMap", i.clearcoatTexture)), i.clearcoatRoughnessFactor !== void 0 && (e.clearcoatRoughness = i.clearcoatRoughnessFactor), i.clearcoatRoughnessTexture !== void 0 && s.push(r.assignTexture(e, "clearcoatRoughnessMap", i.clearcoatRoughnessTexture)), i.clearcoatNormalTexture !== void 0 && (s.push(r.assignTexture(e, "clearcoatNormalMap", i.clearcoatNormalTexture)), i.clearcoatNormalTexture.scale !== void 0)) {
      const o = i.clearcoatNormalTexture.scale;
      e.clearcoatNormalScale = new Re(o, o);
    }
    return Promise.all(s);
  }
}
class kt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = n.extensions[this.name];
    return e.dispersion = s.dispersion !== void 0 ? s.dispersion : 0, Promise.resolve();
  }
}
class Ht {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    return i.iridescenceFactor !== void 0 && (e.iridescence = i.iridescenceFactor), i.iridescenceTexture !== void 0 && s.push(r.assignTexture(e, "iridescenceMap", i.iridescenceTexture)), i.iridescenceIor !== void 0 && (e.iridescenceIOR = i.iridescenceIor), e.iridescenceThicknessRange === void 0 && (e.iridescenceThicknessRange = [100, 400]), i.iridescenceThicknessMinimum !== void 0 && (e.iridescenceThicknessRange[0] = i.iridescenceThicknessMinimum), i.iridescenceThicknessMaximum !== void 0 && (e.iridescenceThicknessRange[1] = i.iridescenceThicknessMaximum), i.iridescenceThicknessTexture !== void 0 && s.push(r.assignTexture(e, "iridescenceThicknessMap", i.iridescenceThicknessTexture)), Promise.all(s);
  }
}
class Gt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [];
    e.sheenColor = new L(0, 0, 0), e.sheenRoughness = 0, e.sheen = 1;
    const i = n.extensions[this.name];
    if (i.sheenColorFactor !== void 0) {
      const o = i.sheenColorFactor;
      e.sheenColor.setRGB(o[0], o[1], o[2], O);
    }
    return i.sheenRoughnessFactor !== void 0 && (e.sheenRoughness = i.sheenRoughnessFactor), i.sheenColorTexture !== void 0 && s.push(r.assignTexture(e, "sheenColorMap", i.sheenColorTexture, X)), i.sheenRoughnessTexture !== void 0 && s.push(r.assignTexture(e, "sheenRoughnessMap", i.sheenRoughnessTexture)), Promise.all(s);
  }
}
class Ut {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    return i.transmissionFactor !== void 0 && (e.transmission = i.transmissionFactor), i.transmissionTexture !== void 0 && s.push(r.assignTexture(e, "transmissionMap", i.transmissionTexture)), Promise.all(s);
  }
}
class jt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    e.thickness = i.thicknessFactor !== void 0 ? i.thicknessFactor : 0, i.thicknessTexture !== void 0 && s.push(r.assignTexture(e, "thicknessMap", i.thicknessTexture)), e.attenuationDistance = i.attenuationDistance || 1 / 0;
    const o = i.attenuationColor || [1, 1, 1];
    return e.attenuationColor = new L().setRGB(o[0], o[1], o[2], O), Promise.all(s);
  }
}
class Bt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_IOR;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const n = this.parser.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = n.extensions[this.name];
    return e.ior = s.ior !== void 0 ? s.ior : 1.5, Promise.resolve();
  }
}
class Kt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    e.specularIntensity = i.specularFactor !== void 0 ? i.specularFactor : 1, i.specularTexture !== void 0 && s.push(r.assignTexture(e, "specularIntensityMap", i.specularTexture));
    const o = i.specularColorFactor || [1, 1, 1];
    return e.specularColor = new L().setRGB(o[0], o[1], o[2], O), i.specularColorTexture !== void 0 && s.push(r.assignTexture(e, "specularColorMap", i.specularColorTexture, X)), Promise.all(s);
  }
}
class Vt {
  constructor(t) {
    this.parser = t, this.name = E.EXT_MATERIALS_BUMP;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    return e.bumpScale = i.bumpFactor !== void 0 ? i.bumpFactor : 1, i.bumpTexture !== void 0 && s.push(r.assignTexture(e, "bumpMap", i.bumpTexture)), Promise.all(s);
  }
}
class zt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(t) {
    const r = this.parser.json.materials[t];
    return !r.extensions || !r.extensions[this.name] ? null : I;
  }
  extendMaterialParams(t, e) {
    const r = this.parser, n = r.json.materials[t];
    if (!n.extensions || !n.extensions[this.name])
      return Promise.resolve();
    const s = [], i = n.extensions[this.name];
    return i.anisotropyStrength !== void 0 && (e.anisotropy = i.anisotropyStrength), i.anisotropyRotation !== void 0 && (e.anisotropyRotation = i.anisotropyRotation), i.anisotropyTexture !== void 0 && s.push(r.assignTexture(e, "anisotropyMap", i.anisotropyTexture)), Promise.all(s);
  }
}
class Xt {
  constructor(t) {
    this.parser = t, this.name = E.KHR_TEXTURE_BASISU;
  }
  loadTexture(t) {
    const e = this.parser, r = e.json, n = r.textures[t];
    if (!n.extensions || !n.extensions[this.name])
      return null;
    const s = n.extensions[this.name], i = e.options.ktx2Loader;
    if (!i) {
      if (r.extensionsRequired && r.extensionsRequired.indexOf(this.name) >= 0)
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      return null;
    }
    return e.loadTextureImage(t, s.source, i);
  }
}
class Wt {
  constructor(t) {
    this.parser = t, this.name = E.EXT_TEXTURE_WEBP;
  }
  loadTexture(t) {
    const e = this.name, r = this.parser, n = r.json, s = n.textures[t];
    if (!s.extensions || !s.extensions[e])
      return null;
    const i = s.extensions[e], o = n.images[i.source];
    let a = r.textureLoader;
    if (o.uri) {
      const c = r.options.manager.getHandler(o.uri);
      c !== null && (a = c);
    }
    return r.loadTextureImage(t, i.source, a);
  }
}
class qt {
  constructor(t) {
    this.parser = t, this.name = E.EXT_TEXTURE_AVIF;
  }
  loadTexture(t) {
    const e = this.name, r = this.parser, n = r.json, s = n.textures[t];
    if (!s.extensions || !s.extensions[e])
      return null;
    const i = s.extensions[e], o = n.images[i.source];
    let a = r.textureLoader;
    if (o.uri) {
      const c = r.options.manager.getHandler(o.uri);
      c !== null && (a = c);
    }
    return r.loadTextureImage(t, i.source, a);
  }
}
class Yt {
  constructor(t) {
    this.name = E.EXT_MESHOPT_COMPRESSION, this.parser = t;
  }
  loadBufferView(t) {
    const e = this.parser.json, r = e.bufferViews[t];
    if (r.extensions && r.extensions[this.name]) {
      const n = r.extensions[this.name], s = this.parser.getDependency("buffer", n.buffer), i = this.parser.options.meshoptDecoder;
      if (!i || !i.supported) {
        if (e.extensionsRequired && e.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        return null;
      }
      return s.then(function(o) {
        const a = n.byteOffset || 0, c = n.byteLength || 0, f = n.count, u = n.byteStride, d = new Uint8Array(o, a, c);
        return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(f, u, d, n.mode, n.filter).then(function(h) {
          return h.buffer;
        }) : i.ready.then(function() {
          const h = new ArrayBuffer(f * u);
          return i.decodeGltfBuffer(new Uint8Array(h), f, u, d, n.mode, n.filter), h;
        });
      });
    } else
      return null;
  }
}
class Qt {
  constructor(t) {
    this.name = E.EXT_MESH_GPU_INSTANCING, this.parser = t;
  }
  createNodeMesh(t) {
    const e = this.parser.json, r = e.nodes[t];
    if (!r.extensions || !r.extensions[this.name] || r.mesh === void 0)
      return null;
    const n = e.meshes[r.mesh];
    for (const c of n.primitives)
      if (c.mode !== _.TRIANGLES && c.mode !== _.TRIANGLE_STRIP && c.mode !== _.TRIANGLE_FAN && c.mode !== void 0)
        return null;
    const i = r.extensions[this.name].attributes, o = [], a = {};
    for (const c in i)
      o.push(this.parser.getDependency("accessor", i[c]).then((f) => (a[c] = f, a[c])));
    return o.length < 1 ? null : (o.push(this.parser.createNodeMesh(t)), Promise.all(o).then((c) => {
      const f = c.pop(), u = f.isGroup ? f.children : [f], d = c[0].count, h = [];
      for (const m of u) {
        const g = new q(), p = new U(), T = new Ee(), x = new U(1, 1, 1), R = new je(m.geometry, m.material, d);
        for (let A = 0; A < d; A++)
          a.TRANSLATION && p.fromBufferAttribute(a.TRANSLATION, A), a.ROTATION && T.fromBufferAttribute(a.ROTATION, A), a.SCALE && x.fromBufferAttribute(a.SCALE, A), R.setMatrixAt(A, g.compose(p, T, x));
        for (const A in a)
          if (A === "_COLOR_0") {
            const y = a[A];
            R.instanceColor = new Be(y.array, y.itemSize, y.normalized);
          } else A !== "TRANSLATION" && A !== "ROTATION" && A !== "SCALE" && m.geometry.setAttribute(A, a[A]);
        Ae.prototype.copy.call(R, m), this.parser.assignFinalMaterial(R), h.push(R);
      }
      return f.isGroup ? (f.clear(), f.add(...h), f) : h[0];
    }));
  }
}
const be = "glTF", B = 12, pe = { JSON: 1313821514, BIN: 5130562 };
class $t {
  constructor(t) {
    this.name = E.KHR_BINARY_GLTF, this.content = null, this.body = null;
    const e = new DataView(t, 0, B), r = new TextDecoder();
    if (this.header = {
      magic: r.decode(new Uint8Array(t.slice(0, 4))),
      version: e.getUint32(4, !0),
      length: e.getUint32(8, !0)
    }, this.header.magic !== be)
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    if (this.header.version < 2)
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    const n = this.header.length - B, s = new DataView(t, B);
    let i = 0;
    for (; i < n; ) {
      const o = s.getUint32(i, !0);
      i += 4;
      const a = s.getUint32(i, !0);
      if (i += 4, a === pe.JSON) {
        const c = new Uint8Array(t, B + i, o);
        this.content = r.decode(c);
      } else if (a === pe.BIN) {
        const c = B + i;
        this.body = t.slice(c, c + o);
      }
      i += o;
    }
    if (this.content === null)
      throw new Error("THREE.GLTFLoader: JSON content not found.");
  }
}
class Jt {
  constructor(t, e) {
    if (!e)
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    this.name = E.KHR_DRACO_MESH_COMPRESSION, this.json = t, this.dracoLoader = e, this.dracoLoader.preload();
  }
  decodePrimitive(t, e) {
    const r = this.json, n = this.dracoLoader, s = t.extensions[this.name].bufferView, i = t.extensions[this.name].attributes, o = {}, a = {}, c = {};
    for (const f in i) {
      const u = re[f] || f.toLowerCase();
      o[u] = i[f];
    }
    for (const f in t.attributes) {
      const u = re[f] || f.toLowerCase();
      if (i[f] !== void 0) {
        const d = r.accessors[t.attributes[f]], h = j[d.componentType];
        c[u] = h.name, a[u] = d.normalized === !0;
      }
    }
    return e.getDependency("bufferView", s).then(function(f) {
      return new Promise(function(u, d) {
        n.decodeDracoFile(f, function(h) {
          for (const m in h.attributes) {
            const g = h.attributes[m], p = a[m];
            p !== void 0 && (g.normalized = p);
          }
          u(h);
        }, o, c, O, d);
      });
    });
  }
}
class Zt {
  constructor() {
    this.name = E.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(t, e) {
    return (e.texCoord === void 0 || e.texCoord === t.channel) && e.offset === void 0 && e.rotation === void 0 && e.scale === void 0 || (t = t.clone(), e.texCoord !== void 0 && (t.channel = e.texCoord), e.offset !== void 0 && t.offset.fromArray(e.offset), e.rotation !== void 0 && (t.rotation = e.rotation), e.scale !== void 0 && t.repeat.fromArray(e.scale), t.needsUpdate = !0), t;
  }
}
class en {
  constructor() {
    this.name = E.KHR_MESH_QUANTIZATION;
  }
}
class _e extends pt {
  constructor(t, e, r, n) {
    super(t, e, r, n);
  }
  copySampleValue_(t) {
    const e = this.resultBuffer, r = this.sampleValues, n = this.valueSize, s = t * n * 3 + n;
    for (let i = 0; i !== n; i++)
      e[i] = r[s + i];
    return e;
  }
  interpolate_(t, e, r, n) {
    const s = this.resultBuffer, i = this.sampleValues, o = this.valueSize, a = o * 2, c = o * 3, f = n - e, u = (r - e) / f, d = u * u, h = d * u, m = t * c, g = m - c, p = -2 * h + 3 * d, T = h - d, x = 1 - p, R = T - d + u;
    for (let A = 0; A !== o; A++) {
      const y = i[g + A + o], b = i[g + A + a] * f, w = i[m + A + o], D = i[m + A] * f;
      s[A] = x * y + R * b + p * w + T * D;
    }
    return s;
  }
}
const tn = new Ee();
class nn extends _e {
  interpolate_(t, e, r, n) {
    const s = super.interpolate_(t, e, r, n);
    return tn.fromArray(s).normalize().toArray(s), s;
  }
}
const _ = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6
}, j = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
}, me = {
  9728: ye,
  9729: W,
  9984: qe,
  9985: We,
  9986: Xe,
  9987: Me
}, ge = {
  33071: se,
  33648: Ye,
  10497: ne
}, J = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16
}, re = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
}, v = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
}, sn = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: we,
  STEP: ft
}, Z = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function rn(l) {
  return l.DefaultMaterial === void 0 && (l.DefaultMaterial = new Y({
    color: 16777215,
    emissive: 0,
    metalness: 1,
    roughness: 1,
    transparent: !1,
    depthTest: !0,
    side: ht
  })), l.DefaultMaterial;
}
function F(l, t, e) {
  for (const r in e.extensions)
    l[r] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[r] = e.extensions[r]);
}
function N(l, t) {
  t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(l.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function on(l, t, e) {
  let r = !1, n = !1, s = !1;
  for (let c = 0, f = t.length; c < f; c++) {
    const u = t[c];
    if (u.POSITION !== void 0 && (r = !0), u.NORMAL !== void 0 && (n = !0), u.COLOR_0 !== void 0 && (s = !0), r && n && s) break;
  }
  if (!r && !n && !s) return Promise.resolve(l);
  const i = [], o = [], a = [];
  for (let c = 0, f = t.length; c < f; c++) {
    const u = t[c];
    if (r) {
      const d = u.POSITION !== void 0 ? e.getDependency("accessor", u.POSITION) : l.attributes.position;
      i.push(d);
    }
    if (n) {
      const d = u.NORMAL !== void 0 ? e.getDependency("accessor", u.NORMAL) : l.attributes.normal;
      o.push(d);
    }
    if (s) {
      const d = u.COLOR_0 !== void 0 ? e.getDependency("accessor", u.COLOR_0) : l.attributes.color;
      a.push(d);
    }
  }
  return Promise.all([
    Promise.all(i),
    Promise.all(o),
    Promise.all(a)
  ]).then(function(c) {
    const f = c[0], u = c[1], d = c[2];
    return r && (l.morphAttributes.position = f), n && (l.morphAttributes.normal = u), s && (l.morphAttributes.color = d), l.morphTargetsRelative = !0, l;
  });
}
function an(l, t) {
  if (l.updateMorphTargets(), t.weights !== void 0)
    for (let e = 0, r = t.weights.length; e < r; e++)
      l.morphTargetInfluences[e] = t.weights[e];
  if (t.extras && Array.isArray(t.extras.targetNames)) {
    const e = t.extras.targetNames;
    if (l.morphTargetInfluences.length === e.length) {
      l.morphTargetDictionary = {};
      for (let r = 0, n = e.length; r < n; r++)
        l.morphTargetDictionary[e[r]] = r;
    } else
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
  }
}
function cn(l) {
  let t;
  const e = l.extensions && l.extensions[E.KHR_DRACO_MESH_COMPRESSION];
  if (e ? t = "draco:" + e.bufferView + ":" + e.indices + ":" + ee(e.attributes) : t = l.indices + ":" + ee(l.attributes) + ":" + l.mode, l.targets !== void 0)
    for (let r = 0, n = l.targets.length; r < n; r++)
      t += ":" + ee(l.targets[r]);
  return t;
}
function ee(l) {
  let t = "";
  const e = Object.keys(l).sort();
  for (let r = 0, n = e.length; r < n; r++)
    t += e[r] + ":" + l[e[r]] + ";";
  return t;
}
function ie(l) {
  switch (l) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function ln(l) {
  return l.search(/\.jpe?g($|\?)/i) > 0 || l.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : l.search(/\.webp($|\?)/i) > 0 || l.search(/^data\:image\/webp/) === 0 ? "image/webp" : l.search(/\.ktx2($|\?)/i) > 0 || l.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
const un = new q();
class fn {
  constructor(t = {}, e = {}) {
    this.json = t, this.extensions = {}, this.plugins = {}, this.options = e, this.cache = new Ot(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = { refs: {}, uses: {} }, this.cameraCache = { refs: {}, uses: {} }, this.lightCache = { refs: {}, uses: {} }, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
    let r = !1, n = -1, s = !1, i = -1;
    if (typeof navigator < "u") {
      const o = navigator.userAgent;
      r = /^((?!chrome|android).)*safari/i.test(o) === !0;
      const a = o.match(/Version\/(\d+)/);
      n = r && a ? parseInt(a[1], 10) : -1, s = o.indexOf("Firefox") > -1, i = s ? o.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    typeof createImageBitmap > "u" || r && n < 17 || s && i < 98 ? this.textureLoader = new Ke(this.options.manager) : this.textureLoader = new Ve(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new xe(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
  }
  setExtensions(t) {
    this.extensions = t;
  }
  setPlugins(t) {
    this.plugins = t;
  }
  parse(t, e) {
    const r = this, n = this.json, s = this.extensions;
    this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(i) {
      return i._markDefs && i._markDefs();
    }), Promise.all(this._invokeAll(function(i) {
      return i.beforeRoot && i.beforeRoot();
    })).then(function() {
      return Promise.all([
        r.getDependencies("scene"),
        r.getDependencies("animation"),
        r.getDependencies("camera")
      ]);
    }).then(function(i) {
      const o = {
        scene: i[0][n.scene || 0],
        scenes: i[0],
        animations: i[1],
        cameras: i[2],
        asset: n.asset,
        parser: r,
        userData: {}
      };
      return F(s, o, n), N(o, n), Promise.all(r._invokeAll(function(a) {
        return a.afterRoot && a.afterRoot(o);
      })).then(function() {
        for (const a of o.scenes)
          a.updateMatrixWorld();
        t(o);
      });
    }).catch(e);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   *
   * @private
   */
  _markDefs() {
    const t = this.json.nodes || [], e = this.json.skins || [], r = this.json.meshes || [];
    for (let n = 0, s = e.length; n < s; n++) {
      const i = e[n].joints;
      for (let o = 0, a = i.length; o < a; o++)
        t[i[o]].isBone = !0;
    }
    for (let n = 0, s = t.length; n < s; n++) {
      const i = t[n];
      i.mesh !== void 0 && (this._addNodeRef(this.meshCache, i.mesh), i.skin !== void 0 && (r[i.mesh].isSkinnedMesh = !0)), i.camera !== void 0 && this._addNodeRef(this.cameraCache, i.camera);
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   *
   * @private
   * @param {Object} cache
   * @param {Object3D} index
   */
  _addNodeRef(t, e) {
    e !== void 0 && (t.refs[e] === void 0 && (t.refs[e] = t.uses[e] = 0), t.refs[e]++);
  }
  /**
   * Returns a reference to a shared resource, cloning it if necessary.
   *
   * @private
   * @param {Object} cache
   * @param {number} index
   * @param {Object} object
   * @return {Object}
   */
  _getNodeRef(t, e, r) {
    if (t.refs[e] <= 1) return r;
    const n = r.clone(), s = (i, o) => {
      const a = this.associations.get(i);
      a != null && this.associations.set(o, a);
      for (const [c, f] of i.children.entries())
        s(f, o.children[c]);
    };
    return s(r, n), n.name += "_instance_" + t.uses[e]++, n;
  }
  _invokeOne(t) {
    const e = Object.values(this.plugins);
    e.push(this);
    for (let r = 0; r < e.length; r++) {
      const n = t(e[r]);
      if (n) return n;
    }
    return null;
  }
  _invokeAll(t) {
    const e = Object.values(this.plugins);
    e.unshift(this);
    const r = [];
    for (let n = 0; n < e.length; n++) {
      const s = t(e[n]);
      s && r.push(s);
    }
    return r;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(t, e) {
    const r = t + ":" + e;
    let n = this.cache.get(r);
    if (!n) {
      switch (t) {
        case "scene":
          n = this.loadScene(e);
          break;
        case "node":
          n = this._invokeOne(function(s) {
            return s.loadNode && s.loadNode(e);
          });
          break;
        case "mesh":
          n = this._invokeOne(function(s) {
            return s.loadMesh && s.loadMesh(e);
          });
          break;
        case "accessor":
          n = this.loadAccessor(e);
          break;
        case "bufferView":
          n = this._invokeOne(function(s) {
            return s.loadBufferView && s.loadBufferView(e);
          });
          break;
        case "buffer":
          n = this.loadBuffer(e);
          break;
        case "material":
          n = this._invokeOne(function(s) {
            return s.loadMaterial && s.loadMaterial(e);
          });
          break;
        case "texture":
          n = this._invokeOne(function(s) {
            return s.loadTexture && s.loadTexture(e);
          });
          break;
        case "skin":
          n = this.loadSkin(e);
          break;
        case "animation":
          n = this._invokeOne(function(s) {
            return s.loadAnimation && s.loadAnimation(e);
          });
          break;
        case "camera":
          n = this.loadCamera(e);
          break;
        default:
          if (n = this._invokeOne(function(s) {
            return s != this && s.getDependency && s.getDependency(t, e);
          }), !n)
            throw new Error("Unknown type: " + t);
          break;
      }
      this.cache.add(r, n);
    }
    return n;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(t) {
    let e = this.cache.get(t);
    if (!e) {
      const r = this, n = this.json[t + (t === "mesh" ? "es" : "s")] || [];
      e = Promise.all(n.map(function(s, i) {
        return r.getDependency(t, i);
      })), this.cache.add(t, e);
    }
    return e;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(t) {
    const e = this.json.buffers[t], r = this.fileLoader;
    if (e.type && e.type !== "arraybuffer")
      throw new Error("THREE.GLTFLoader: " + e.type + " buffer type is not supported.");
    if (e.uri === void 0 && t === 0)
      return Promise.resolve(this.extensions[E.KHR_BINARY_GLTF].body);
    const n = this.options;
    return new Promise(function(s, i) {
      r.load(z.resolveURL(e.uri, n.path), s, void 0, function() {
        i(new Error('THREE.GLTFLoader: Failed to load buffer "' + e.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(t) {
    const e = this.json.bufferViews[t];
    return this.getDependency("buffer", e.buffer).then(function(r) {
      const n = e.byteLength || 0, s = e.byteOffset || 0;
      return r.slice(s, s + n);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   *
   * @private
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(t) {
    const e = this, r = this.json, n = this.json.accessors[t];
    if (n.bufferView === void 0 && n.sparse === void 0) {
      const i = J[n.type], o = j[n.componentType], a = n.normalized === !0, c = new o(n.count * i);
      return Promise.resolve(new P(c, i, a));
    }
    const s = [];
    return n.bufferView !== void 0 ? s.push(this.getDependency("bufferView", n.bufferView)) : s.push(null), n.sparse !== void 0 && (s.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), s.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(s).then(function(i) {
      const o = i[0], a = J[n.type], c = j[n.componentType], f = c.BYTES_PER_ELEMENT, u = f * a, d = n.byteOffset || 0, h = n.bufferView !== void 0 ? r.bufferViews[n.bufferView].byteStride : void 0, m = n.normalized === !0;
      let g, p;
      if (h && h !== u) {
        const T = Math.floor(d / h), x = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + T + ":" + n.count;
        let R = e.cache.get(x);
        R || (g = new c(o, T * h, n.count * h / f), R = new ze(g, h / f), e.cache.add(x, R)), p = new dt(R, a, d % h / f, m);
      } else
        o === null ? g = new c(n.count * a) : g = new c(o, d, n.count * a), p = new P(g, a, m);
      if (n.sparse !== void 0) {
        const T = J.SCALAR, x = j[n.sparse.indices.componentType], R = n.sparse.indices.byteOffset || 0, A = n.sparse.values.byteOffset || 0, y = new x(i[1], R, n.sparse.count * T), b = new c(i[2], A, n.sparse.count * a);
        o !== null && (p = new P(p.array.slice(), p.itemSize, p.normalized)), p.normalized = !1;
        for (let w = 0, D = y.length; w < D; w++) {
          const C = y[w];
          if (p.setX(C, b[w * a]), a >= 2 && p.setY(C, b[w * a + 1]), a >= 3 && p.setZ(C, b[w * a + 2]), a >= 4 && p.setW(C, b[w * a + 3]), a >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        p.normalized = m;
      }
      return p;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   *
   * @private
   * @param {number} textureIndex
   * @return {Promise<?Texture>}
   */
  loadTexture(t) {
    const e = this.json, r = this.options, s = e.textures[t].source, i = e.images[s];
    let o = this.textureLoader;
    if (i.uri) {
      const a = r.manager.getHandler(i.uri);
      a !== null && (o = a);
    }
    return this.loadTextureImage(t, s, o);
  }
  loadTextureImage(t, e, r) {
    const n = this, s = this.json, i = s.textures[t], o = s.images[e], a = (o.uri || o.bufferView) + ":" + i.sampler;
    if (this.textureCache[a])
      return this.textureCache[a];
    const c = this.loadImageSource(e, r).then(function(f) {
      f.flipY = !1, f.name = i.name || o.name || "", f.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === !1 && (f.name = o.uri);
      const d = (s.samplers || {})[i.sampler] || {};
      return f.magFilter = me[d.magFilter] || W, f.minFilter = me[d.minFilter] || Me, f.wrapS = ge[d.wrapS] || ne, f.wrapT = ge[d.wrapT] || ne, f.generateMipmaps = !f.isCompressedTexture && f.minFilter !== ye && f.minFilter !== W, n.associations.set(f, { textures: t }), f;
    }).catch(function() {
      return null;
    });
    return this.textureCache[a] = c, c;
  }
  loadImageSource(t, e) {
    const r = this, n = this.json, s = this.options;
    if (this.sourceCache[t] !== void 0)
      return this.sourceCache[t].then((u) => u.clone());
    const i = n.images[t], o = self.URL || self.webkitURL;
    let a = i.uri || "", c = !1;
    if (i.bufferView !== void 0)
      a = r.getDependency("bufferView", i.bufferView).then(function(u) {
        c = !0;
        const d = new Blob([u], { type: i.mimeType });
        return a = o.createObjectURL(d), a;
      });
    else if (i.uri === void 0)
      throw new Error("THREE.GLTFLoader: Image " + t + " is missing URI and bufferView");
    const f = Promise.resolve(a).then(function(u) {
      return new Promise(function(d, h) {
        let m = d;
        e.isImageBitmapLoader === !0 && (m = function(g) {
          const p = new ce(g);
          p.needsUpdate = !0, d(p);
        }), e.load(z.resolveURL(u, s.path), m, void 0, h);
      });
    }).then(function(u) {
      return c === !0 && o.revokeObjectURL(a), N(u, i), u.userData.mimeType = i.mimeType || ln(i.uri), u;
    }).catch(function(u) {
      throw console.error("THREE.GLTFLoader: Couldn't load texture", a), u;
    });
    return this.sourceCache[t] = f, f;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   *
   * @private
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @param {string} [colorSpace]
   * @return {Promise<Texture>}
   */
  assignTexture(t, e, r, n) {
    const s = this;
    return this.getDependency("texture", r.index).then(function(i) {
      if (!i) return null;
      if (r.texCoord !== void 0 && r.texCoord > 0 && (i = i.clone(), i.channel = r.texCoord), s.extensions[E.KHR_TEXTURE_TRANSFORM]) {
        const o = r.extensions !== void 0 ? r.extensions[E.KHR_TEXTURE_TRANSFORM] : void 0;
        if (o) {
          const a = s.associations.get(i);
          i = s.extensions[E.KHR_TEXTURE_TRANSFORM].extendTexture(i, o), s.associations.set(i, a);
        }
      }
      return n !== void 0 && (i.colorSpace = n), t[e] = i, i;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   *
   * @private
   * @param {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(t) {
    const e = t.geometry;
    let r = t.material;
    const n = e.attributes.tangent === void 0, s = e.attributes.color !== void 0, i = e.attributes.normal === void 0;
    if (t.isPoints) {
      const o = "PointsMaterial:" + r.uuid;
      let a = this.cache.get(o);
      a || (a = new Qe(), Q.prototype.copy.call(a, r), a.color.copy(r.color), a.map = r.map, a.sizeAttenuation = !1, this.cache.add(o, a)), r = a;
    } else if (t.isLine) {
      const o = "LineBasicMaterial:" + r.uuid;
      let a = this.cache.get(o);
      a || (a = new $e(), Q.prototype.copy.call(a, r), a.color.copy(r.color), a.map = r.map, this.cache.add(o, a)), r = a;
    }
    if (n || s || i) {
      let o = "ClonedMaterial:" + r.uuid + ":";
      n && (o += "derivative-tangents:"), s && (o += "vertex-colors:"), i && (o += "flat-shading:");
      let a = this.cache.get(o);
      a || (a = r.clone(), s && (a.vertexColors = !0), i && (a.flatShading = !0), n && (a.normalScale && (a.normalScale.y *= -1), a.clearcoatNormalScale && (a.clearcoatNormalScale.y *= -1)), this.cache.add(o, a), this.associations.set(a, this.associations.get(r))), r = a;
    }
    t.material = r;
  }
  getMaterialType() {
    return Y;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   *
   * @private
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(t) {
    const e = this, r = this.json, n = this.extensions, s = r.materials[t];
    let i;
    const o = {}, a = s.extensions || {}, c = [];
    if (a[E.KHR_MATERIALS_UNLIT]) {
      const u = n[E.KHR_MATERIALS_UNLIT];
      i = u.getMaterialType(), c.push(u.extendParams(o, s, e));
    } else {
      const u = s.pbrMetallicRoughness || {};
      if (o.color = new L(1, 1, 1), o.opacity = 1, Array.isArray(u.baseColorFactor)) {
        const d = u.baseColorFactor;
        o.color.setRGB(d[0], d[1], d[2], O), o.opacity = d[3];
      }
      u.baseColorTexture !== void 0 && c.push(e.assignTexture(o, "map", u.baseColorTexture, X)), o.metalness = u.metallicFactor !== void 0 ? u.metallicFactor : 1, o.roughness = u.roughnessFactor !== void 0 ? u.roughnessFactor : 1, u.metallicRoughnessTexture !== void 0 && (c.push(e.assignTexture(o, "metalnessMap", u.metallicRoughnessTexture)), c.push(e.assignTexture(o, "roughnessMap", u.metallicRoughnessTexture))), i = this._invokeOne(function(d) {
        return d.getMaterialType && d.getMaterialType(t);
      }), c.push(Promise.all(this._invokeAll(function(d) {
        return d.extendMaterialParams && d.extendMaterialParams(t, o);
      })));
    }
    s.doubleSided === !0 && (o.side = Se);
    const f = s.alphaMode || Z.OPAQUE;
    if (f === Z.BLEND ? (o.transparent = !0, o.depthWrite = !1) : (o.transparent = !1, f === Z.MASK && (o.alphaTest = s.alphaCutoff !== void 0 ? s.alphaCutoff : 0.5)), s.normalTexture !== void 0 && i !== K && (c.push(e.assignTexture(o, "normalMap", s.normalTexture)), o.normalScale = new Re(1, 1), s.normalTexture.scale !== void 0)) {
      const u = s.normalTexture.scale;
      o.normalScale.set(u, u);
    }
    if (s.occlusionTexture !== void 0 && i !== K && (c.push(e.assignTexture(o, "aoMap", s.occlusionTexture)), s.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = s.occlusionTexture.strength)), s.emissiveFactor !== void 0 && i !== K) {
      const u = s.emissiveFactor;
      o.emissive = new L().setRGB(u[0], u[1], u[2], O);
    }
    return s.emissiveTexture !== void 0 && i !== K && c.push(e.assignTexture(o, "emissiveMap", s.emissiveTexture, X)), Promise.all(c).then(function() {
      const u = new i(o);
      return s.name && (u.name = s.name), N(u, s), e.associations.set(u, { materials: t }), s.extensions && F(n, u, s), u;
    });
  }
  /**
   * When Object3D instances are targeted by animation, they need unique names.
   *
   * @private
   * @param {string} originalName
   * @return {string}
   */
  createUniqueName(t) {
    const e = Je.sanitizeNodeName(t || "");
    return e in this.nodeNamesUsed ? e + "_" + ++this.nodeNamesUsed[e] : (this.nodeNamesUsed[e] = 0, e);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @private
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(t) {
    const e = this, r = this.extensions, n = this.primitiveCache;
    function s(o) {
      return r[E.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o, e).then(function(a) {
        return Te(a, o, e);
      });
    }
    const i = [];
    for (let o = 0, a = t.length; o < a; o++) {
      const c = t[o], f = cn(c), u = n[f];
      if (u)
        i.push(u.promise);
      else {
        let d;
        c.extensions && c.extensions[E.KHR_DRACO_MESH_COMPRESSION] ? d = s(c) : d = Te(new oe(), c, e), n[f] = { primitive: c, promise: d }, i.push(d);
      }
    }
    return Promise.all(i);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   *
   * @private
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh|Line|Points>}
   */
  loadMesh(t) {
    const e = this, r = this.json, n = this.extensions, s = r.meshes[t], i = s.primitives, o = [];
    for (let a = 0, c = i.length; a < c; a++) {
      const f = i[a].material === void 0 ? rn(this.cache) : this.getDependency("material", i[a].material);
      o.push(f);
    }
    return o.push(e.loadGeometries(i)), Promise.all(o).then(function(a) {
      const c = a.slice(0, a.length - 1), f = a[a.length - 1], u = [];
      for (let h = 0, m = f.length; h < m; h++) {
        const g = f[h], p = i[h];
        let T;
        const x = c[h];
        if (p.mode === _.TRIANGLES || p.mode === _.TRIANGLE_STRIP || p.mode === _.TRIANGLE_FAN || p.mode === void 0)
          T = s.isSkinnedMesh === !0 ? new Ze(g, x) : new et(g, x), T.isSkinnedMesh === !0 && T.normalizeSkinWeights(), p.mode === _.TRIANGLE_STRIP ? T.geometry = ae(T.geometry, Tt) : p.mode === _.TRIANGLE_FAN && (T.geometry = ae(T.geometry, xt));
        else if (p.mode === _.LINES)
          T = new tt(g, x);
        else if (p.mode === _.LINE_STRIP)
          T = new nt(g, x);
        else if (p.mode === _.LINE_LOOP)
          T = new st(g, x);
        else if (p.mode === _.POINTS)
          T = new rt(g, x);
        else
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + p.mode);
        Object.keys(T.geometry.morphAttributes).length > 0 && an(T, s), T.name = e.createUniqueName(s.name || "mesh_" + t), N(T, s), p.extensions && F(n, T, p), e.assignFinalMaterial(T), u.push(T);
      }
      for (let h = 0, m = u.length; h < m; h++)
        e.associations.set(u[h], {
          meshes: t,
          primitives: h
        });
      if (u.length === 1)
        return s.extensions && F(n, u[0], s), u[0];
      const d = new $();
      s.extensions && F(n, d, s), e.associations.set(d, { meshes: t });
      for (let h = 0, m = u.length; h < m; h++)
        d.add(u[h]);
      return d;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   *
   * @private
   * @param {number} cameraIndex
   * @return {Promise<Camera>|undefined}
   */
  loadCamera(t) {
    let e;
    const r = this.json.cameras[t], n = r[r.type];
    if (!n) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    return r.type === "perspective" ? e = new it(ot.radToDeg(n.yfov), n.aspectRatio || 1, n.znear || 1, n.zfar || 2e6) : r.type === "orthographic" && (e = new at(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), r.name && (e.name = this.createUniqueName(r.name)), N(e, r), Promise.resolve(e);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   *
   * @private
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(t) {
    const e = this.json.skins[t], r = [];
    for (let n = 0, s = e.joints.length; n < s; n++)
      r.push(this._loadNodeShallow(e.joints[n]));
    return e.inverseBindMatrices !== void 0 ? r.push(this.getDependency("accessor", e.inverseBindMatrices)) : r.push(null), Promise.all(r).then(function(n) {
      const s = n.pop(), i = n, o = [], a = [];
      for (let c = 0, f = i.length; c < f; c++) {
        const u = i[c];
        if (u) {
          o.push(u);
          const d = new q();
          s !== null && d.fromArray(s.array, c * 16), a.push(d);
        } else
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', e.joints[c]);
      }
      return new ct(o, a);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   *
   * @private
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(t) {
    const e = this.json, r = this, n = e.animations[t], s = n.name ? n.name : "animation_" + t, i = [], o = [], a = [], c = [], f = [];
    for (let u = 0, d = n.channels.length; u < d; u++) {
      const h = n.channels[u], m = n.samplers[h.sampler], g = h.target, p = g.node, T = n.parameters !== void 0 ? n.parameters[m.input] : m.input, x = n.parameters !== void 0 ? n.parameters[m.output] : m.output;
      g.node !== void 0 && (i.push(this.getDependency("node", p)), o.push(this.getDependency("accessor", T)), a.push(this.getDependency("accessor", x)), c.push(m), f.push(g));
    }
    return Promise.all([
      Promise.all(i),
      Promise.all(o),
      Promise.all(a),
      Promise.all(c),
      Promise.all(f)
    ]).then(function(u) {
      const d = u[0], h = u[1], m = u[2], g = u[3], p = u[4], T = [];
      for (let R = 0, A = d.length; R < A; R++) {
        const y = d[R], b = h[R], w = m[R], D = g[R], C = p[R];
        if (y === void 0) continue;
        y.updateMatrix && y.updateMatrix();
        const k = r._createAnimationTracks(y, b, w, D, C);
        if (k)
          for (let H = 0; H < k.length; H++)
            T.push(k[H]);
      }
      const x = new lt(s, void 0, T);
      return N(x, n), x;
    });
  }
  createNodeMesh(t) {
    const e = this.json, r = this, n = e.nodes[t];
    return n.mesh === void 0 ? null : r.getDependency("mesh", n.mesh).then(function(s) {
      const i = r._getNodeRef(r.meshCache, n.mesh, s);
      return n.weights !== void 0 && i.traverse(function(o) {
        if (o.isMesh)
          for (let a = 0, c = n.weights.length; a < c; a++)
            o.morphTargetInfluences[a] = n.weights[a];
      }), i;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   *
   * @private
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(t) {
    const e = this.json, r = this, n = e.nodes[t], s = r._loadNodeShallow(t), i = [], o = n.children || [];
    for (let c = 0, f = o.length; c < f; c++)
      i.push(r.getDependency("node", o[c]));
    const a = n.skin === void 0 ? Promise.resolve(null) : r.getDependency("skin", n.skin);
    return Promise.all([
      s,
      Promise.all(i),
      a
    ]).then(function(c) {
      const f = c[0], u = c[1], d = c[2];
      d !== null && f.traverse(function(h) {
        h.isSkinnedMesh && h.bind(d, un);
      });
      for (let h = 0, m = u.length; h < m; h++)
        f.add(u[h]);
      return f;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(t) {
    const e = this.json, r = this.extensions, n = this;
    if (this.nodeCache[t] !== void 0)
      return this.nodeCache[t];
    const s = e.nodes[t], i = s.name ? n.createUniqueName(s.name) : "", o = [], a = n._invokeOne(function(c) {
      return c.createNodeMesh && c.createNodeMesh(t);
    });
    return a && o.push(a), s.camera !== void 0 && o.push(n.getDependency("camera", s.camera).then(function(c) {
      return n._getNodeRef(n.cameraCache, s.camera, c);
    })), n._invokeAll(function(c) {
      return c.createNodeAttachment && c.createNodeAttachment(t);
    }).forEach(function(c) {
      o.push(c);
    }), this.nodeCache[t] = Promise.all(o).then(function(c) {
      let f;
      if (s.isBone === !0 ? f = new ut() : c.length > 1 ? f = new $() : c.length === 1 ? f = c[0] : f = new Ae(), f !== c[0])
        for (let u = 0, d = c.length; u < d; u++)
          f.add(c[u]);
      if (s.name && (f.userData.name = s.name, f.name = i), N(f, s), s.extensions && F(r, f, s), s.matrix !== void 0) {
        const u = new q();
        u.fromArray(s.matrix), f.applyMatrix4(u);
      } else
        s.translation !== void 0 && f.position.fromArray(s.translation), s.rotation !== void 0 && f.quaternion.fromArray(s.rotation), s.scale !== void 0 && f.scale.fromArray(s.scale);
      if (!n.associations.has(f))
        n.associations.set(f, {});
      else if (s.mesh !== void 0 && n.meshCache.refs[s.mesh] > 1) {
        const u = n.associations.get(f);
        n.associations.set(f, { ...u });
      }
      return n.associations.get(f).nodes = t, f;
    }), this.nodeCache[t];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   *
   * @private
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(t) {
    const e = this.extensions, r = this.json.scenes[t], n = this, s = new $();
    r.name && (s.name = n.createUniqueName(r.name)), N(s, r), r.extensions && F(e, s, r);
    const i = r.nodes || [], o = [];
    for (let a = 0, c = i.length; a < c; a++)
      o.push(n.getDependency("node", i[a]));
    return Promise.all(o).then(function(a) {
      for (let f = 0, u = a.length; f < u; f++)
        s.add(a[f]);
      const c = (f) => {
        const u = /* @__PURE__ */ new Map();
        for (const [d, h] of n.associations)
          (d instanceof Q || d instanceof ce) && u.set(d, h);
        return f.traverse((d) => {
          const h = n.associations.get(d);
          h != null && u.set(d, h);
        }), u;
      };
      return n.associations = c(s), s;
    });
  }
  _createAnimationTracks(t, e, r, n, s) {
    const i = [], o = t.name ? t.name : t.uuid, a = [];
    v[s.path] === v.weights ? t.traverse(function(d) {
      d.morphTargetInfluences && a.push(d.name ? d.name : d.uuid);
    }) : a.push(o);
    let c;
    switch (v[s.path]) {
      case v.weights:
        c = ue;
        break;
      case v.rotation:
        c = fe;
        break;
      case v.translation:
      case v.scale:
        c = le;
        break;
      default:
        switch (r.itemSize) {
          case 1:
            c = ue;
            break;
          case 2:
          case 3:
          default:
            c = le;
            break;
        }
        break;
    }
    const f = n.interpolation !== void 0 ? sn[n.interpolation] : we, u = this._getArrayFromAccessor(r);
    for (let d = 0, h = a.length; d < h; d++) {
      const m = new c(
        a[d] + "." + v[s.path],
        e.array,
        u,
        f
      );
      n.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(m), i.push(m);
    }
    return i;
  }
  _getArrayFromAccessor(t) {
    let e = t.array;
    if (t.normalized) {
      const r = ie(e.constructor), n = new Float32Array(e.length);
      for (let s = 0, i = e.length; s < i; s++)
        n[s] = e[s] * r;
      e = n;
    }
    return e;
  }
  _createCubicSplineTrackInterpolant(t) {
    t.createInterpolant = function(r) {
      const n = this instanceof fe ? nn : _e;
      return new n(this.times, this.values, this.getValueSize() / 3, r);
    }, t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
  }
}
function dn(l, t, e) {
  const r = t.attributes, n = new mt();
  if (r.POSITION !== void 0) {
    const o = e.json.accessors[r.POSITION], a = o.min, c = o.max;
    if (a !== void 0 && c !== void 0) {
      if (n.set(
        new U(a[0], a[1], a[2]),
        new U(c[0], c[1], c[2])
      ), o.normalized) {
        const f = ie(j[o.componentType]);
        n.min.multiplyScalar(f), n.max.multiplyScalar(f);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else
    return;
  const s = t.targets;
  if (s !== void 0) {
    const o = new U(), a = new U();
    for (let c = 0, f = s.length; c < f; c++) {
      const u = s[c];
      if (u.POSITION !== void 0) {
        const d = e.json.accessors[u.POSITION], h = d.min, m = d.max;
        if (h !== void 0 && m !== void 0) {
          if (a.setX(Math.max(Math.abs(h[0]), Math.abs(m[0]))), a.setY(Math.max(Math.abs(h[1]), Math.abs(m[1]))), a.setZ(Math.max(Math.abs(h[2]), Math.abs(m[2]))), d.normalized) {
            const g = ie(j[d.componentType]);
            a.multiplyScalar(g);
          }
          o.max(a);
        } else
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      }
    }
    n.expandByVector(o);
  }
  l.boundingBox = n;
  const i = new gt();
  n.getCenter(i.center), i.radius = n.min.distanceTo(n.max) / 2, l.boundingSphere = i;
}
function Te(l, t, e) {
  const r = t.attributes, n = [];
  function s(i, o) {
    return e.getDependency("accessor", i).then(function(a) {
      l.setAttribute(o, a);
    });
  }
  for (const i in r) {
    const o = re[i] || i.toLowerCase();
    o in l.attributes || n.push(s(r[i], o));
  }
  if (t.indices !== void 0 && !l.index) {
    const i = e.getDependency("accessor", t.indices).then(function(o) {
      l.setIndex(o);
    });
    n.push(i);
  }
  return de.workingColorSpace !== O && "COLOR_0" in r && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${de.workingColorSpace}" not supported.`), N(l, t), dn(l, t, e), Promise.all(n).then(function() {
    return t.targets !== void 0 ? on(l, t.targets, e) : l;
  });
}
function hn(l, t, e) {
  const r = Math.round(t / l.metersPerSample + (l.resX - 1) / 2), n = Math.round(e / l.metersPerSample + (l.resY - 1) / 2), s = Math.max(0, Math.min(l.resX - 1, r)), i = Math.max(0, Math.min(l.resY - 1, n));
  return l.height[i * l.resX + s];
}
function Le(l, t) {
  return t.anchorElevMeters ?? hn(l, 0, 0);
}
function pn(l, t = {}) {
  const e = Math.max(1, Math.floor(t.stride ?? 1)), r = t.exaggeration ?? 1, n = Le(l, t), s = Math.floor((l.resX - 1) / e) + 1, i = Math.floor((l.resY - 1) / e) + 1, o = (l.resX - 1) / 2, a = (l.resY - 1) / 2, c = new Float32Array(s * i * 3), f = new Float32Array(s * i * 2);
  for (let m = 0; m < i; m += 1) {
    const g = m * e;
    for (let p = 0; p < s; p += 1) {
      const T = p * e, x = m * s + p, R = l.height[g * l.resX + T];
      c[x * 3] = (T - o) * l.metersPerSample, c[x * 3 + 1] = (R - n) * r, c[x * 3 + 2] = -(g - a) * l.metersPerSample, f[x * 2] = T / (l.resX - 1), f[x * 2 + 1] = g / (l.resY - 1);
    }
  }
  const u = new Uint32Array((s - 1) * (i - 1) * 6);
  let d = 0;
  for (let m = 0; m < i - 1; m += 1)
    for (let g = 0; g < s - 1; g += 1) {
      const p = m * s + g, T = p + 1, x = p + s, R = x + 1;
      u[d++] = p, u[d++] = T, u[d++] = x, u[d++] = T, u[d++] = R, u[d++] = x;
    }
  const h = new oe();
  return h.setAttribute("position", new P(c, 3)), h.setAttribute("uv", new P(f, 2)), h.setIndex(new P(u, 1)), h.computeVertexNormals(), h;
}
function mn(l, t, e, r = {}) {
  const n = r.exaggeration ?? 1, s = Le(l, r), i = l.metersPerSample, o = t / i + (l.resX - 1) / 2, a = (l.resY - 1) / 2 - e / i, c = Math.max(0, Math.min(l.resX - 1, Math.floor(o))), f = Math.max(0, Math.min(l.resY - 1, Math.floor(a))), u = Math.min(l.resX - 1, c + 1), d = Math.min(l.resY - 1, f + 1), h = Math.max(0, Math.min(1, o - c)), m = Math.max(0, Math.min(1, a - f)), g = l.height, p = l.resX, T = g[f * p + c], x = g[f * p + u], R = g[d * p + c], A = g[d * p + u], y = T + (x - T) * h, b = R + (A - R) * h;
  return (y + (b - y) * m - s) * n;
}
const V = {
  grass: "#4d7c0f",
  rock: "#78716c",
  sand: "#d4a373",
  road: "#404040"
};
function gn(l) {
  const t = new Uint8Array(l.splat.length);
  t.set(l.splat);
  const e = new Rt(
    t,
    l.resX,
    l.resY,
    Et,
    At
  );
  return e.magFilter = W, e.minFilter = W, e.wrapS = se, e.wrapT = se, e.needsUpdate = !0, e;
}
function Tn(l) {
  const t = gn(l), e = new Y({
    color: 16777215,
    roughness: 1,
    metalness: 0
  });
  e.defines = { ...e.defines ?? {}, USE_UV: "" };
  const r = new L(V.grass), n = new L(V.rock), s = new L(V.sand), i = new L(V.road);
  return e.onBeforeCompile = (o) => {
    o.uniforms.uSplat = { value: t }, o.uniforms.uSplatGrass = { value: r }, o.uniforms.uSplatRock = { value: n }, o.uniforms.uSplatSand = { value: s }, o.uniforms.uSplatRoad = { value: i }, o.fragmentShader = o.fragmentShader.replace(
      "#include <common>",
      `#include <common>
uniform sampler2D uSplat;
uniform vec3 uSplatGrass;
uniform vec3 uSplatRock;
uniform vec3 uSplatSand;
uniform vec3 uSplatRoad;`
    ).replace(
      "#include <map_fragment>",
      `#include <map_fragment>
{
  vec4 splatW = texture2D(uSplat, vUv);
  float splatSum = splatW.r + splatW.g + splatW.b + splatW.a;
  vec3 splatColor = splatSum > 0.0001
    ? (uSplatGrass * splatW.r + uSplatRock * splatW.g + uSplatSand * splatW.b + uSplatRoad * splatW.a) / splatSum
    : uSplatGrass;
  diffuseColor.rgb *= splatColor;
}`
    );
  }, {
    material: e,
    texture: t,
    syncSplat() {
      t.image.data.set(l.splat), t.needsUpdate = !0;
    },
    dispose() {
      t.dispose(), e.dispose();
    }
  };
}
function xn(l) {
  return {
    anchor: l.anchor,
    headingDegrees: 0,
    scale: 1,
    metersPerLocalUnit: 1
  };
}
function Rn(l, t, e) {
  return Oe(t, e, xn(l));
}
const En = 1.5, An = 30;
function Mn(l, t, e) {
  const r = Rn(l, e, t);
  return { x: r.x, z: r.z };
}
function yn(l, t) {
  if (l.length < 2) return l;
  const e = [l[0]];
  for (let r = 1; r < l.length; r += 1) {
    const n = l[r - 1], s = l[r], i = Math.hypot(s.x - n.x, s.z - n.z), o = Math.max(1, Math.ceil(i / t));
    for (let a = 1; a <= o; a += 1) {
      const c = a / o;
      e.push({ x: n.x + (s.x - n.x) * c, z: n.z + (s.z - n.z) * c });
    }
  }
  return e;
}
function Sn(l, t, e = {}) {
  if (!t || t.edges.length === 0) return null;
  const r = e.lift ?? 0.08, n = e.defaultWidthMeters ?? 4, s = Math.max(l.metersPerSample, 2), i = (f, u) => mn(l, f, u, e) + r, o = [], a = [];
  for (const f of t.edges) {
    const u = f.geometry?.coordinates;
    if (!Array.isArray(u) || u.length < 2) continue;
    const d = Math.min(
      An,
      Math.max(En, f.widthMeters ?? n)
    ) / 2, h = yn(
      u.map(([g, p]) => Mn(l, g, p)),
      s
    );
    if (h.length < 2) continue;
    const m = o.length / 3;
    for (let g = 0; g < h.length; g += 1) {
      const p = h[Math.max(0, g - 1)], T = h[Math.min(h.length - 1, g + 1)];
      let x = T.x - p.x, R = T.z - p.z;
      const A = Math.hypot(x, R) || 1;
      x /= A, R /= A;
      const y = -R, b = x, w = h[g], D = w.x + y * d, C = w.z + b * d, k = w.x - y * d, H = w.z - b * d;
      o.push(D, i(D, C), C), o.push(k, i(k, H), H);
    }
    for (let g = 0; g < h.length - 1; g += 1) {
      const p = m + g * 2, T = p + 1, x = m + (g + 1) * 2, R = x + 1;
      a.push(p, x, T), a.push(T, x, R);
    }
  }
  if (o.length === 0) return null;
  const c = new oe();
  return c.setAttribute(
    "position",
    new P(new Float32Array(o), 3)
  ), c.setIndex(a), c.computeVertexNormals(), c;
}
function wn(l, t, e, r, n, s) {
  const i = new Float32Array(e * r).fill(s), o = n > 0 ? n : 1, a = Math.min(
    Math.floor(l.length / 3),
    Math.floor(t.length / 2)
  );
  for (let c = 0; c < a; c += 1) {
    const f = t[c * 2], u = t[c * 2 + 1];
    if (!Number.isFinite(f) || !Number.isFinite(u)) continue;
    const d = Math.round(f * (e - 1)), h = Math.round(u * (r - 1));
    if (d < 0 || d >= e || h < 0 || h >= r) continue;
    const m = l[c * 3 + 1];
    i[h * e + d] = m / o + s;
  }
  return i;
}
function Ne(l, t, e, r) {
  const n = new Uint8Array(l * t), s = (l - 1) / 2, i = (t - 1) / 2;
  for (let o = 0; o < t; o += 1)
    for (let a = 0; a < l; a += 1) {
      const c = (a - s) * e, f = (o - i) * e;
      Math.hypot(c, f) <= r && (n[o * l + a] = 255);
    }
  return n;
}
function Ie(l) {
  const t = new Uint8Array(l.length * 4);
  for (let e = 0; e < l.length; e += 1)
    t[e * 4] = 255;
  return t;
}
function bn(l) {
  if (!l || typeof l != "object") return 0;
  const t = l;
  if (typeof t.anchorElevMeters == "number" && Number.isFinite(t.anchorElevMeters))
    return t.anchorElevMeters;
  const e = t.anchor?.elevationMeters;
  return typeof e == "number" && Number.isFinite(e) ? e : 0;
}
function _n(l) {
  const { region: t, config: e, height: r, splat: n } = l, s = e.gridW, i = e.gridH, o = Ne(
    s,
    i,
    e.metersPerSample,
    t.radiusMeters
  );
  return {
    resX: s,
    resY: i,
    metersPerSample: e.metersPerSample,
    anchor: { lat: t.centerLat, lng: t.centerLng },
    headingDegrees: 0,
    height: r,
    baseHeight: r,
    mask: o,
    splat: n.length === s * i * 4 ? n : Ie(o)
  };
}
const Ce = 1.2;
function Ln(l) {
  const [t, e] = S.useState({
    published: null,
    loaded: !1
  });
  return S.useEffect(() => {
    let r = !0;
    return e({ published: null, loaded: !1 }), (l ? De.getPublishedLandscape(l).catch(() => null) : Promise.resolve(null)).then((s) => {
      r && e({ published: s ?? null, loaded: !0 });
    }), () => {
      r = !1;
    };
  }, [l]), t;
}
const te = {
  heightmap: null,
  status: "idle",
  exaggeration: Ce,
  anchorElevMeters: 0
};
function Nn(l) {
  let t = null, e = null;
  return l.traverse((r) => {
    if (t && e) return;
    const n = r;
    if (!n.isMesh || !n.geometry) return;
    const s = n.geometry.getAttribute("position"), i = n.geometry.getAttribute("uv");
    s && i && (t = s.array, e = i.array);
  }), { positions: t, uvs: e };
}
async function In(l, t, e) {
  const r = await (await fetch(l)).blob(), n = await createImageBitmap(r, {
    premultiplyAlpha: "none",
    colorSpaceConversion: "none"
  });
  try {
    const s = document.createElement("canvas");
    s.width = t, s.height = e;
    const i = s.getContext("2d", { willReadFrequently: !0 });
    if (!i) throw new Error("no 2d context for splat decode");
    i.drawImage(n, 0, 0, t, e);
    const o = i.getImageData(0, 0, t, e).data;
    return Uint8Array.from(o);
  } finally {
    n.close();
  }
}
function Cn(l) {
  const [t, e] = S.useState(te), r = l?.terrainGlbUrl ?? null, n = l?.splatmapUrl ?? null;
  return S.useEffect(() => {
    if (!l || !r) {
      e(te);
      return;
    }
    const s = l.heightmapConfig, i = l.region;
    if (!s?.gridW || !s?.gridH || !i) {
      e({ ...te, status: "error" });
      return;
    }
    const o = s.exaggeration && s.exaggeration > 0 ? s.exaggeration : Ce, a = bn(l.coordinateMeta);
    let c = !1;
    const f = [];
    e({ heightmap: null, status: "loading", exaggeration: o, anchorElevMeters: a });
    const u = async (d) => {
      const h = await Mt(d);
      return c ? (he(d), null) : (f.push(d), h);
    };
    return (async () => {
      try {
        const d = await u(r);
        if (c || !d) return;
        const h = await new Ct().loadAsync(d);
        if (c) return;
        const { positions: m, uvs: g } = Nn(h.scene);
        if (!m || !g)
          throw new Error("baked terrain GLB has no position/uv attributes");
        const p = wn(
          m,
          g,
          s.gridW,
          s.gridH,
          o,
          a
        );
        let T = null;
        try {
          if (!n) throw new Error("no splat url");
          const R = await u(n);
          if (c) return;
          R && (T = await In(R, s.gridW, s.gridH));
        } catch {
          T = null;
        }
        if (c) return;
        T || (T = Ie(
          Ne(
            s.gridW,
            s.gridH,
            s.metersPerSample,
            i.radiusMeters
          )
        ));
        const x = _n({
          region: i,
          config: s,
          height: p,
          splat: T
        });
        e({ heightmap: x, status: "ready", exaggeration: o, anchorElevMeters: a });
      } catch {
        c || e({ heightmap: null, status: "error", exaggeration: o, anchorElevMeters: a });
      }
    })(), () => {
      c = !0, f.forEach(he);
    };
  }, [l, r, n]), t;
}
const On = "#0d0c0b", Dn = "#070605", vn = {
  high: 1,
  business: 2,
  emergency: 4
}, Fn = {
  day: {
    background: On,
    hemisphere: 0.55,
    ambient: 0.5,
    sun: 1.15
  },
  night: {
    background: Dn,
    hemisphere: 0.2,
    ambient: 0.14,
    sun: 0.3
  }
};
function Un({
  organizationId: l,
  lightingMode: t = "day",
  showRoads: e = !0
}) {
  const r = ve("DigitalTwin"), n = Fn[t], { published: s, loaded: i } = Ln(l), { heightmap: o, status: a, exaggeration: c, anchorElevMeters: f } = Cn(s), { publishedGraph: u } = Fe(l), d = S.useMemo(() => yt(), []), h = s?.region?.radiusMeters ?? 500, m = Math.max(h * 1.6, 40), g = Math.max(8e3, h * 10), p = a === "ready" && !!o;
  return /* @__PURE__ */ M.jsxs("div", { className: "relative h-full w-full", children: [
    /* @__PURE__ */ M.jsxs(
      St,
      {
        shadows: d.shadows,
        dpr: d.dpr,
        frameloop: "demand",
        performance: { min: 0.5, debounce: 250 },
        className: "h-full w-full",
        gl: { antialias: !0 },
        children: [
          /* @__PURE__ */ M.jsx(wt, {}),
          /* @__PURE__ */ M.jsx(It, {}),
          /* @__PURE__ */ M.jsx(bt, {}),
          /* @__PURE__ */ M.jsx(
            _t,
            {
              animating: !1,
              contentKey: `${n.background}|${p ? 1 : 0}|${h}`
            }
          ),
          /* @__PURE__ */ M.jsx("color", { attach: "background", args: [n.background] }),
          /* @__PURE__ */ M.jsx("hemisphereLight", { args: [12571903, 3814182, n.hemisphere] }),
          /* @__PURE__ */ M.jsx("ambientLight", { intensity: n.ambient }),
          /* @__PURE__ */ M.jsx(
            Pn,
            {
              radius: h,
              shadows: d.shadows,
              intensity: n.sun
            }
          ),
          /* @__PURE__ */ M.jsx(
            Lt,
            {
              makeDefault: !0,
              position: [m, m * 0.85, m],
              fov: 50,
              near: 1,
              far: g
            }
          ),
          /* @__PURE__ */ M.jsx(
            Nt,
            {
              makeDefault: !0,
              enableDamping: !0,
              regress: !0,
              maxPolarAngle: Math.PI * 0.495,
              minDistance: 5,
              maxDistance: g * 0.9
            }
          ),
          /* @__PURE__ */ M.jsx(S.Suspense, { fallback: null, children: o ? /* @__PURE__ */ M.jsx(
            kn,
            {
              heightmap: o,
              exaggeration: c,
              anchorElevMeters: f,
              roadGraph: e ? u : null,
              tier: d.tier
            }
          ) : null })
        ]
      }
    ),
    p ? null : /* @__PURE__ */ M.jsx("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ M.jsx("span", { className: "inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-bold text-white/80 shadow-lg backdrop-blur", children: i && !s ? (
      // Fetched, nothing published for this org.
      r("landscapeNotPublished")
    ) : a === "error" ? (
      // Published, but the bake artifacts are missing/undecodable.
      r("landscapeLoadFailed")
    ) : (
      // Still fetching the landscape, or loading/reconstructing the bake.
      /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
        /* @__PURE__ */ M.jsx(Pe, { className: "h-3.5 w-3.5 animate-spin text-[var(--twinc-ok)]" }),
        r("landscapeLoading")
      ] })
    ) }) })
  ] });
}
function Pn({
  radius: l,
  shadows: t,
  intensity: e = 1.15
}) {
  const r = Math.min(Math.max(l * 1.2, 80), 1500), n = Math.max(l * 2, 400);
  return /* @__PURE__ */ M.jsx(
    "directionalLight",
    {
      position: [r * 0.6, n, r * 0.4],
      intensity: e,
      castShadow: t,
      "shadow-mapSize-width": 2048,
      "shadow-mapSize-height": 2048,
      "shadow-camera-near": 1,
      "shadow-camera-far": n * 2,
      "shadow-camera-left": -r,
      "shadow-camera-right": r,
      "shadow-camera-top": r,
      "shadow-camera-bottom": -r,
      "shadow-bias": -5e-4
    }
  );
}
function kn({
  heightmap: l,
  exaggeration: t,
  anchorElevMeters: e,
  roadGraph: r,
  tier: n
}) {
  const s = G((d) => d.invalidate), i = vn[n] ?? 1, o = S.useMemo(
    () => ({ exaggeration: t, anchorElevMeters: e }),
    [t, e]
  ), a = S.useMemo(
    () => pn(l, { ...o, stride: i }),
    [l, o, i]
  );
  S.useEffect(() => () => a.dispose(), [a]);
  const c = S.useMemo(
    () => Tn(l),
    [l]
  );
  S.useEffect(() => () => c.dispose(), [c]);
  const f = S.useMemo(
    () => Sn(l, r, o),
    [l, r, o]
  );
  S.useEffect(() => () => f?.dispose(), [f]);
  const u = S.useMemo(
    () => new Y({
      color: new L(V.road),
      roughness: 0.95,
      metalness: 0,
      side: Se,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    }),
    []
  );
  return S.useEffect(() => () => u.dispose(), [u]), S.useEffect(() => {
    s();
  }, [s, a, c, f]), /* @__PURE__ */ M.jsxs(M.Fragment, { children: [
    /* @__PURE__ */ M.jsx(
      "mesh",
      {
        geometry: a,
        material: c.material,
        receiveShadow: !0,
        dispose: null
      }
    ),
    f ? /* @__PURE__ */ M.jsx(
      "mesh",
      {
        geometry: f,
        material: u,
        receiveShadow: !0,
        dispose: null
      }
    ) : null
  ] });
}
export {
  Un as LandscapeImmersiveScene
};
