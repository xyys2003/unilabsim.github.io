let _f, Yy, Xy;
let __tla = (async ()=>{
    var Eg = Object.defineProperty;
    var o = (e, t)=>Eg(e, "name", {
            value: t,
            configurable: !0
        });
    var Oa = Object.defineProperty, zg = Object.getOwnPropertyDescriptor, Cg = Object.getOwnPropertyNames, Ag = Object.prototype.hasOwnProperty, Og = ((e)=>typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, {
            get: o((t, r)=>(typeof require < "u" ? require : t)[r], "get")
        }) : e)(function(e) {
        if (typeof require < "u") return require.apply(this, arguments);
        throw Error('Dynamic require of "' + e + '" is not supported');
    }), q = o((e, t)=>()=>(e && (t = e(e = 0)), t), "V"), Lt = o((e, t)=>{
        for(var r in t)Oa(e, r, {
            get: t[r],
            enumerable: !0
        });
    }, "Vt"), Rg = o((e, t, r, i)=>{
        if (t && typeof t == "object" || typeof t == "function") for (let a of Cg(t))!Ag.call(e, a) && a !== r && Oa(e, a, {
            get: o(()=>t[a], "get"),
            enumerable: !(i = zg(t, a)) || i.enumerable
        });
        return e;
    }, "wf"), lr = o((e)=>Rg(Oa({}, "__esModule", {
            value: !0
        }), e), "Yt"), jt, ht, Ut, to, Nd, Md = q(()=>{
        jt = new Map, ht = [], Ut = o((e, t, r)=>{
            if (t && typeof t.init == "function" && typeof t.createInferenceSessionHandler == "function") {
                let i = jt.get(e);
                if (i === void 0) jt.set(e, {
                    backend: t,
                    priority: r
                });
                else {
                    if (i.priority > r) return;
                    if (i.priority === r && i.backend !== t) throw new Error(`cannot register backend "${e}" using priority ${r}`);
                }
                if (r >= 0) {
                    let a = ht.indexOf(e);
                    a !== -1 && ht.splice(a, 1);
                    for(let n = 0; n < ht.length; n++)if (jt.get(ht[n]).priority <= r) {
                        ht.splice(n, 0, e);
                        return;
                    }
                    ht.push(e);
                }
                return;
            }
            throw new TypeError("not a valid backend");
        }, "kt"), to = o(async (e)=>{
            let t = jt.get(e);
            if (!t) return "backend not found.";
            if (t.initialized) return t.backend;
            if (t.aborted) return t.error;
            {
                let r = !!t.initPromise;
                try {
                    return r || (t.initPromise = t.backend.init(e)), await t.initPromise, t.initialized = !0, t.backend;
                } catch (i) {
                    return r || (t.error = `${i}`, t.aborted = !0), t.error;
                } finally{
                    delete t.initPromise;
                }
            }
        }, "_f"), Nd = o(async (e)=>{
            let t = e.executionProviders || [], r = t.map((d)=>typeof d == "string" ? d : d.name), i = r.length === 0 ? ht : r, a, n = [], s = new Set;
            for (let d of i){
                let c = await to(d);
                typeof c == "string" ? n.push({
                    name: d,
                    err: c
                }) : (a || (a = c), a === c && s.add(d));
            }
            if (!a) throw new Error(`no available backend found. ERR: ${n.map((d)=>`[${d.name}] ${d.err}`).join(", ")}`);
            for (let { name: d, err: c } of n)r.includes(d) && console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${c}`);
            let l = t.filter((d)=>s.has(typeof d == "string" ? d : d.name));
            return [
                a,
                new Proxy(e, {
                    get: o((d, c)=>c === "executionProviders" ? l : Reflect.get(d, c), "get")
                })
            ];
        }, "za");
    }), Bg = q(()=>{
        Md();
    }), Dd, Ng = q(()=>{
        Dd = "1.24.3";
    }), _i, Ie, Ud = q(()=>{
        Ng(), _i = "warning", Ie = {
            wasm: {},
            webgl: {},
            webgpu: {},
            versions: {
                common: Dd
            },
            set logLevel (e){
                if (e !== void 0) {
                    if (typeof e != "string" || [
                        "verbose",
                        "info",
                        "warning",
                        "error",
                        "fatal"
                    ].indexOf(e) === -1) throw new Error(`Unsupported logging level: ${e}`);
                    _i = e;
                }
            },
            get logLevel () {
                return _i;
            }
        }, Object.defineProperty(Ie, "logLevel", {
            enumerable: !0
        });
    }), ye, Mg = q(()=>{
        Ud(), ye = Ie;
    }), Pd, qd, Dg = q(()=>{
        Pd = o((e, t)=>{
            let r = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
            r.width = e.dims[3], r.height = e.dims[2];
            let i = r.getContext("2d");
            if (i != null) {
                let a, n;
                t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (a = e.dims[2], n = e.dims[3]) : (a = e.dims[3], n = e.dims[2]);
                let s = t?.format !== void 0 ? t.format : "RGB", l = t?.norm, d, c;
                l === void 0 || l.mean === void 0 ? d = [
                    255,
                    255,
                    255,
                    255
                ] : typeof l.mean == "number" ? d = [
                    l.mean,
                    l.mean,
                    l.mean,
                    l.mean
                ] : (d = [
                    l.mean[0],
                    l.mean[1],
                    l.mean[2],
                    0
                ], l.mean[3] !== void 0 && (d[3] = l.mean[3])), l === void 0 || l.bias === void 0 ? c = [
                    0,
                    0,
                    0,
                    0
                ] : typeof l.bias == "number" ? c = [
                    l.bias,
                    l.bias,
                    l.bias,
                    l.bias
                ] : (c = [
                    l.bias[0],
                    l.bias[1],
                    l.bias[2],
                    0
                ], l.bias[3] !== void 0 && (c[3] = l.bias[3]));
                let m = n * a, f = 0, y = m, _ = m * 2, w = -1;
                s === "RGBA" ? (f = 0, y = m, _ = m * 2, w = m * 3) : s === "RGB" ? (f = 0, y = m, _ = m * 2) : s === "RBG" && (f = 0, _ = m, y = m * 2);
                for(let v = 0; v < n; v++)for(let T = 0; T < a; T++){
                    let x = (e.data[f++] - c[0]) * d[0], $ = (e.data[y++] - c[1]) * d[1], E = (e.data[_++] - c[2]) * d[2], k = w === -1 ? 255 : (e.data[w++] - c[3]) * d[3];
                    i.fillStyle = "rgba(" + x + "," + $ + "," + E + "," + k + ")", i.fillRect(T, v, 1, 1);
                }
                if ("toDataURL" in r) return r.toDataURL();
                throw new Error("toDataURL is not supported");
            } else throw new Error("Can not access image data");
        }, "Na"), qd = o((e, t)=>{
            let r = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), i;
            if (r != null) {
                let a, n, s;
                t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (a = e.dims[2], n = e.dims[1], s = e.dims[3]) : (a = e.dims[3], n = e.dims[2], s = e.dims[1]);
                let l = t !== void 0 && t.format !== void 0 ? t.format : "RGB", d = t?.norm, c, m;
                d === void 0 || d.mean === void 0 ? c = [
                    255,
                    255,
                    255,
                    255
                ] : typeof d.mean == "number" ? c = [
                    d.mean,
                    d.mean,
                    d.mean,
                    d.mean
                ] : (c = [
                    d.mean[0],
                    d.mean[1],
                    d.mean[2],
                    255
                ], d.mean[3] !== void 0 && (c[3] = d.mean[3])), d === void 0 || d.bias === void 0 ? m = [
                    0,
                    0,
                    0,
                    0
                ] : typeof d.bias == "number" ? m = [
                    d.bias,
                    d.bias,
                    d.bias,
                    d.bias
                ] : (m = [
                    d.bias[0],
                    d.bias[1],
                    d.bias[2],
                    0
                ], d.bias[3] !== void 0 && (m[3] = d.bias[3]));
                let f = n * a;
                if (t !== void 0 && (t.format !== void 0 && s === 4 && t.format !== "RGBA" || s === 3 && t.format !== "RGB" && t.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
                let y = 4, _ = 0, w = 1, v = 2, T = 3, x = 0, $ = f, E = f * 2, k = -1;
                l === "RGBA" ? (x = 0, $ = f, E = f * 2, k = f * 3) : l === "RGB" ? (x = 0, $ = f, E = f * 2) : l === "RBG" && (x = 0, E = f, $ = f * 2), i = r.createImageData(a, n);
                for(let z = 0; z < n * a; _ += y, w += y, v += y, T += y, z++)i.data[_] = (e.data[x++] - m[0]) * c[0], i.data[w] = (e.data[$++] - m[1]) * c[1], i.data[v] = (e.data[E++] - m[2]) * c[2], i.data[T] = k === -1 ? 255 : (e.data[k++] - m[3]) * c[3];
            } else throw new Error("Can not access image data");
            return i;
        }, "Va");
    }), Sr, Wd, Ld, Vd, Gd, Hd, Ug = q(()=>{
        Ra(), Sr = o((e, t)=>{
            if (e === void 0) throw new Error("Image buffer must be defined");
            if (t.height === void 0 || t.width === void 0) throw new Error("Image height and width must be defined");
            if (t.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
            let { height: r, width: i } = t, a = t.norm ?? {
                mean: 255,
                bias: 0
            }, n, s;
            typeof a.mean == "number" ? n = [
                a.mean,
                a.mean,
                a.mean,
                a.mean
            ] : n = [
                a.mean[0],
                a.mean[1],
                a.mean[2],
                a.mean[3] ?? 255
            ], typeof a.bias == "number" ? s = [
                a.bias,
                a.bias,
                a.bias,
                a.bias
            ] : s = [
                a.bias[0],
                a.bias[1],
                a.bias[2],
                a.bias[3] ?? 0
            ];
            let l = t.format !== void 0 ? t.format : "RGBA", d = t.tensorFormat !== void 0 && t.tensorFormat !== void 0 ? t.tensorFormat : "RGB", c = r * i, m = d === "RGBA" ? new Float32Array(c * 4) : new Float32Array(c * 3), f = 4, y = 0, _ = 1, w = 2, v = 3, T = 0, x = c, $ = c * 2, E = -1;
            l === "RGB" && (f = 3, y = 0, _ = 1, w = 2, v = -1), d === "RGBA" ? E = c * 3 : d === "RBG" ? (T = 0, $ = c, x = c * 2) : d === "BGR" && ($ = 0, x = c, T = c * 2);
            for(let k = 0; k < c; k++, y += f, w += f, _ += f, v += f)m[T++] = (e[y] + s[0]) / n[0], m[x++] = (e[_] + s[1]) / n[1], m[$++] = (e[w] + s[2]) / n[2], E !== -1 && v !== -1 && (m[E++] = (e[v] + s[3]) / n[3]);
            return d === "RGBA" ? new Ne("float32", m, [
                1,
                4,
                r,
                i
            ]) : new Ne("float32", m, [
                1,
                3,
                r,
                i
            ]);
        }, "qn"), Wd = o(async (e, t)=>{
            let r = typeof HTMLImageElement < "u" && e instanceof HTMLImageElement, i = typeof ImageData < "u" && e instanceof ImageData, a = typeof ImageBitmap < "u" && e instanceof ImageBitmap, n = typeof e == "string", s, l = t ?? {}, d = o(()=>{
                if (typeof document < "u") return document.createElement("canvas");
                if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
                throw new Error("Canvas is not supported");
            }, "d"), c = o((m)=>typeof HTMLCanvasElement < "u" && m instanceof HTMLCanvasElement || m instanceof OffscreenCanvas ? m.getContext("2d") : null, "c");
            if (r) {
                let m = d();
                m.width = e.width, m.height = e.height;
                let f = c(m);
                if (f != null) {
                    let y = e.height, _ = e.width;
                    if (t !== void 0 && t.resizedHeight !== void 0 && t.resizedWidth !== void 0 && (y = t.resizedHeight, _ = t.resizedWidth), t !== void 0) {
                        if (l = t, t.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
                        l.tensorFormat = "RGBA", l.height = y, l.width = _;
                    } else l.tensorFormat = "RGBA", l.height = y, l.width = _;
                    f.drawImage(e, 0, 0), s = f.getImageData(0, 0, _, y).data;
                } else throw new Error("Can not access image data");
            } else if (i) {
                let m, f;
                if (t !== void 0 && t.resizedWidth !== void 0 && t.resizedHeight !== void 0 ? (m = t.resizedHeight, f = t.resizedWidth) : (m = e.height, f = e.width), t !== void 0 && (l = t), l.format = "RGBA", l.height = m, l.width = f, t !== void 0) {
                    let y = d();
                    y.width = f, y.height = m;
                    let _ = c(y);
                    if (_ != null) _.putImageData(e, 0, 0), s = _.getImageData(0, 0, f, m).data;
                    else throw new Error("Can not access image data");
                } else s = e.data;
            } else if (a) {
                if (t === void 0) throw new Error("Please provide image config with format for Imagebitmap");
                let m = d();
                m.width = e.width, m.height = e.height;
                let f = c(m);
                if (f != null) {
                    let y = e.height, _ = e.width;
                    return f.drawImage(e, 0, 0, _, y), s = f.getImageData(0, 0, _, y).data, l.height = y, l.width = _, Sr(s, l);
                } else throw new Error("Can not access image data");
            } else {
                if (n) return new Promise((m, f)=>{
                    let y = d(), _ = c(y);
                    if (!e || !_) return f();
                    let w = new Image;
                    w.crossOrigin = "Anonymous", w.src = e, w.onload = ()=>{
                        y.width = w.width, y.height = w.height, _.drawImage(w, 0, 0, y.width, y.height);
                        let v = _.getImageData(0, 0, y.width, y.height);
                        l.height = y.height, l.width = y.width, m(Sr(v.data, l));
                    };
                });
                throw new Error("Input data provided is not supported - aborted tensor creation");
            }
            if (s !== void 0) return Sr(s, l);
            throw new Error("Input data provided is not supported - aborted tensor creation");
        }, "Wa"), Ld = o((e, t)=>{
            let { width: r, height: i, download: a, dispose: n } = t, s = [
                1,
                i,
                r,
                4
            ];
            return new Ne({
                location: "texture",
                type: "float32",
                texture: e,
                dims: s,
                download: a,
                dispose: n
            });
        }, "Ga"), Vd = o((e, t)=>{
            let { dataType: r, dims: i, download: a, dispose: n } = t;
            return new Ne({
                location: "gpu-buffer",
                type: r ?? "float32",
                gpuBuffer: e,
                dims: i,
                download: a,
                dispose: n
            });
        }, "Ha"), Gd = o((e, t)=>{
            let { dataType: r, dims: i, download: a, dispose: n } = t;
            return new Ne({
                location: "ml-tensor",
                type: r ?? "float32",
                mlTensor: e,
                dims: i,
                download: a,
                dispose: n
            });
        }, "Fa"), Hd = o((e, t, r)=>new Ne({
                location: "cpu-pinned",
                type: e,
                data: t,
                dims: r ?? [
                    t.length
                ]
            }), "qa");
    }), Tt, ar, wi, Fd, Pg = q(()=>{
        Tt = new Map([
            [
                "float32",
                Float32Array
            ],
            [
                "uint8",
                Uint8Array
            ],
            [
                "int8",
                Int8Array
            ],
            [
                "uint16",
                Uint16Array
            ],
            [
                "int16",
                Int16Array
            ],
            [
                "int32",
                Int32Array
            ],
            [
                "bool",
                Uint8Array
            ],
            [
                "float64",
                Float64Array
            ],
            [
                "uint32",
                Uint32Array
            ],
            [
                "int4",
                Uint8Array
            ],
            [
                "uint4",
                Uint8Array
            ]
        ]), ar = new Map([
            [
                Float32Array,
                "float32"
            ],
            [
                Uint8Array,
                "uint8"
            ],
            [
                Int8Array,
                "int8"
            ],
            [
                Uint16Array,
                "uint16"
            ],
            [
                Int16Array,
                "int16"
            ],
            [
                Int32Array,
                "int32"
            ],
            [
                Float64Array,
                "float64"
            ],
            [
                Uint32Array,
                "uint32"
            ]
        ]), wi = !1, Fd = o(()=>{
            if (!wi) {
                wi = !0;
                let e = typeof BigInt64Array < "u" && BigInt64Array.from, t = typeof BigUint64Array < "u" && BigUint64Array.from, r = globalThis.Float16Array, i = typeof r < "u" && r.from;
                e && (Tt.set("int64", BigInt64Array), ar.set(BigInt64Array, "int64")), t && (Tt.set("uint64", BigUint64Array), ar.set(BigUint64Array, "uint64")), i ? (Tt.set("float16", r), ar.set(r, "float16")) : Tt.set("float16", Uint16Array);
            }
        }, "Za");
    }), jd, Kd, qg = q(()=>{
        Ra(), jd = o((e)=>{
            let t = 1;
            for(let r = 0; r < e.length; r++){
                let i = e[r];
                if (typeof i != "number" || !Number.isSafeInteger(i)) throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);
                if (i < 0) throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);
                t *= i;
            }
            return t;
        }, "Ya"), Kd = o((e, t)=>{
            switch(e.location){
                case "cpu":
                    return new Ne(e.type, e.data, t);
                case "cpu-pinned":
                    return new Ne({
                        location: "cpu-pinned",
                        data: e.data,
                        type: e.type,
                        dims: t
                    });
                case "texture":
                    return new Ne({
                        location: "texture",
                        texture: e.texture,
                        type: e.type,
                        dims: t
                    });
                case "gpu-buffer":
                    return new Ne({
                        location: "gpu-buffer",
                        gpuBuffer: e.gpuBuffer,
                        type: e.type,
                        dims: t
                    });
                case "ml-tensor":
                    return new Ne({
                        location: "ml-tensor",
                        mlTensor: e.mlTensor,
                        type: e.type,
                        dims: t
                    });
                default:
                    throw new Error(`tensorReshape: tensor location ${e.location} is not supported`);
            }
        }, "Xa");
    }), Ne, Ra = q(()=>{
        Dg(), Ug(), Pg(), qg(), Ne = class {
            static{
                o(this, "De");
            }
            constructor(e, t, r){
                Fd();
                let i, a;
                if (typeof e == "object" && "location" in e) switch(this.dataLocation = e.location, i = e.type, a = e.dims, e.location){
                    case "cpu-pinned":
                        {
                            let s = Tt.get(i);
                            if (!s) throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);
                            if (!(e.data instanceof s)) throw new TypeError(`buffer should be of type ${s.name}`);
                            this.cpuData = e.data;
                            break;
                        }
                    case "texture":
                        {
                            if (i !== "float32") throw new TypeError(`unsupported type "${i}" to create tensor from texture`);
                            this.gpuTextureData = e.texture, this.downloader = e.download, this.disposer = e.dispose;
                            break;
                        }
                    case "gpu-buffer":
                        {
                            if (i !== "float32" && i !== "float16" && i !== "int32" && i !== "int64" && i !== "uint32" && i !== "uint8" && i !== "bool" && i !== "uint4" && i !== "int4") throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);
                            this.gpuBufferData = e.gpuBuffer, this.downloader = e.download, this.disposer = e.dispose;
                            break;
                        }
                    case "ml-tensor":
                        {
                            if (i !== "float32" && i !== "float16" && i !== "int32" && i !== "int64" && i !== "uint32" && i !== "uint64" && i !== "int8" && i !== "uint8" && i !== "bool" && i !== "uint4" && i !== "int4") throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);
                            this.mlTensorData = e.mlTensor, this.downloader = e.download, this.disposer = e.dispose;
                            break;
                        }
                    default:
                        throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
                }
                else {
                    let s, l;
                    if (typeof e == "string") if (i = e, l = r, e === "string") {
                        if (!Array.isArray(t)) throw new TypeError("A string tensor's data must be a string array.");
                        s = t;
                    } else {
                        let d = Tt.get(e);
                        if (d === void 0) throw new TypeError(`Unsupported tensor type: ${e}.`);
                        if (Array.isArray(t)) {
                            if (e === "float16" && d === Uint16Array || e === "uint4" || e === "int4") throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);
                            e === "uint64" || e === "int64" ? s = d.from(t, BigInt) : s = d.from(t);
                        } else if (t instanceof d) s = t;
                        else if (t instanceof Uint8ClampedArray) if (e === "uint8") s = Uint8Array.from(t);
                        else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
                        else if (e === "float16" && t instanceof Uint16Array && d !== Uint16Array) s = new globalThis.Float16Array(t.buffer, t.byteOffset, t.length);
                        else throw new TypeError(`A ${i} tensor's data must be type of ${d}`);
                    }
                    else if (l = t, Array.isArray(e)) {
                        if (e.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
                        let d = typeof e[0];
                        if (d === "string") i = "string", s = e;
                        else if (d === "boolean") i = "bool", s = Uint8Array.from(e);
                        else throw new TypeError(`Invalid element type of data array: ${d}.`);
                    } else if (e instanceof Uint8ClampedArray) i = "uint8", s = Uint8Array.from(e);
                    else {
                        let d = ar.get(e.constructor);
                        if (d === void 0) throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);
                        i = d, s = e;
                    }
                    if (l === void 0) l = [
                        s.length
                    ];
                    else if (!Array.isArray(l)) throw new TypeError("A tensor's dims must be a number array");
                    a = l, this.cpuData = s, this.dataLocation = "cpu";
                }
                let n = jd(a);
                if (this.cpuData && n !== this.cpuData.length && !((i === "uint4" || i === "int4") && Math.ceil(n / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);
                this.type = i, this.dims = a, this.size = n;
            }
            static async fromImage(e, t) {
                return Wd(e, t);
            }
            static fromTexture(e, t) {
                return Ld(e, t);
            }
            static fromGpuBuffer(e, t) {
                return Vd(e, t);
            }
            static fromMLTensor(e, t) {
                return Gd(e, t);
            }
            static fromPinnedBuffer(e, t, r) {
                return Hd(e, t, r);
            }
            toDataURL(e) {
                return Pd(this, e);
            }
            toImageData(e) {
                return qd(this, e);
            }
            get data() {
                if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
                return this.cpuData;
            }
            get location() {
                return this.dataLocation;
            }
            get texture() {
                if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
                return this.gpuTextureData;
            }
            get gpuBuffer() {
                if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
                return this.gpuBufferData;
            }
            get mlTensor() {
                if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
                return this.mlTensorData;
            }
            async getData(e) {
                switch(this.ensureValid(), this.dataLocation){
                    case "cpu":
                    case "cpu-pinned":
                        return this.data;
                    case "texture":
                    case "gpu-buffer":
                    case "ml-tensor":
                        {
                            if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
                            if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
                            try {
                                this.isDownloading = !0;
                                let t = await this.downloader();
                                return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = t, e && this.disposer && (this.disposer(), this.disposer = void 0), t;
                            } finally{
                                this.isDownloading = !1;
                            }
                        }
                    default:
                        throw new Error(`cannot get data from location: ${this.dataLocation}`);
                }
            }
            dispose() {
                if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
                this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
            }
            ensureValid() {
                if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
            }
            reshape(e) {
                if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
                return Kd(this, e);
            }
        };
    }), Ke, Qd = q(()=>{
        Ra(), Ke = Ne;
    }), Pr, $i, tt, Qe, Et, zt, Zd = q(()=>{
        Ud(), Pr = o((e, t)=>{
            (typeof Ie.trace > "u" ? !Ie.wasm.trace : !Ie.trace) || console.timeStamp(`${e}::ORT::${t}`);
        }, "Sr"), $i = o((e, t)=>{
            let r = new Error().stack?.split(/\r\n|\r|\n/g) || [], i = !1;
            for(let a = 0; a < r.length; a++){
                if (i && !r[a].includes("TRACE_FUNC")) {
                    let n = `FUNC_${e}::${r[a].trim().split(" ")[1]}`;
                    t && (n += `::${t}`), Pr("CPU", n);
                    return;
                }
                r[a].includes("TRACE_FUNC") && (i = !0);
            }
        }, "es"), tt = o((e)=>{
            (typeof Ie.trace > "u" ? !Ie.wasm.trace : !Ie.trace) || $i("BEGIN", e);
        }, "Ne"), Qe = o((e)=>{
            (typeof Ie.trace > "u" ? !Ie.wasm.trace : !Ie.trace) || $i("END", e);
        }, "Me"), Et = o((e)=>{
            (typeof Ie.trace > "u" ? !Ie.wasm.trace : !Ie.trace) || console.time(`ORT::${e}`);
        }, "wt"), zt = o((e)=>{
            (typeof Ie.trace > "u" ? !Ie.wasm.trace : !Ie.trace) || console.timeEnd(`ORT::${e}`);
        }, "_t");
    }), Yd, Wg = q(()=>{
        Md(), Qd(), Zd(), Yd = class Xd {
            static{
                o(this, "t");
            }
            constructor(t){
                this.handler = t;
            }
            async run(t, r, i) {
                tt(), Et("InferenceSession.run");
                let a = {}, n = {};
                if (typeof t != "object" || t === null || t instanceof Ke || Array.isArray(t)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
                let s = !0;
                if (typeof r == "object") {
                    if (r === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
                    if (r instanceof Ke) throw new TypeError("'fetches' cannot be a Tensor");
                    if (Array.isArray(r)) {
                        if (r.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
                        s = !1;
                        for (let c of r){
                            if (typeof c != "string") throw new TypeError("'fetches' must be a string array or an object.");
                            if (this.outputNames.indexOf(c) === -1) throw new RangeError(`'fetches' contains invalid output name: ${c}.`);
                            a[c] = null;
                        }
                        if (typeof i == "object" && i !== null) n = i;
                        else if (typeof i < "u") throw new TypeError("'options' must be an object.");
                    } else {
                        let c = !1, m = Object.getOwnPropertyNames(r);
                        for (let f of this.outputNames)if (m.indexOf(f) !== -1) {
                            let y = r[f];
                            (y === null || y instanceof Ke) && (c = !0, s = !1, a[f] = y);
                        }
                        if (c) {
                            if (typeof i == "object" && i !== null) n = i;
                            else if (typeof i < "u") throw new TypeError("'options' must be an object.");
                        } else n = r;
                    }
                } else if (typeof r < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
                for (let c of this.inputNames)if (typeof t[c] > "u") throw new Error(`input '${c}' is missing in 'feeds'.`);
                if (s) for (let c of this.outputNames)a[c] = null;
                let l = await this.handler.run(t, a, n), d = {};
                for(let c in l)if (Object.hasOwnProperty.call(l, c)) {
                    let m = l[c];
                    m instanceof Ke ? d[c] = m : d[c] = new Ke(m.type, m.data, m.dims);
                }
                return zt("InferenceSession.run"), Qe(), d;
            }
            async release() {
                return this.handler.dispose();
            }
            static async create(t, r, i, a) {
                tt(), Et("InferenceSession.create");
                let n, s = {};
                if (typeof t == "string") {
                    if (n = t, typeof r == "object" && r !== null) s = r;
                    else if (typeof r < "u") throw new TypeError("'options' must be an object.");
                } else if (t instanceof Uint8Array) {
                    if (n = t, typeof r == "object" && r !== null) s = r;
                    else if (typeof r < "u") throw new TypeError("'options' must be an object.");
                } else if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) {
                    let m = t, f = 0, y = t.byteLength;
                    if (typeof r == "object" && r !== null) s = r;
                    else if (typeof r == "number") {
                        if (f = r, !Number.isSafeInteger(f)) throw new RangeError("'byteOffset' must be an integer.");
                        if (f < 0 || f >= m.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${m.byteLength}).`);
                        if (y = t.byteLength - f, typeof i == "number") {
                            if (y = i, !Number.isSafeInteger(y)) throw new RangeError("'byteLength' must be an integer.");
                            if (y <= 0 || f + y > m.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${m.byteLength - f}].`);
                            if (typeof a == "object" && a !== null) s = a;
                            else if (typeof a < "u") throw new TypeError("'options' must be an object.");
                        } else if (typeof i < "u") throw new TypeError("'byteLength' must be a number.");
                    } else if (typeof r < "u") throw new TypeError("'options' must be an object.");
                    n = new Uint8Array(m, f, y);
                } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
                let [l, d] = await Nd(s), c = await l.createInferenceSessionHandler(n, d);
                return zt("InferenceSession.create"), Qe(), new Xd(c);
            }
            startProfiling() {
                this.handler.startProfiling();
            }
            endProfiling() {
                this.handler.endProfiling();
            }
            get inputNames() {
                return this.handler.inputNames;
            }
            get outputNames() {
                return this.handler.outputNames;
            }
            get inputMetadata() {
                return this.handler.inputMetadata;
            }
            get outputMetadata() {
                return this.handler.outputMetadata;
            }
        };
    }), Ba, Lg = q(()=>{
        Wg(), Ba = Yd;
    }), Vg = q(()=>{}), Gg = q(()=>{}), Hg = q(()=>{}), Fg = q(()=>{}), jg = {};
    Lt(jg, {
        InferenceSession: o(()=>Ba, "InferenceSession"),
        TRACE: o(()=>Pr, "TRACE"),
        TRACE_EVENT_BEGIN: o(()=>Et, "TRACE_EVENT_BEGIN"),
        TRACE_EVENT_END: o(()=>zt, "TRACE_EVENT_END"),
        TRACE_FUNC_BEGIN: o(()=>tt, "TRACE_FUNC_BEGIN"),
        TRACE_FUNC_END: o(()=>Qe, "TRACE_FUNC_END"),
        Tensor: o(()=>Ke, "Tensor"),
        env: o(()=>ye, "env"),
        registerBackend: o(()=>Ut, "registerBackend")
    });
    var qe = q(()=>{
        Bg(), Mg(), Lg(), Qd(), Vg(), Gg(), Zd(), Hg(), Fg();
    }), Na = q(()=>{}), Jd = {};
    Lt(Jd, {
        default: o(()=>ep, "default")
    });
    var bi, vi, ep, Kg = q(()=>{
        sf(), Rt(), Ma(), bi = "ort-wasm-proxy-worker", vi = globalThis.self?.name === bi, vi && (self.onmessage = (e)=>{
            let { type: t, in: r } = e.data;
            try {
                switch(t){
                    case "init-wasm":
                        Da(r.wasm).then(()=>{
                            en(r).then(()=>{
                                postMessage({
                                    type: t
                                });
                            }, (i)=>{
                                postMessage({
                                    type: t,
                                    err: i
                                });
                            });
                        }, (i)=>{
                            postMessage({
                                type: t,
                                err: i
                            });
                        });
                        break;
                    case "init-ep":
                        {
                            let { epName: i, env: a } = r;
                            tn(a, i).then(()=>{
                                postMessage({
                                    type: t
                                });
                            }, (n)=>{
                                postMessage({
                                    type: t,
                                    err: n
                                });
                            });
                            break;
                        }
                    case "copy-from":
                        {
                            let { buffer: i } = r, a = Fr(i);
                            postMessage({
                                type: t,
                                out: a
                            });
                            break;
                        }
                    case "create":
                        {
                            let { model: i, options: a } = r;
                            rn(i, a).then((n)=>{
                                postMessage({
                                    type: t,
                                    out: n
                                });
                            }, (n)=>{
                                postMessage({
                                    type: t,
                                    err: n
                                });
                            });
                            break;
                        }
                    case "release":
                        an(r), postMessage({
                            type: t
                        });
                        break;
                    case "run":
                        {
                            let { sessionId: i, inputIndices: a, inputs: n, outputIndices: s, options: l } = r;
                            nn(i, a, n, s, new Array(s.length).fill(null), l).then((d)=>{
                                d.some((c)=>c[3] !== "cpu") ? postMessage({
                                    type: t,
                                    err: "Proxy does not support non-cpu tensor location."
                                }) : postMessage({
                                    type: t,
                                    out: d
                                }, on([
                                    ...n,
                                    ...d
                                ]));
                            }, (d)=>{
                                postMessage({
                                    type: t,
                                    err: d
                                });
                            });
                            break;
                        }
                    case "end-profiling":
                        sn(r), postMessage({
                            type: t
                        });
                        break;
                    default:
                }
            } catch (i) {
                postMessage({
                    type: t,
                    err: i
                });
            }
        }), ep = vi ? null : (e)=>new Worker(e ?? Be, {
                type: "module",
                name: bi
            });
    }), tp = {};
    Lt(tp, {
        default: o(()=>rp, "default")
    });
    async function ro(e = {}) {
        var t = e, r = !!globalThis.window, i = !!globalThis.WorkerGlobalScope, a = i && self.name?.startsWith("em-pthread");
        t.mountExternalData = (u, p)=>{
            u.startsWith("./") && (u = u.substring(2)), (t.Zc || (t.Zc = new Map)).set(u, p);
        }, t.unmountExternalData = ()=>{
            delete t.Zc;
        }, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({
            initial: 0,
            maximum: 0,
            ae: !0
        }).buffer.constructor;
        let n = o((u)=>async (...p)=>{
                try {
                    if (t.$c) throw Error("Session already started");
                    let g = t.$c = {
                        Nd: p[0],
                        errors: []
                    }, h = await u(...p);
                    if (t.$c !== g) throw Error("Session mismatch");
                    t.gd?.flush();
                    let b = g.errors;
                    if (0 < b.length) {
                        let I = await Promise.all(b);
                        if (I = I.filter((C)=>C), 0 < I.length) throw Error(I.join(`
`));
                    }
                    return h;
                } finally{
                    t.$c = null;
                }
            }, "i");
        t.jsepInit = (u, p)=>{
            if (u === "webgpu") {
                [t.gd, t.Dd, t.Hd, t.jd, t.Gd, t.ac, t.Id, t.Kd, t.Ed, t.Fd, t.Jd] = p;
                let g = t.gd;
                t.jsepRegisterBuffer = (h, b, I, C)=>g.registerBuffer(h, b, I, C), t.jsepGetBuffer = (h)=>g.getBuffer(h), t.jsepCreateDownloader = (h, b, I)=>g.createDownloader(h, b, I), t.jsepOnCreateSession = (h)=>{
                    g.onCreateSession(h);
                }, t.jsepOnReleaseSession = (h)=>{
                    g.onReleaseSession(h);
                }, t.jsepOnRunStart = (h)=>g.onRunStart(h), t.Ld = (h, b)=>{
                    g.upload(h, b);
                };
            } else if (u === "webnn") {
                let g = p[0];
                [t.Zd, t.vd, t.webnnEnsureTensor, t.xd, t.webnnDownloadTensor, t.Yd, t.webnnEnableTraceEvent] = p.slice(1), t.webnnReleaseTensorId = t.vd, t.webnnUploadTensor = t.xd, t.webnnRegisterMLContext = t.Yd, t.webnnOnRunStart = (h)=>g.onRunStart(h), t.webnnOnRunEnd = g.onRunEnd.bind(g), t.webnnOnReleaseSession = (h)=>{
                    g.onReleaseSession(h);
                }, t.webnnCreateMLTensorDownloader = (h, b)=>g.createMLTensorDownloader(h, b), t.webnnRegisterMLTensor = (h, b, I, C)=>g.registerMLTensor(h, b, I, C), t.webnnCreateMLContext = (h)=>g.createMLContext(h), t.webnnRegisterMLConstant = (h, b, I, C, N, L)=>g.registerMLConstant(h, b, I, C, N, t.Zc, L), t.webnnRegisterGraphInput = g.registerGraphInput.bind(g), t.webnnIsGraphInput = g.isGraphInput.bind(g), t.webnnRegisterGraphOutput = g.registerGraphOutput.bind(g), t.webnnIsGraphOutput = g.isGraphOutput.bind(g), t.webnnCreateTemporaryTensor = g.createTemporaryTensor.bind(g), t.webnnIsGraphInputOutputTypeSupported = g.isGraphInputOutputTypeSupported.bind(g);
            }
        };
        let s = o(()=>{
            let u = o((p)=>(...g)=>{
                    let h = Xe;
                    return g = p(...g), Xe != h ? new Promise((b, I)=>{
                        ni = {
                            resolve: b,
                            reject: I
                        };
                    }) : g;
                }, "a");
            (()=>{
                for (let p of [
                    "_OrtAppendExecutionProvider",
                    "_OrtCreateSession",
                    "_OrtRun",
                    "_OrtRunWithBinding",
                    "_OrtBindInput"
                ])t[p] = u(t[p]);
            })(), n !== void 0 && (t._OrtRun = n(t._OrtRun), t._OrtRunWithBinding = n(t._OrtRunWithBinding)), s = void 0;
        }, "s");
        t.asyncInit = ()=>{
            s?.();
        };
        var l, d, c = o((u, p)=>{
            throw p;
        }, "c"), m = import.meta.url, f = "";
        if (r || i) {
            try {
                f = new URL(".", m).href;
            } catch  {}
            i && (d = o((u)=>{
                var p = new XMLHttpRequest;
                return p.open("GET", u, !1), p.responseType = "arraybuffer", p.send(null), new Uint8Array(p.response);
            }, "d")), l = o(async (u)=>{
                if (O(u)) return new Promise((g, h)=>{
                    var b = new XMLHttpRequest;
                    b.open("GET", u, !0), b.responseType = "arraybuffer", b.onload = ()=>{
                        b.status == 200 || b.status == 0 && b.response ? g(b.response) : h(b.status);
                    }, b.onerror = h, b.send(null);
                });
                var p = await fetch(u, {
                    credentials: "same-origin"
                });
                if (p.ok) return p.arrayBuffer();
                throw Error(p.status + " : " + p.url);
            }, "u");
        }
        var y, _, w, v, T, x, $ = console.log.bind(console), E = console.error.bind(console), k = $, z = E, A = !1, O = o((u)=>u.startsWith("file://"), "z");
        function S() {
            lt.buffer != W.buffer && V();
        }
        if (o(S, "v"), a) {
            let u = o(function(p) {
                try {
                    var g = p.data, h = g.Uc;
                    if (h === "load") {
                        let b = [];
                        self.onmessage = (I)=>b.push(I), x = o(()=>{
                            postMessage({
                                Uc: "loaded"
                            });
                            for (let I of b)u(I);
                            self.onmessage = u;
                        }, "x");
                        for (let I of g.Ad)t[I] && !t[I].proxy || (t[I] = (...C)=>{
                            postMessage({
                                Uc: "callHandler",
                                zd: I,
                                args: C
                            });
                        }, I == "print" && (k = t[I]), I == "printErr" && (z = t[I]));
                        lt = g.Vd, V(), _ = g.Wd, Re(), xr();
                    } else if (h === "run") {
                        (function(b) {
                            var I = (S(), U)[b + 52 >>> 2 >>> 0];
                            b = (S(), U)[b + 56 >>> 2 >>> 0], ds(I, I - b), se(I);
                        })(g.Tc), di(g.Tc, 0, 0, 1, 0, 0), pn(), ri(g.Tc), P || (as(), P = !0);
                        try {
                            wf(g.Pd, g.dd);
                        } catch (b) {
                            if (b != "unwind") throw b;
                        }
                    } else g.target !== "setimmediate" && (h === "checkMailbox" ? P && gr() : h && (z(`worker: received unknown command ${h}`), z(g)));
                } catch (b) {
                    throw ns(), b;
                }
            }, "a");
            var P = !1;
            self.onunhandledrejection = (p)=>{
                throw p.reason || p;
            }, self.onmessage = u;
        }
        var W, X, F, Z, B, U, H, te, Y, J, pe, D = !1;
        function V() {
            var u = lt.buffer;
            t.HEAP8 = W = new Int8Array(u), F = new Int16Array(u), t.HEAPU8 = X = new Uint8Array(u), Z = new Uint16Array(u), t.HEAP32 = B = new Int32Array(u), t.HEAPU32 = U = new Uint32Array(u), H = new Float32Array(u), te = new Float64Array(u), Y = new BigInt64Array(u), J = new BigUint64Array(u);
        }
        o(V, "Te");
        function re() {
            D = !0, a ? x() : it.tb();
        }
        o(re, "re");
        function ue(u) {
            throw z(u = "Aborted(" + u + ")"), A = !0, u = new WebAssembly.RuntimeError(u + ". Build with -sASSERTIONS for more info."), T?.(u), u;
        }
        o(ue, "U");
        function Oe() {
            return {
                a: {
                    ma: Lm,
                    hb: Wm,
                    g: $f,
                    J: bf,
                    f: vf,
                    o: xf,
                    h: Sf,
                    ha: Tf,
                    b: kf,
                    T: If,
                    Ia: yn,
                    n: Ef,
                    _: bn,
                    Ya: vn,
                    Ea: xn,
                    Ga: Sn,
                    Za: Tn,
                    Wa: kn,
                    Pa: In,
                    Va: En,
                    ka: zn,
                    Fa: Cn,
                    Ca: An,
                    Xa: On,
                    Da: Rn,
                    cb: zf,
                    ea: Cf,
                    xa: Af,
                    va: Rf,
                    da: Nf,
                    O: Mf,
                    H: Df,
                    wa: Uf,
                    Z: Hf,
                    ya: Ff,
                    Sa: jf,
                    Aa: Qf,
                    Ja: Zf,
                    ta: Yf,
                    fa: Xf,
                    Ra: ri,
                    $a: Jf,
                    R: im,
                    s: um,
                    c: ei,
                    ib: lm,
                    y: dm,
                    M: pm,
                    D: cm,
                    m: hm,
                    t: Wn,
                    jb: fm,
                    I: mm,
                    S: gm,
                    j: ym,
                    v: _m,
                    r: wm,
                    l: $m,
                    Ma: bm,
                    Na: vm,
                    Oa: xm,
                    Ka: Hn,
                    La: Fn,
                    ua: jn,
                    eb: Tm,
                    bb: Im,
                    u: Em,
                    aa: zm,
                    ga: Cm,
                    ab: km,
                    V: Am,
                    _a: Om,
                    Ba: Rm,
                    F: Sm,
                    U: Bm,
                    la: br,
                    za: Mm,
                    gb: Nm,
                    fb: Dm,
                    Ta: Yn,
                    Ua: Xn,
                    Ha: Qr,
                    $: Jn,
                    ja: es,
                    Qa: ts,
                    ia: rs,
                    lb: Tg,
                    na: _g,
                    mb: Sg,
                    oa: yg,
                    G: ug,
                    d: Fm,
                    q: Gm,
                    w: Vm,
                    B: rg,
                    pb: fg,
                    K: ng,
                    x: Km,
                    pa: mg,
                    X: wg,
                    ba: hg,
                    nb: xg,
                    ob: vg,
                    ra: lg,
                    qa: cg,
                    qb: dg,
                    N: sg,
                    Y: gg,
                    e: jm,
                    A: Qm,
                    k: Hm,
                    kb: kg,
                    p: Ym,
                    z: Xm,
                    C: Zm,
                    E: Jm,
                    L: ig,
                    rb: og,
                    Q: $g,
                    ca: ag,
                    W: bg,
                    sb: tg,
                    sa: eg,
                    P: pg,
                    i: Pm,
                    a: lt,
                    db: Kr
                }
            };
        }
        o(Oe, "X");
        async function Re() {
            function u(h, b) {
                var I = it = h.exports;
                h = {};
                for (let [C, N] of Object.entries(I))typeof N == "function" ? (I = em(N), h[C] = I) : h[C] = N;
                return it = h, it = (function() {
                    var C = it, N = o((G)=>(ne)=>G(ne) >>> 0, "B"), L = o((G)=>()=>G() >>> 0, "G");
                    return (C = Object.assign({}, C)).ub = N(C.ub), C.Yb = L(C.Yb), C._b = N(C._b), C.mc = N(C.mc), C.nc = L(C.nc), C.rc = N(C.rc), C;
                })(), ln.push(it.$b), is = (h = it).ub, as = h.vb, t._OrtInit = h.wb, t._OrtGetLastError = h.xb, t._OrtCreateSessionOptions = h.yb, t._OrtAppendExecutionProvider = h.zb, t._OrtAddFreeDimensionOverride = h.Ab, t._OrtAddSessionConfigEntry = h.Bb, t._OrtReleaseSessionOptions = h.Cb, t._OrtCreateSession = h.Db, t._OrtReleaseSession = h.Eb, t._OrtGetInputOutputCount = h.Fb, t._OrtGetInputOutputMetadata = h.Gb, t._OrtFree = h.Hb, t._OrtCreateTensor = h.Ib, t._OrtGetTensorData = h.Jb, t._OrtReleaseTensor = h.Kb, t._OrtCreateRunOptions = h.Lb, t._OrtAddRunConfigEntry = h.Mb, t._OrtReleaseRunOptions = h.Nb, t._OrtCreateBinding = h.Ob, t._OrtBindInput = h.Pb, t._OrtBindOutput = h.Qb, t._OrtClearBoundOutputs = h.Rb, t._OrtReleaseBinding = h.Sb, t._OrtRunWithBinding = h.Tb, t._OrtRun = h.Ub, t._OrtEndProfiling = h.Vb, t._JsepOutput = h.Wb, t._JsepGetNodeName = h.Xb, vr = h.Yb, Je = t._free = h.Zb, Ht = t._malloc = h._b, di = h.bc, ns = h.cc, ss = h.dc, os = h.ec, pi = h.fc, us = h.gc, ls = h.hc, le = h.ic, Ft = h.jc, ds = h.kc, se = h.lc, ci = h.mc, oe = h.nc, ps = h.oc, hi = h.pc, cs = h.qc, hs = h.rc, fs = h.sc, fi = h.tc, ms = h.uc, gs = h.vc, ys = h.wc, _s = h.xc, ws = h.yc, $s = h.zc, bs = h.Ac, vs = h.Bc, xs = h.Cc, Ss = h.Dc, Ts = h.Ec, ks = h.Fc, Is = h.Gc, Es = h.Hc, zs = h.Ic, Cs = h.Jc, As = h.Kc, Os = h.Lc, Rs = h.Mc, Bs = h.Nc, Ns = h.Oc, Ms = h.Pc, Ds = h.Rc, Us = h.Sc, Ps = h.bd, qs = h.cd, Ws = h.hd, Ls = h.kd, Vs = h.ld, Gs = h.md, Hs = h.nd, Fs = h.od, js = h.pd, Ks = h.qd, Qs = h.rd, Zs = h.wd, Ys = h.Rd, Xs = h.Sd, Js = h.Td, eo = h.Ud, _ = b, it;
            }
            o(u, "a");
            var p, g = Oe();
            return t.instantiateWasm ? new Promise((h)=>{
                t.instantiateWasm(g, (b, I)=>{
                    h(u(b, I));
                });
            }) : a ? u(new WebAssembly.Instance(_, Oe()), _) : (pe ??= t.locateFile ? t.locateFile ? t.locateFile("ort-wasm-simd-threaded.jsep.wasm", f) : f + "ort-wasm-simd-threaded.jsep.wasm" : new URL("" + new URL("ort-wasm-simd-threaded.jsep-C887KxcQ.wasm", import.meta.url).href, import.meta.url).href, p = await (async function(h) {
                var b = pe;
                if (!y && !O(b)) try {
                    var I = fetch(b, {
                        credentials: "same-origin"
                    });
                    return await WebAssembly.instantiateStreaming(I, h);
                } catch (C) {
                    z(`wasm streaming compile failed: ${C}`), z("falling back to ArrayBuffer instantiation");
                }
                return (async function(C, N) {
                    try {
                        var L = await (async function(G) {
                            if (!y) try {
                                var ne = await l(G);
                                return new Uint8Array(ne);
                            } catch  {}
                            if (G == pe && y) G = new Uint8Array(y);
                            else {
                                if (!d) throw "both async and sync fetching of the wasm failed";
                                G = d(G);
                            }
                            return G;
                        })(C);
                        return await WebAssembly.instantiate(L, N);
                    } catch (G) {
                        z(`failed to asynchronously prepare wasm: ${G}`), ue(G);
                    }
                })(b, h);
            })(g), u(p.instance, p.module));
        }
        o(Re, "Se");
        class De {
            static{
                o(this, "Be");
            }
            name = "ExitStatus";
            constructor(p){
                this.message = `Program terminated with exit(${p})`, this.status = p;
            }
        }
        var ot = o((u)=>{
            u.terminate(), u.onmessage = ()=>{};
        }, "ze"), Se = [], $e = 0, Ce = null, pr = o((u)=>{
            ut.length == 0 && (hn(), cn(ut[0]));
            var p = ut.pop();
            if (!p) return 6;
            Vt.push(p), _t[u.Tc] = p, p.Tc = u.Tc;
            var g = {
                Uc: "run",
                Pd: u.Od,
                dd: u.dd,
                Tc: u.Tc
            };
            return p.postMessage(g, u.ud), 0;
        }, "Fe"), Ze = 0, be = o((u, p, ...g)=>{
            var h, b = 16 * g.length, I = oe(), C = ci(b), N = C >>> 3;
            for (h of g)typeof h == "bigint" ? ((S(), Y)[N++ >>> 0] = 1n, (S(), Y)[N++ >>> 0] = h) : ((S(), Y)[N++ >>> 0] = 0n, (S(), te)[N++ >>> 0] = h);
            return u = ss(u, 0, b, C, p), se(I), u;
        }, "ve");
        function Kr(u) {
            if (a) return be(0, 1, u);
            if (w = u, !(0 < Ze)) {
                for (var p of Vt)ot(p);
                for (p of ut)ot(p);
                ut = [], Vt = [], _t = {}, A = !0;
            }
            c(0, new De(u));
        }
        o(Kr, "dr");
        function un(u) {
            if (a) return be(1, 0, u);
            Qr(u);
        }
        o(un, "Vo");
        var Qr = o((u)=>{
            if (w = u, a) throw un(u), "unwind";
            Kr(u);
        }, "wn"), ut = [], Vt = [], ln = [], _t = {}, dn = o((u)=>{
            var p = u.Tc;
            delete _t[p], ut.push(u), Vt.splice(Vt.indexOf(u), 1), u.Tc = 0, os(p);
        }, "Wo");
        function pn() {
            ln.forEach((u)=>u());
        }
        o(pn, "Go");
        var cn = o((u)=>new Promise((p)=>{
                u.onmessage = (b)=>{
                    var I = b.data;
                    if (b = I.Uc, I.ad && I.ad != vr()) {
                        var C = _t[I.ad];
                        C ? C.postMessage(I, I.ud) : z(`Internal error! Worker sent a message "${b}" to target pthread ${I.ad}, but that thread no longer exists!`);
                    } else b === "checkMailbox" ? gr() : b === "spawnThread" ? pr(I) : b === "cleanupThread" ? mr(()=>{
                        dn(_t[I.Qd]);
                    }) : b === "loaded" ? (u.loaded = !0, p(u)) : I.target === "setimmediate" ? u.postMessage(I) : b === "uncaughtException" ? u.onerror(I.error) : b === "callHandler" ? t[I.zd](...I.args) : b && z(`worker sent an unknown command ${b}`);
                }, u.onerror = (b)=>{
                    throw z(`worker sent an error! ${b.filename}:${b.lineno}: ${b.message}`), b;
                };
                var g, h = [];
                for (g of [])t.propertyIsEnumerable(g) && h.push(g);
                u.postMessage({
                    Uc: "load",
                    Ad: h,
                    Vd: lt,
                    Wd: _
                });
            }), "Ho");
        function hn() {
            var u = new Worker((()=>{
                let p = URL;
                return import.meta.url > "file:" && import.meta.url < "file;" ? new p("ort.bundle.min.mjs", import.meta.url) : new URL(import.meta.url);
            })(), {
                type: "module",
                workerData: "em-pthread",
                name: "em-pthread"
            });
            ut.push(u);
        }
        o(hn, "Fo");
        var lt, wf = o((u, p)=>{
            Ze = 0, u = fi(u, p), 0 < Ze ? w = u : pi(u);
        }, "op"), cr = [], hr = 0;
        function $f(u) {
            var p = new Zr(u >>>= 0);
            return (S(), W)[p.Vc + 12 >>> 0] == 0 && (fn(p, !0), hr--), mn(p, !1), cr.push(p), hs(u);
        }
        o($f, "ip");
        var Nt = 0, bf = o(()=>{
            le(0, 0);
            var u = cr.pop();
            ps(u.ed), Nt = 0;
        }, "ap");
        function fn(u, p) {
            p = p ? 1 : 0, (S(), W)[u.Vc + 12 >>> 0] = p;
        }
        o(fn, "qo");
        function mn(u, p) {
            p = p ? 1 : 0, (S(), W)[u.Vc + 13 >>> 0] = p;
        }
        o(mn, "Ko");
        class Zr {
            static{
                o(this, "_n");
            }
            constructor(p){
                this.ed = p, this.Vc = p - 24;
            }
        }
        var Yr = o((u)=>{
            var p = Nt;
            if (!p) return Ft(0), 0;
            var g = new Zr(p);
            (S(), U)[g.Vc + 16 >>> 2 >>> 0] = p;
            var h = (S(), U)[g.Vc + 4 >>> 2 >>> 0];
            if (!h) return Ft(0), p;
            for (var b of u){
                if (b === 0 || b === h) break;
                if (cs(b, h, g.Vc + 16)) return Ft(b), p;
            }
            return Ft(h), p;
        }, "vn");
        function vf() {
            return Yr([]);
        }
        o(vf, "sp");
        function xf(u) {
            return Yr([
                u >>> 0
            ]);
        }
        o(xf, "up");
        function Sf(u, p, g, h) {
            return Yr([
                u >>> 0,
                p >>> 0,
                g >>> 0,
                h >>> 0
            ]);
        }
        o(Sf, "dp");
        var Tf = o(()=>{
            var u = cr.pop();
            u || ue("no exception to throw");
            var p = u.ed;
            throw (S(), W)[u.Vc + 13 >>> 0] == 0 && (cr.push(u), mn(u, !0), fn(u, !1), hr++), hi(p), Nt = p;
        }, "lp");
        function kf(u, p, g) {
            var h = new Zr(u >>>= 0);
            throw p >>>= 0, g >>>= 0, (S(), U)[h.Vc + 16 >>> 2 >>> 0] = 0, (S(), U)[h.Vc + 4 >>> 2 >>> 0] = p, (S(), U)[h.Vc + 8 >>> 2 >>> 0] = g, hi(u), hr++, Nt = u;
        }
        o(kf, "cp");
        var If = o(()=>hr, "pp");
        function gn(u, p, g, h) {
            return a ? be(2, 1, u, p, g, h) : yn(u, p, g, h);
        }
        o(gn, "jo");
        function yn(u, p, g, h) {
            if (u >>>= 0, p >>>= 0, g >>>= 0, h >>>= 0, !globalThis.SharedArrayBuffer) return 6;
            var b = [];
            return a && b.length === 0 ? gn(u, p, g, h) : (u = {
                Od: g,
                Tc: u,
                dd: h,
                ud: b
            }, a ? (u.Uc = "spawnThread", postMessage(u, b), 0) : pr(u));
        }
        o(yn, "Zo");
        function Ef(u) {
            throw Nt ||= u >>> 0, Nt;
        }
        o(Ef, "mp");
        var _n = globalThis.TextDecoder && new TextDecoder, wn = o((u, p, g, h)=>{
            if (g = p + g, h) return g;
            for(; u[p] && !(p >= g);)++p;
            return p;
        }, "Yo"), $n = o((u, p = 0, g, h)=>{
            if (16 < (g = wn(u, p >>>= 0, g, h)) - p && u.buffer && _n) return _n.decode(u.buffer instanceof ArrayBuffer ? u.subarray(p, g) : u.slice(p, g));
            for(h = ""; p < g;){
                var b = u[p++];
                if (128 & b) {
                    var I = 63 & u[p++];
                    if ((224 & b) == 192) h += String.fromCharCode((31 & b) << 6 | I);
                    else {
                        var C = 63 & u[p++];
                        65536 > (b = (240 & b) == 224 ? (15 & b) << 12 | I << 6 | C : (7 & b) << 18 | I << 12 | C << 6 | 63 & u[p++]) ? h += String.fromCharCode(b) : (b -= 65536, h += String.fromCharCode(55296 | b >> 10, 56320 | 1023 & b));
                    }
                } else h += String.fromCharCode(b);
            }
            return h;
        }, "Xo"), Te = o((u, p, g)=>(u >>>= 0) ? $n((S(), X), u, p, g) : "", "Ae");
        function bn(u, p, g) {
            return a ? be(3, 1, u, p, g) : 0;
        }
        o(bn, "Jo");
        function vn(u, p) {
            if (a) return be(4, 1, u, p);
        }
        o(vn, "ei");
        function xn(u, p) {
            if (a) return be(5, 1, u, p);
        }
        o(xn, "ti");
        function Sn(u, p, g) {
            if (a) return be(6, 1, u, p, g);
        }
        o(Sn, "ri");
        function Tn(u, p, g) {
            return a ? be(7, 1, u, p, g) : 0;
        }
        o(Tn, "ni");
        function kn(u, p) {
            if (a) return be(8, 1, u, p);
        }
        o(kn, "oi");
        function In(u, p, g) {
            if (a) return be(9, 1, u, p, g);
        }
        o(In, "ii");
        function En(u, p, g, h) {
            if (a) return be(10, 1, u, p, g, h);
        }
        o(En, "ai");
        function zn(u, p, g, h) {
            if (a) return be(11, 1, u, p, g, h);
        }
        o(zn, "si");
        function Cn(u, p, g, h) {
            if (a) return be(12, 1, u, p, g, h);
        }
        o(Cn, "ui");
        function An(u) {
            if (a) return be(13, 1, u);
        }
        o(An, "di");
        function On(u, p) {
            if (a) return be(14, 1, u, p);
        }
        o(On, "li");
        function Rn(u, p, g) {
            if (a) return be(15, 1, u, p, g);
        }
        o(Rn, "ci");
        var zf = o(()=>ue(""), "fp"), Ye = o((u)=>{
            u >>>= 0;
            for(var p = "";;){
                var g = (S(), X)[u++ >>> 0];
                if (!g) return p;
                p += String.fromCharCode(g);
            }
        }, "Je"), Xr = {}, Jr = {}, Mt = class extends Error {
            static{
                o(this, "Nt");
            }
            constructor(u){
                super(u), this.name = "BindingError";
            }
        };
        function rt(u, p, g = {}) {
            return (function(h, b, I = {}) {
                var C = b.name;
                if (!h) throw new Mt(`type "${C}" must have a positive integer typeid pointer`);
                if (Jr.hasOwnProperty(h)) {
                    if (I.Bd) return;
                    throw new Mt(`Cannot register type '${C}' twice`);
                }
                Jr[h] = b, Xr.hasOwnProperty(h) && (b = Xr[h], delete Xr[h], b.forEach((N)=>N()));
            })(u, p, g);
        }
        o(rt, "lt");
        var Bn = o((u, p, g)=>{
            switch(p){
                case 1:
                    return g ? (h)=>(S(), W)[h >>> 0] : (h)=>(S(), X)[h >>> 0];
                case 2:
                    return g ? (h)=>(S(), F)[h >>> 1 >>> 0] : (h)=>(S(), Z)[h >>> 1 >>> 0];
                case 4:
                    return g ? (h)=>(S(), B)[h >>> 2 >>> 0] : (h)=>(S(), U)[h >>> 2 >>> 0];
                case 8:
                    return g ? (h)=>(S(), Y)[h >>> 3 >>> 0] : (h)=>(S(), J)[h >>> 3 >>> 0];
                default:
                    throw new TypeError(`invalid integer width (${p}): ${u}`);
            }
        }, "pi");
        function Cf(u, p, g, h, b) {
            u >>>= 0, g >>>= 0, p = Ye(p >>> 0);
            let I = o((C)=>C, "C");
            if (h = h === 0n) {
                let C = 8 * g;
                I = o((N)=>BigInt.asUintN(C, N), "C"), b = I(b);
            }
            rt(u, {
                name: p,
                Qc: I,
                Xc: o((C, N)=>(typeof N == "number" && (N = BigInt(N)), N), "Xc"),
                Wc: Bn(p, g, !h),
                Yc: null
            });
        }
        o(Cf, "gp");
        function Af(u, p, g, h) {
            rt(u >>>= 0, {
                name: p = Ye(p >>> 0),
                Qc: o(function(b) {
                    return !!b;
                }, "Qc"),
                Xc: o(function(b, I) {
                    return I ? g : h;
                }, "Xc"),
                Wc: o(function(b) {
                    return this.Qc((S(), X)[b >>> 0]);
                }, "Wc"),
                Yc: null
            });
        }
        o(Af, "yp");
        var Nn = [], wt = [
            0,
            1,
            ,
            1,
            null,
            1,
            !0,
            1,
            !1,
            1
        ];
        function ei(u) {
            9 < (u >>>= 0) && --wt[u + 1] == 0 && (wt[u] = void 0, Nn.push(u));
        }
        o(ei, "Sn");
        var Ue = o((u)=>{
            if (!u) throw new Mt(`Cannot use deleted val. handle = ${u}`);
            return wt[u];
        }, "Ge"), We = o((u)=>{
            switch(u){
                case void 0:
                    return 2;
                case null:
                    return 4;
                case !0:
                    return 6;
                case !1:
                    return 8;
                default:
                    let p = Nn.pop() || wt.length;
                    return wt[p] = u, wt[p + 1] = 1, p;
            }
        }, "qe");
        function ti(u) {
            return this.Qc((S(), U)[u >>> 2 >>> 0]);
        }
        o(ti, "Tn");
        var Of = {
            name: "emscripten::val",
            Qc: o((u)=>{
                var p = Ue(u);
                return ei(u), p;
            }, "Qc"),
            Xc: o((u, p)=>We(p), "Xc"),
            Wc: ti,
            Yc: null
        };
        function Rf(u) {
            return rt(u >>> 0, Of);
        }
        o(Rf, "wp");
        var Bf = o((u, p)=>{
            switch(p){
                case 4:
                    return function(g) {
                        return this.Qc((S(), H)[g >>> 2 >>> 0]);
                    };
                case 8:
                    return function(g) {
                        return this.Qc((S(), te)[g >>> 3 >>> 0]);
                    };
                default:
                    throw new TypeError(`invalid float width (${p}): ${u}`);
            }
        }, "_p");
        function Nf(u, p, g) {
            g >>>= 0, rt(u >>>= 0, {
                name: p = Ye(p >>> 0),
                Qc: o((h)=>h, "Qc"),
                Xc: o((h, b)=>b, "Xc"),
                Wc: Bf(p, g),
                Yc: null
            });
        }
        o(Nf, "vp");
        function Mf(u, p, g, h, b) {
            u >>>= 0, g >>>= 0, p = Ye(p >>> 0);
            let I = o((N)=>N, "C");
            if (h === 0) {
                var C = 32 - 8 * g;
                I = o((N)=>N << C >>> C, "C"), b = I(b);
            }
            rt(u, {
                name: p,
                Qc: I,
                Xc: o((N, L)=>L, "Xc"),
                Wc: Bn(p, g, h !== 0),
                Yc: null
            });
        }
        o(Mf, "$p");
        function Df(u, p, g) {
            function h(I) {
                var C = (S(), U)[I >>> 2 >>> 0];
                return I = (S(), U)[I + 4 >>> 2 >>> 0], new b((S(), W).buffer, I, C);
            }
            o(h, "f");
            var b = [
                Int8Array,
                Uint8Array,
                Int16Array,
                Uint16Array,
                Int32Array,
                Uint32Array,
                Float32Array,
                Float64Array,
                BigInt64Array,
                BigUint64Array
            ][p];
            rt(u >>>= 0, {
                name: g = Ye(g >>> 0),
                Qc: h,
                Wc: h
            }, {
                Bd: !0
            });
        }
        o(Df, "xp");
        var dt = o((u, p, g)=>{
            var h = (S(), X);
            if (p >>>= 0, 0 < g) {
                var b = p;
                g = p + g - 1;
                for(var I = 0; I < u.length; ++I){
                    var C = u.codePointAt(I);
                    if (127 >= C) {
                        if (p >= g) break;
                        h[p++ >>> 0] = C;
                    } else if (2047 >= C) {
                        if (p + 1 >= g) break;
                        h[p++ >>> 0] = 192 | C >> 6, h[p++ >>> 0] = 128 | 63 & C;
                    } else if (65535 >= C) {
                        if (p + 2 >= g) break;
                        h[p++ >>> 0] = 224 | C >> 12, h[p++ >>> 0] = 128 | C >> 6 & 63, h[p++ >>> 0] = 128 | 63 & C;
                    } else {
                        if (p + 3 >= g) break;
                        h[p++ >>> 0] = 240 | C >> 18, h[p++ >>> 0] = 128 | C >> 12 & 63, h[p++ >>> 0] = 128 | C >> 6 & 63, h[p++ >>> 0] = 128 | 63 & C, I++;
                    }
                }
                h[p >>> 0] = 0, u = p - b;
            } else u = 0;
            return u;
        }, "gt"), fr = o((u)=>{
            for(var p = 0, g = 0; g < u.length; ++g){
                var h = u.charCodeAt(g);
                127 >= h ? p++ : 2047 >= h ? p += 2 : 55296 <= h && 57343 >= h ? (p += 4, ++g) : p += 3;
            }
            return p;
        }, "pr");
        function Uf(u, p) {
            rt(u >>>= 0, {
                name: p = Ye(p >>> 0),
                Qc (g) {
                    var h = (S(), U)[g >>> 2 >>> 0];
                    return h = Te(g + 4, h, !0), Je(g), h;
                },
                Xc (g, h) {
                    h instanceof ArrayBuffer && (h = new Uint8Array(h));
                    var b = typeof h == "string";
                    if (!(b || ArrayBuffer.isView(h) && h.BYTES_PER_ELEMENT == 1)) throw new Mt("Cannot pass non-string to std::string");
                    var I = b ? fr(h) : h.length, C = Ht(4 + I + 1), N = C + 4;
                    return (S(), U)[C >>> 2 >>> 0] = I, b ? dt(h, N, I + 1) : (S(), X).set(h, N >>> 0), g !== null && g.push(Je, C), C;
                },
                Wc: ti,
                Yc (g) {
                    Je(g);
                }
            });
        }
        o(Uf, "Sp");
        var Mn = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, Pf = o((u, p, g)=>{
            if (u >>>= 1, 16 < (p = wn((S(), Z), u, p / 2, g)) - u && Mn) return Mn.decode((S(), Z).slice(u, p));
            for(g = ""; u < p; ++u){
                var h = (S(), Z)[u >>> 0];
                g += String.fromCharCode(h);
            }
            return g;
        }, "Tp"), qf = o((u, p, g)=>{
            if (g ??= 2147483647, 2 > g) return 0;
            var h = p;
            g = (g -= 2) < 2 * u.length ? g / 2 : u.length;
            for(var b = 0; b < g; ++b){
                var I = u.charCodeAt(b);
                (S(), F)[p >>> 1 >>> 0] = I, p += 2;
            }
            return (S(), F)[p >>> 1 >>> 0] = 0, p - h;
        }, "Ip"), Wf = o((u)=>2 * u.length, "Cp"), Lf = o((u, p, g)=>{
            var h = "";
            u >>>= 2;
            for(var b = 0; !(b >= p / 4); b++){
                var I = (S(), U)[u + b >>> 0];
                if (!I && !g) break;
                h += String.fromCodePoint(I);
            }
            return h;
        }, "Ap"), Vf = o((u, p, g)=>{
            if (p >>>= 0, g ??= 2147483647, 4 > g) return 0;
            var h = p;
            g = h + g - 4;
            for(var b = 0; b < u.length; ++b){
                var I = u.codePointAt(b);
                if (65535 < I && b++, (S(), B)[p >>> 2 >>> 0] = I, (p += 4) + 4 > g) break;
            }
            return (S(), B)[p >>> 2 >>> 0] = 0, p - h;
        }, "Ep"), Gf = o((u)=>{
            for(var p = 0, g = 0; g < u.length; ++g)65535 < u.codePointAt(g) && g++, p += 4;
            return p;
        }, "kp");
        function Hf(u, p, g) {
            if (u >>>= 0, p >>>= 0, g = Ye(g >>>= 0), p === 2) var h = Pf, b = qf, I = Wf;
            else h = Lf, b = Vf, I = Gf;
            rt(u, {
                name: g,
                Qc: o((C)=>{
                    var N = (S(), U)[C >>> 2 >>> 0];
                    return N = h(C + 4, N * p, !0), Je(C), N;
                }, "Qc"),
                Xc: o((C, N)=>{
                    if (typeof N != "string") throw new Mt(`Cannot pass non-string to C++ string type ${g}`);
                    var L = I(N), G = Ht(4 + L + p);
                    return (S(), U)[G >>> 2 >>> 0] = L / p, b(N, G + 4, L + p), C !== null && C.push(Je, G), G;
                }, "Xc"),
                Wc: ti,
                Yc (C) {
                    Je(C);
                }
            });
        }
        o(Hf, "Pp");
        function Ff(u, p) {
            rt(u >>>= 0, {
                Cd: !0,
                name: p = Ye(p >>> 0),
                Qc: o(()=>{}, "Qc"),
                Xc: o(()=>{}, "Xc")
            });
        }
        o(Ff, "Op");
        function jf(u) {
            di(u >>> 0, !i, 1, !r, 131072, !1), pn();
        }
        o(jf, "zp");
        var mr = o((u)=>{
            if (!A) try {
                if (u(), !(0 < Ze)) try {
                    a ? vr() && pi(w) : Qr(w);
                } catch (p) {
                    p instanceof De || p == "unwind" || c(0, p);
                }
            } catch (p) {
                p instanceof De || p == "unwind" || c(0, p);
            }
        }, "mr"), Kf = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
        function ri(u) {
            u >>>= 0, Kf || (Atomics.waitAsync((S(), B), u >>> 2, u).value.then(gr), u += 128, Atomics.store((S(), B), u >>> 2, 1));
        }
        o(ri, "In");
        var gr = o(()=>mr(()=>{
                var u = vr();
                u && (ri(u), ls());
            }), "fr");
        function Qf(u, p) {
            (u >>>= 0) == p >>> 0 ? setTimeout(gr) : a ? postMessage({
                ad: u,
                Uc: "checkMailbox"
            }) : (u = _t[u]) && u.postMessage({
                Uc: "checkMailbox"
            });
        }
        o(Qf, "Bp");
        var ii = [];
        function Zf(u, p, g, h, b) {
            for(p >>>= 0, b >>>= 0, ii.length = 0, g = b >>> 3, h = b + h >>> 3; g < h;){
                var I;
                I = (S(), Y)[g++ >>> 0] ? (S(), Y)[g++ >>> 0] : (S(), te)[g++ >>> 0], ii.push(I);
            }
            return (p ? mi[p] : qm[u])(...ii);
        }
        o(Zf, "Mp");
        var Yf = o(()=>{
            Ze = 0;
        }, "Rp");
        function Xf(u) {
            u >>>= 0, a ? postMessage({
                Uc: "cleanupThread",
                Qd: u
            }) : dn(_t[u]);
        }
        o(Xf, "Up");
        function Jf(u) {}
        o(Jf, "Np");
        var yr = o((u)=>{
            try {
                u();
            } catch (p) {
                ue(p);
            }
        }, "hr");
        function em(u) {
            var p = o((...g)=>{
                _r.push(u);
                try {
                    return u(...g);
                } finally{
                    A || (_r.pop(), Xe && pt === 1 && _r.length === 0 && (pt = 0, Ze += 1, yr(Xs), typeof Fibers < "u" && Fibers.ce()));
                }
            }, "l");
            return Pn.set(u, p), p;
        }
        o(em, "Vp");
        var pt = 0, Xe = null, Dn = 0, _r = [], ai = new Map, Un = new Map, Pn = new Map, tm = 0, ni = null, rm = [], qn = o((u)=>(function(p) {
                if (!A) {
                    if (pt === 0) {
                        var g = !1, h = !1;
                        p((b = 0)=>{
                            if (!A && (Dn = b, g = !0, h)) {
                                pt = 2, yr(()=>Js(Xe)), typeof MainLoop < "u" && MainLoop.yd && MainLoop.resume(), b = !1;
                                try {
                                    var I = (function() {
                                        var L = (S(), B)[Xe + 8 >>> 2 >>> 0];
                                        return L = Un.get(L), L = Pn.get(L), --Ze, L();
                                    })();
                                } catch (L) {
                                    I = L, b = !0;
                                }
                                var C = !1;
                                if (!Xe) {
                                    var N = ni;
                                    N && (ni = null, (b ? N.reject : N.resolve)(I), C = !0);
                                }
                                if (b && !C) throw I;
                            }
                        }), h = !0, g || (pt = 1, Xe = (function() {
                            var b = Ht(65548), I = b + 12;
                            if ((S(), U)[b >>> 2 >>> 0] = I, (S(), U)[b + 4 >>> 2 >>> 0] = I + 65536, I = _r[0], !ai.has(I)) {
                                var C = tm++;
                                ai.set(I, C), Un.set(C, I);
                            }
                            return I = ai.get(I), (S(), B)[b + 8 >>> 2 >>> 0] = I, b;
                        })(), typeof MainLoop < "u" && MainLoop.yd && MainLoop.pause(), yr(()=>Ys(Xe)));
                    } else pt === 2 ? (pt = 0, yr(eo), Je(Xe), Xe = null, rm.forEach(mr)) : ue(`invalid state: ${pt}`);
                    return Dn;
                }
            })((p)=>{
                u().then(p);
            }), "bi");
        function im(u) {
            return u >>>= 0, qn(async ()=>{
                var p = await Ue(u);
                return We(p);
            });
        }
        o(im, "Gp");
        var si = [], am = o((u)=>{
            var p = si.length;
            return si.push(u), p;
        }, "Hp"), nm = o((u, p)=>{
            for(var g = Array(u), h = 0; h < u; ++h){
                var b = h, I = (S(), U)[p + 4 * h >>> 2 >>> 0], C = Jr[I];
                if (C === void 0) throw u = `parameter ${h}`, I = is(I), p = Ye(I), Je(I), new Mt(`${u} has unknown type ${p}`);
                g[b] = C;
            }
            return g;
        }, "Fp"), sm = o((u, p, g)=>{
            var h = [];
            return u = u(h, g), h.length && ((S(), U)[p >>> 2 >>> 0] = We(h)), u;
        }, "qp"), om = {}, wr = o((u)=>{
            var p = om[u];
            return p === void 0 ? Ye(u) : p;
        }, "yr");
        function um(u, p, g) {
            var [h, ...b] = nm(u, p >>> 0);
            p = h.Xc.bind(h);
            var I = b.map((L)=>L.Wc.bind(L));
            u--;
            var C = {
                toValue: Ue
            };
            switch(u = I.map((L, G)=>{
                var ne = `argFromPtr${G}`;
                return C[ne] = L, `${ne}(args${G ? "+" + 8 * G : ""})`;
            }), g){
                case 0:
                    var N = "toValue(handle)";
                    break;
                case 2:
                    N = "new (toValue(handle))";
                    break;
                case 3:
                    N = "";
                    break;
                case 1:
                    C.getStringOrSymbol = wr, N = "toValue(handle)[getStringOrSymbol(methodName)]";
            }
            return N += `(${u})`, h.Cd || (C.toReturnWire = p, C.emval_returnValue = sm, N = `return emval_returnValue(toReturnWire, destructorsRef, ${N})`), N = `return function (handle, methodName, destructorsRef, args) {
  ${N}
  }`, g = new Function(Object.keys(C), N)(...Object.values(C)), N = `methodCaller<(${b.map((L)=>L.name)}) => ${h.name}>`, am(Object.defineProperty(g, "name", {
                value: N
            }));
        }
        o(um, "jp");
        function lm(u, p) {
            return p >>>= 0, (u = Ue(u >>> 0)) == Ue(p);
        }
        o(lm, "Zp");
        function dm(u) {
            return (u >>>= 0) ? (u = wr(u), We(globalThis[u])) : We(globalThis);
        }
        o(dm, "Qp");
        function pm(u) {
            return u = wr(u >>> 0), We(t[u]);
        }
        o(pm, "Yp");
        function cm(u, p) {
            return p >>>= 0, u = Ue(u >>> 0), p = Ue(p), We(u[p]);
        }
        o(cm, "Xp");
        function hm(u) {
            9 < (u >>>= 0) && (wt[u + 1] += 1);
        }
        o(hm, "Jp");
        function Wn(u, p, g, h, b) {
            return si[u >>> 0](p >>> 0, g >>> 0, h >>> 0, b >>> 0);
        }
        o(Wn, "wi");
        function fm(u, p, g, h, b) {
            return Wn(u >>> 0, p >>> 0, g >>> 0, h >>> 0, b >>> 0);
        }
        o(fm, "em");
        function mm() {
            return We([]);
        }
        o(mm, "tm");
        function gm(u) {
            u = Ue(u >>> 0);
            for(var p = Array(u.length), g = 0; g < u.length; g++)p[g] = u[g];
            return We(p);
        }
        o(gm, "rm");
        function ym(u) {
            return We(wr(u >>> 0));
        }
        o(ym, "nm");
        function _m() {
            return We({});
        }
        o(_m, "om");
        function wm(u) {
            for(var p = Ue(u >>>= 0); p.length;){
                var g = p.pop();
                p.pop()(g);
            }
            ei(u);
        }
        o(wm, "im");
        function $m(u, p, g) {
            p >>>= 0, g >>>= 0, u = Ue(u >>> 0), p = Ue(p), g = Ue(g), u[p] = g;
        }
        o($m, "am");
        function bm(u, p) {
            u = -9007199254740992 > u || 9007199254740992 < u ? NaN : Number(u), p >>>= 0, u = new Date(1e3 * u), (S(), B)[p >>> 2 >>> 0] = u.getUTCSeconds(), (S(), B)[p + 4 >>> 2 >>> 0] = u.getUTCMinutes(), (S(), B)[p + 8 >>> 2 >>> 0] = u.getUTCHours(), (S(), B)[p + 12 >>> 2 >>> 0] = u.getUTCDate(), (S(), B)[p + 16 >>> 2 >>> 0] = u.getUTCMonth(), (S(), B)[p + 20 >>> 2 >>> 0] = u.getUTCFullYear() - 1900, (S(), B)[p + 24 >>> 2 >>> 0] = u.getUTCDay(), u = (u.getTime() - Date.UTC(u.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (S(), B)[p + 28 >>> 2 >>> 0] = u;
        }
        o(bm, "sm");
        var Ln = o((u)=>u % 4 == 0 && (u % 100 != 0 || u % 400 == 0), "_i"), Vn = [
            0,
            31,
            60,
            91,
            121,
            152,
            182,
            213,
            244,
            274,
            305,
            335
        ], Gn = [
            0,
            31,
            59,
            90,
            120,
            151,
            181,
            212,
            243,
            273,
            304,
            334
        ];
        function vm(u, p) {
            u = -9007199254740992 > u || 9007199254740992 < u ? NaN : Number(u), p >>>= 0, u = new Date(1e3 * u), (S(), B)[p >>> 2 >>> 0] = u.getSeconds(), (S(), B)[p + 4 >>> 2 >>> 0] = u.getMinutes(), (S(), B)[p + 8 >>> 2 >>> 0] = u.getHours(), (S(), B)[p + 12 >>> 2 >>> 0] = u.getDate(), (S(), B)[p + 16 >>> 2 >>> 0] = u.getMonth(), (S(), B)[p + 20 >>> 2 >>> 0] = u.getFullYear() - 1900, (S(), B)[p + 24 >>> 2 >>> 0] = u.getDay();
            var g = (Ln(u.getFullYear()) ? Vn : Gn)[u.getMonth()] + u.getDate() - 1 | 0;
            (S(), B)[p + 28 >>> 2 >>> 0] = g, (S(), B)[p + 36 >>> 2 >>> 0] = -60 * u.getTimezoneOffset(), g = new Date(u.getFullYear(), 6, 1).getTimezoneOffset();
            var h = new Date(u.getFullYear(), 0, 1).getTimezoneOffset();
            u = 0 | (g != h && u.getTimezoneOffset() == Math.min(h, g)), (S(), B)[p + 32 >>> 2 >>> 0] = u;
        }
        o(vm, "um");
        function xm(u) {
            u >>>= 0;
            var p = new Date((S(), B)[u + 20 >>> 2 >>> 0] + 1900, (S(), B)[u + 16 >>> 2 >>> 0], (S(), B)[u + 12 >>> 2 >>> 0], (S(), B)[u + 8 >>> 2 >>> 0], (S(), B)[u + 4 >>> 2 >>> 0], (S(), B)[u >>> 2 >>> 0], 0), g = (S(), B)[u + 32 >>> 2 >>> 0], h = p.getTimezoneOffset(), b = new Date(p.getFullYear(), 6, 1).getTimezoneOffset(), I = new Date(p.getFullYear(), 0, 1).getTimezoneOffset(), C = Math.min(I, b);
            return 0 > g ? (S(), B)[u + 32 >>> 2 >>> 0] = +(b != I && C == h) : 0 < g != (C == h) && (b = Math.max(I, b), p.setTime(p.getTime() + 6e4 * ((0 < g ? C : b) - h))), (S(), B)[u + 24 >>> 2 >>> 0] = p.getDay(), g = (Ln(p.getFullYear()) ? Vn : Gn)[p.getMonth()] + p.getDate() - 1 | 0, (S(), B)[u + 28 >>> 2 >>> 0] = g, (S(), B)[u >>> 2 >>> 0] = p.getSeconds(), (S(), B)[u + 4 >>> 2 >>> 0] = p.getMinutes(), (S(), B)[u + 8 >>> 2 >>> 0] = p.getHours(), (S(), B)[u + 12 >>> 2 >>> 0] = p.getDate(), (S(), B)[u + 16 >>> 2 >>> 0] = p.getMonth(), (S(), B)[u + 20 >>> 2 >>> 0] = p.getYear(), u = p.getTime(), BigInt(isNaN(u) ? -1 : u / 1e3);
        }
        o(xm, "dm");
        function Hn(u, p, g, h, b, I, C) {
            return a ? be(16, 1, u, p, g, h, b, I, C) : -52;
        }
        o(Hn, "xi");
        function Fn(u, p, g, h, b, I) {
            if (a) return be(17, 1, u, p, g, h, b, I);
        }
        o(Fn, "Si");
        var Gt = {}, Sm = o(()=>performance.timeOrigin + performance.now(), "lm");
        function jn(u, p) {
            if (a) return be(18, 1, u, p);
            if (Gt[u] && (clearTimeout(Gt[u].id), delete Gt[u]), !p) return 0;
            var g = setTimeout(()=>{
                delete Gt[u], mr(()=>us(u, performance.timeOrigin + performance.now()));
            }, p);
            return Gt[u] = {
                id: g,
                be: p
            }, 0;
        }
        o(jn, "Ti");
        function Tm(u, p, g, h) {
            u >>>= 0, p >>>= 0, g >>>= 0, h >>>= 0;
            var b = new Date().getFullYear(), I = new Date(b, 0, 1).getTimezoneOffset();
            b = new Date(b, 6, 1).getTimezoneOffset();
            var C = Math.max(I, b);
            (S(), U)[u >>> 2 >>> 0] = 60 * C, (S(), B)[p >>> 2 >>> 0] = +(I != b), u = (p = o((N)=>{
                var L = Math.abs(N);
                return `UTC${0 <= N ? "-" : "+"}${String(Math.floor(L / 60)).padStart(2, "0")}${String(L % 60).padStart(2, "0")}`;
            }, "l"))(I), p = p(b), b < I ? (dt(u, g, 17), dt(p, h, 17)) : (dt(u, h, 17), dt(p, g, 17));
        }
        o(Tm, "cm");
        var km = o(()=>Date.now(), "pm");
        function Im(u, p, g) {
            return g >>>= 0, 0 <= u && 3 >= u ? (u === 0 ? u = Date.now() : u = performance.timeOrigin + performance.now(), u = Math.round(1e6 * u), (S(), Y)[g >>> 3 >>> 0] = BigInt(u), 0) : 28;
        }
        o(Im, "fm");
        var oi = [], Kn = o((u, p)=>{
            oi.length = 0;
            for(var g; g = (S(), X)[u++ >>> 0];){
                var h = g != 105;
                p += (h &= g != 112) && p % 8 ? 4 : 0, oi.push(g == 112 ? (S(), U)[p >>> 2 >>> 0] : g == 106 ? (S(), Y)[p >>> 3 >>> 0] : g == 105 ? (S(), B)[p >>> 2 >>> 0] : (S(), te)[p >>> 3 >>> 0]), p += h ? 8 : 4;
            }
            return oi;
        }, "Ii");
        function Em(u, p, g) {
            return u >>>= 0, p = Kn(p >>> 0, g >>> 0), mi[u](...p);
        }
        o(Em, "hm");
        function zm(u, p, g) {
            return u >>>= 0, p = Kn(p >>> 0, g >>> 0), mi[u](...p);
        }
        o(zm, "gm");
        var Cm = o(()=>{}, "ym");
        function Am(u, p) {
            return z(Te(u >>> 0, p >>> 0));
        }
        o(Am, "bm");
        var Om = o(()=>{
            throw Ze += 1, "unwind";
        }, "wm");
        function Rm() {
            return 4294901760;
        }
        o(Rm, "_m");
        var Bm = o(()=>navigator.hardwareConcurrency, "vm"), $t = {}, $r = o((u)=>{
            var p;
            return (p = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(u)) ? +p[1] : (p = /:(\d+):\d+(?:\)|$)/.exec(u)) ? 2147483648 | +p[1] : 0;
        }, "br"), Qn = o((u)=>{
            for (var p of u)(u = $r(p)) && ($t[u] = p);
        }, "Ci");
        function Nm() {
            var u = Error().stack.toString().split(`
`);
            return u[0] == "Error" && u.shift(), Qn(u), $t.sd = $r(u[3]), $t.Md = u, $t.sd;
        }
        o(Nm, "$m");
        function br(u) {
            if (!(u = $t[u >>> 0])) return 0;
            var p;
            if (p = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(u)) u = p[1];
            else if (p = /^\s+at (.*) \(.*\)$/.exec(u)) u = p[1];
            else {
                if (!(p = /^(.+?)@/.exec(u))) return 0;
                u = p[1];
            }
            Je(br.td ?? 0), p = fr(u) + 1;
            var g = Ht(p);
            return g && dt(u, g, p), br.td = g, br.td;
        }
        o(br, "wr");
        function Mm(u) {
            u >>>= 0;
            var p = (S(), X).length;
            if (u <= p || 4294901760 < u) return !1;
            for(var g = 1; 4 >= g; g *= 2){
                var h = p * (1 + .2 / g);
                h = Math.min(h, u + 100663296);
                e: {
                    h = (Math.min(4294901760, 65536 * Math.ceil(Math.max(u, h) / 65536)) - lt.buffer.byteLength + 65535) / 65536 | 0;
                    try {
                        lt.grow(h), V();
                        var b = 1;
                        break e;
                    } catch  {}
                    b = void 0;
                }
                if (b) return !0;
            }
            return !1;
        }
        o(Mm, "xm");
        function Dm(u, p, g) {
            if (u >>>= 0, p >>>= 0, $t.sd == u) var h = $t.Md;
            else (h = Error().stack.toString().split(`
`))[0] == "Error" && h.shift(), Qn(h);
            for(var b = 3; h[b] && $r(h[b]) != u;)++b;
            for(u = 0; u < g && h[u + b]; ++u)(S(), B)[p + 4 * u >>> 2 >>> 0] = $r(h[u + b]);
            return u;
        }
        o(Dm, "Sm");
        var ui, li = {}, Zn = o(()=>{
            if (!ui) {
                var u, p = {
                    USER: "web_user",
                    LOGNAME: "web_user",
                    PATH: "/",
                    PWD: "/",
                    HOME: "/home/web_user",
                    LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
                    _: "./this.program"
                };
                for(u in li)li[u] === void 0 ? delete p[u] : p[u] = li[u];
                var g = [];
                for(u in p)g.push(`${u}=${p[u]}`);
                ui = g;
            }
            return ui;
        }, "Ai");
        function Yn(u, p) {
            if (a) return be(19, 1, u, p);
            u >>>= 0, p >>>= 0;
            var g, h = 0, b = 0;
            for (g of Zn()){
                var I = p + h;
                (S(), U)[u + b >>> 2 >>> 0] = I, h += dt(g, I, 1 / 0) + 1, b += 4;
            }
            return 0;
        }
        o(Yn, "Ei");
        function Xn(u, p) {
            if (a) return be(20, 1, u, p);
            u >>>= 0, p >>>= 0;
            var g = Zn();
            for (var h of ((S(), U)[u >>> 2 >>> 0] = g.length, u = 0, g))u += fr(h) + 1;
            return (S(), U)[p >>> 2 >>> 0] = u, 0;
        }
        o(Xn, "ki");
        function Jn(u) {
            return a ? be(21, 1, u) : 52;
        }
        o(Jn, "Pi");
        function es(u, p, g, h) {
            return a ? be(22, 1, u, p, g, h) : 52;
        }
        o(es, "Oi");
        function ts(u, p, g, h) {
            return a ? be(23, 1, u, p, g, h) : 70;
        }
        o(ts, "zi");
        var Um = [
            null,
            [],
            []
        ];
        function rs(u, p, g, h) {
            if (a) return be(24, 1, u, p, g, h);
            p >>>= 0, g >>>= 0, h >>>= 0;
            for(var b = 0, I = 0; I < g; I++){
                var C = (S(), U)[p >>> 2 >>> 0], N = (S(), U)[p + 4 >>> 2 >>> 0];
                p += 8;
                for(var L = 0; L < N; L++){
                    var G = u, ne = (S(), X)[C + L >>> 0], ce = Um[G];
                    ne === 0 || ne === 10 ? ((G === 1 ? k : z)($n(ce)), ce.length = 0) : ce.push(ne);
                }
                b += N;
            }
            return (S(), U)[h >>> 2 >>> 0] = b, 0;
        }
        o(rs, "Di");
        function Pm(u) {
            return u >>> 0;
        }
        o(Pm, "Im"), a || (function() {
            for(var u = t.numThreads - 1; u--;)hn();
            Se.push(async ()=>{
                var p = (async function() {
                    if (!a) return Promise.all(ut.map(cn));
                })();
                $e++, await p, --$e == 0 && Ce && (p = Ce, Ce = null, p());
            });
        })(), a || (lt = new WebAssembly.Memory({
            initial: 256,
            maximum: 65536,
            shared: !0
        }), V()), t.wasmBinary && (y = t.wasmBinary), t.stackSave = ()=>oe(), t.stackRestore = (u)=>se(u), t.stackAlloc = (u)=>ci(u), t.setValue = function(u, p, g = "i8") {
            switch(g.endsWith("*") && (g = "*"), g){
                case "i1":
                case "i8":
                    (S(), W)[u >>> 0] = p;
                    break;
                case "i16":
                    (S(), F)[u >>> 1 >>> 0] = p;
                    break;
                case "i32":
                    (S(), B)[u >>> 2 >>> 0] = p;
                    break;
                case "i64":
                    (S(), Y)[u >>> 3 >>> 0] = BigInt(p);
                    break;
                case "float":
                    (S(), H)[u >>> 2 >>> 0] = p;
                    break;
                case "double":
                    (S(), te)[u >>> 3 >>> 0] = p;
                    break;
                case "*":
                    (S(), U)[u >>> 2 >>> 0] = p;
                    break;
                default:
                    ue(`invalid type for setValue: ${g}`);
            }
        }, t.getValue = function(u, p = "i8") {
            switch(p.endsWith("*") && (p = "*"), p){
                case "i1":
                case "i8":
                    return (S(), W)[u >>> 0];
                case "i16":
                    return (S(), F)[u >>> 1 >>> 0];
                case "i32":
                    return (S(), B)[u >>> 2 >>> 0];
                case "i64":
                    return (S(), Y)[u >>> 3 >>> 0];
                case "float":
                    return (S(), H)[u >>> 2 >>> 0];
                case "double":
                    return (S(), te)[u >>> 3 >>> 0];
                case "*":
                    return (S(), U)[u >>> 2 >>> 0];
                default:
                    ue(`invalid type for getValue: ${p}`);
            }
        }, t.UTF8ToString = Te, t.stringToUTF8 = dt, t.lengthBytesUTF8 = fr;
        var is, as, vr, Je, Ht, di, ns, ss, os, pi, us, ls, le, Ft, ds, se, ci, oe, ps, hi, cs, hs, fs, fi, ms, gs, ys, _s, ws, $s, bs, vs, xs, Ss, Ts, ks, Is, Es, zs, Cs, As, Os, Rs, Bs, Ns, Ms, Ds, Us, Ps, qs, Ws, Ls, Vs, Gs, Hs, Fs, js, Ks, Qs, Zs, Ys, Xs, Js, eo, it, qm = [
            Kr,
            un,
            gn,
            bn,
            vn,
            xn,
            Sn,
            Tn,
            kn,
            In,
            En,
            zn,
            Cn,
            An,
            On,
            Rn,
            Hn,
            Fn,
            jn,
            Yn,
            Xn,
            Jn,
            es,
            ts,
            rs
        ], mi = {
            929356: (u, p, g, h, b)=>{
                if (t === void 0 || !t.Zc) return 1;
                if ((u = Te(Number(u >>> 0))).startsWith("./") && (u = u.substring(2)), !(u = t.Zc.get(u))) return 2;
                if (p = Number(p >>> 0), g = Number(g >>> 0), h = Number(h >>> 0), p + g > u.byteLength) return 3;
                try {
                    let I = u.subarray(p, p + g);
                    switch(b){
                        case 0:
                            (S(), X).set(I, h >>> 0);
                            break;
                        case 1:
                            t.Xd ? t.Xd(h, I) : t.Ld(h, I);
                            break;
                        default:
                            return 4;
                    }
                    return 0;
                } catch  {
                    return 4;
                }
            },
            930180: (u, p, g)=>{
                t.xd(u, (S(), X).subarray(p >>> 0, p + g >>> 0));
            },
            930244: ()=>t.Zd(),
            930286: (u)=>{
                t.vd(u);
            },
            930323: ()=>{
                t.Ed();
            },
            930354: ()=>{
                t.Fd();
            },
            930383: ()=>{
                t.Jd();
            },
            930408: (u)=>t.Dd(u),
            930441: (u)=>t.Hd(u),
            930473: (u, p, g)=>{
                t.jd(Number(u), Number(p), Number(g), !0);
            },
            930536: (u, p, g)=>{
                t.jd(Number(u), Number(p), Number(g));
            },
            930593: ()=>typeof wasmOffsetConverter < "u",
            930650: (u)=>{
                t.ac("Abs", u, void 0);
            },
            930701: (u)=>{
                t.ac("Neg", u, void 0);
            },
            930752: (u)=>{
                t.ac("Floor", u, void 0);
            },
            930805: (u)=>{
                t.ac("Ceil", u, void 0);
            },
            930857: (u)=>{
                t.ac("Reciprocal", u, void 0);
            },
            930915: (u)=>{
                t.ac("Sqrt", u, void 0);
            },
            930967: (u)=>{
                t.ac("Exp", u, void 0);
            },
            931018: (u)=>{
                t.ac("Erf", u, void 0);
            },
            931069: (u)=>{
                t.ac("Sigmoid", u, void 0);
            },
            931124: (u, p, g)=>{
                t.ac("HardSigmoid", u, {
                    alpha: p,
                    beta: g
                });
            },
            931203: (u)=>{
                t.ac("Log", u, void 0);
            },
            931254: (u)=>{
                t.ac("Sin", u, void 0);
            },
            931305: (u)=>{
                t.ac("Cos", u, void 0);
            },
            931356: (u)=>{
                t.ac("Tan", u, void 0);
            },
            931407: (u)=>{
                t.ac("Asin", u, void 0);
            },
            931459: (u)=>{
                t.ac("Acos", u, void 0);
            },
            931511: (u)=>{
                t.ac("Atan", u, void 0);
            },
            931563: (u)=>{
                t.ac("Sinh", u, void 0);
            },
            931615: (u)=>{
                t.ac("Cosh", u, void 0);
            },
            931667: (u)=>{
                t.ac("Asinh", u, void 0);
            },
            931720: (u)=>{
                t.ac("Acosh", u, void 0);
            },
            931773: (u)=>{
                t.ac("Atanh", u, void 0);
            },
            931826: (u)=>{
                t.ac("Tanh", u, void 0);
            },
            931878: (u)=>{
                t.ac("Not", u, void 0);
            },
            931929: (u, p, g)=>{
                t.ac("Clip", u, {
                    min: p,
                    max: g
                });
            },
            931998: (u)=>{
                t.ac("Clip", u, void 0);
            },
            932050: (u, p)=>{
                t.ac("Elu", u, {
                    alpha: p
                });
            },
            932108: (u)=>{
                t.ac("Gelu", u, void 0);
            },
            932160: (u)=>{
                t.ac("Relu", u, void 0);
            },
            932212: (u, p)=>{
                t.ac("LeakyRelu", u, {
                    alpha: p
                });
            },
            932276: (u, p)=>{
                t.ac("ThresholdedRelu", u, {
                    alpha: p
                });
            },
            932346: (u, p)=>{
                t.ac("Cast", u, {
                    to: p
                });
            },
            932404: (u)=>{
                t.ac("Add", u, void 0);
            },
            932455: (u)=>{
                t.ac("Sub", u, void 0);
            },
            932506: (u)=>{
                t.ac("Mul", u, void 0);
            },
            932557: (u)=>{
                t.ac("Div", u, void 0);
            },
            932608: (u)=>{
                t.ac("Pow", u, void 0);
            },
            932659: (u)=>{
                t.ac("Equal", u, void 0);
            },
            932712: (u)=>{
                t.ac("Greater", u, void 0);
            },
            932767: (u)=>{
                t.ac("GreaterOrEqual", u, void 0);
            },
            932829: (u)=>{
                t.ac("Less", u, void 0);
            },
            932881: (u)=>{
                t.ac("LessOrEqual", u, void 0);
            },
            932940: (u, p, g, h, b)=>{
                t.ac("ReduceMean", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933115: (u, p, g, h, b)=>{
                t.ac("ReduceMax", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933289: (u, p, g, h, b)=>{
                t.ac("ReduceMin", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933463: (u, p, g, h, b)=>{
                t.ac("ReduceProd", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933638: (u, p, g, h, b)=>{
                t.ac("ReduceSum", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933812: (u, p, g, h, b)=>{
                t.ac("ReduceL1", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            933985: (u, p, g, h, b)=>{
                t.ac("ReduceL2", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            934158: (u, p, g, h, b)=>{
                t.ac("ReduceLogSum", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            934335: (u, p, g, h, b)=>{
                t.ac("ReduceSumSquare", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            934515: (u, p, g, h, b)=>{
                t.ac("ReduceLogSumExp", u, {
                    keepDims: !!p,
                    noopWithEmptyAxes: !!g,
                    axes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            934695: (u)=>{
                t.ac("Where", u, void 0);
            },
            934748: (u, p, g)=>{
                t.ac("Transpose", u, {
                    perm: p ? Array.from((S(), B).subarray(Number(p) >>> 0, Number(g) >>> 0)) : []
                });
            },
            934872: (u, p, g, h)=>{
                t.ac("DepthToSpace", u, {
                    blocksize: p,
                    mode: Te(g),
                    format: h ? "NHWC" : "NCHW"
                });
            },
            935005: (u, p, g, h)=>{
                t.ac("DepthToSpace", u, {
                    blocksize: p,
                    mode: Te(g),
                    format: h ? "NHWC" : "NCHW"
                });
            },
            935138: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we, ct)=>{
                t.ac("ConvTranspose", u, {
                    format: L ? "NHWC" : "NCHW",
                    autoPad: p,
                    dilations: [
                        g
                    ],
                    group: h,
                    kernelShape: [
                        b
                    ],
                    pads: [
                        I,
                        C
                    ],
                    strides: [
                        N
                    ],
                    wIsConst: o(()=>!!(S(), W)[G >>> 0], "wIsConst"),
                    outputPadding: ne ? Array.from((S(), B).subarray(Number(ne) >>> 0, Number(ce) >>> 0)) : [],
                    outputShape: ge ? Array.from((S(), B).subarray(Number(ge) >>> 0, Number(we) >>> 0)) : [],
                    activation: Te(ct)
                });
            },
            935571: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("ConvTranspose", u, {
                    format: N ? "NHWC" : "NCHW",
                    autoPad: p,
                    dilations: Array.from((S(), B).subarray(Number(g) >>> 0, 2 + (Number(g) >>> 0) >>> 0)),
                    group: h,
                    kernelShape: Array.from((S(), B).subarray(Number(b) >>> 0, 2 + (Number(b) >>> 0) >>> 0)),
                    pads: Array.from((S(), B).subarray(Number(I) >>> 0, 4 + (Number(I) >>> 0) >>> 0)),
                    strides: Array.from((S(), B).subarray(Number(C) >>> 0, 2 + (Number(C) >>> 0) >>> 0)),
                    wIsConst: o(()=>!!(S(), W)[L >>> 0], "wIsConst"),
                    outputPadding: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    outputShape: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : [],
                    activation: Te(we)
                });
            },
            936232: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we, ct)=>{
                t.ac("ConvTranspose", u, {
                    format: L ? "NHWC" : "NCHW",
                    autoPad: p,
                    dilations: [
                        g
                    ],
                    group: h,
                    kernelShape: [
                        b
                    ],
                    pads: [
                        I,
                        C
                    ],
                    strides: [
                        N
                    ],
                    wIsConst: o(()=>!!(S(), W)[G >>> 0], "wIsConst"),
                    outputPadding: ne ? Array.from((S(), B).subarray(Number(ne) >>> 0, Number(ce) >>> 0)) : [],
                    outputShape: ge ? Array.from((S(), B).subarray(Number(ge) >>> 0, Number(we) >>> 0)) : [],
                    activation: Te(ct)
                });
            },
            936665: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("ConvTranspose", u, {
                    format: N ? "NHWC" : "NCHW",
                    autoPad: p,
                    dilations: Array.from((S(), B).subarray(Number(g) >>> 0, 2 + (Number(g) >>> 0) >>> 0)),
                    group: h,
                    kernelShape: Array.from((S(), B).subarray(Number(b) >>> 0, 2 + (Number(b) >>> 0) >>> 0)),
                    pads: Array.from((S(), B).subarray(Number(I) >>> 0, 4 + (Number(I) >>> 0) >>> 0)),
                    strides: Array.from((S(), B).subarray(Number(C) >>> 0, 2 + (Number(C) >>> 0) >>> 0)),
                    wIsConst: o(()=>!!(S(), W)[L >>> 0], "wIsConst"),
                    outputPadding: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    outputShape: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : [],
                    activation: Te(we)
                });
            },
            937326: (u, p)=>{
                t.ac("GlobalAveragePool", u, {
                    format: p ? "NHWC" : "NCHW"
                });
            },
            937417: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("AveragePool", u, {
                    format: we ? "NHWC" : "NCHW",
                    auto_pad: p,
                    ceil_mode: g,
                    count_include_pad: h,
                    storage_order: b,
                    dilations: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : [],
                    kernel_shape: N ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(L) >>> 0)) : [],
                    pads: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    strides: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : []
                });
            },
            937896: (u, p)=>{
                t.ac("GlobalAveragePool", u, {
                    format: p ? "NHWC" : "NCHW"
                });
            },
            937987: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("AveragePool", u, {
                    format: we ? "NHWC" : "NCHW",
                    auto_pad: p,
                    ceil_mode: g,
                    count_include_pad: h,
                    storage_order: b,
                    dilations: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : [],
                    kernel_shape: N ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(L) >>> 0)) : [],
                    pads: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    strides: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : []
                });
            },
            938466: (u, p)=>{
                t.ac("GlobalMaxPool", u, {
                    format: p ? "NHWC" : "NCHW"
                });
            },
            938553: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("MaxPool", u, {
                    format: we ? "NHWC" : "NCHW",
                    auto_pad: p,
                    ceil_mode: g,
                    count_include_pad: h,
                    storage_order: b,
                    dilations: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : [],
                    kernel_shape: N ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(L) >>> 0)) : [],
                    pads: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    strides: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : []
                });
            },
            939028: (u, p)=>{
                t.ac("GlobalMaxPool", u, {
                    format: p ? "NHWC" : "NCHW"
                });
            },
            939115: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we)=>{
                t.ac("MaxPool", u, {
                    format: we ? "NHWC" : "NCHW",
                    auto_pad: p,
                    ceil_mode: g,
                    count_include_pad: h,
                    storage_order: b,
                    dilations: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : [],
                    kernel_shape: N ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(L) >>> 0)) : [],
                    pads: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    strides: ce ? Array.from((S(), B).subarray(Number(ce) >>> 0, Number(ge) >>> 0)) : []
                });
            },
            939590: (u, p, g, h, b)=>{
                t.ac("Gemm", u, {
                    alpha: p,
                    beta: g,
                    transA: h,
                    transB: b
                });
            },
            939694: (u)=>{
                t.ac("MatMul", u, void 0);
            },
            939748: (u, p, g, h)=>{
                t.ac("ArgMax", u, {
                    keepDims: !!p,
                    selectLastIndex: !!g,
                    axis: h
                });
            },
            939856: (u, p, g, h)=>{
                t.ac("ArgMin", u, {
                    keepDims: !!p,
                    selectLastIndex: !!g,
                    axis: h
                });
            },
            939964: (u, p)=>{
                t.ac("Softmax", u, {
                    axis: p
                });
            },
            940027: (u, p)=>{
                t.ac("Concat", u, {
                    axis: p
                });
            },
            940087: (u, p, g, h, b)=>{
                t.ac("Split", u, {
                    axis: p,
                    numOutputs: g,
                    splitSizes: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            940243: (u)=>{
                t.ac("Expand", u, void 0);
            },
            940297: (u, p)=>{
                t.ac("Gather", u, {
                    axis: Number(p)
                });
            },
            940368: (u, p)=>{
                t.ac("GatherElements", u, {
                    axis: Number(p)
                });
            },
            940447: (u, p)=>{
                t.ac("GatherND", u, {
                    batch_dims: Number(p)
                });
            },
            940526: (u, p, g, h, b, I, C, N, L, G, ne)=>{
                t.ac("Resize", u, {
                    antialias: p,
                    axes: g ? Array.from((S(), B).subarray(Number(g) >>> 0, Number(h) >>> 0)) : [],
                    coordinateTransformMode: Te(b),
                    cubicCoeffA: I,
                    excludeOutside: C,
                    extrapolationValue: N,
                    keepAspectRatioPolicy: Te(L),
                    mode: Te(G),
                    nearestMode: Te(ne)
                });
            },
            940888: (u, p, g, h, b, I, C)=>{
                t.ac("Slice", u, {
                    starts: p ? Array.from((S(), B).subarray(Number(p) >>> 0, Number(g) >>> 0)) : [],
                    ends: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : [],
                    axes: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : []
                });
            },
            941152: (u)=>{
                t.ac("Tile", u, void 0);
            },
            941204: (u, p, g)=>{
                t.ac("InstanceNormalization", u, {
                    epsilon: p,
                    format: g ? "NHWC" : "NCHW"
                });
            },
            941318: (u, p, g)=>{
                t.ac("InstanceNormalization", u, {
                    epsilon: p,
                    format: g ? "NHWC" : "NCHW"
                });
            },
            941432: (u)=>{
                t.ac("Range", u, void 0);
            },
            941485: (u, p)=>{
                t.ac("Einsum", u, {
                    equation: Te(p)
                });
            },
            941566: (u, p, g, h, b)=>{
                t.ac("Pad", u, {
                    mode: p,
                    value: g,
                    pads: h ? Array.from((S(), B).subarray(Number(h) >>> 0, Number(b) >>> 0)) : []
                });
            },
            941709: (u, p, g, h, b, I)=>{
                t.ac("BatchNormalization", u, {
                    epsilon: p,
                    momentum: g,
                    spatial: !!b,
                    trainingMode: !!h,
                    format: I ? "NHWC" : "NCHW"
                });
            },
            941878: (u, p, g, h, b, I)=>{
                t.ac("BatchNormalization", u, {
                    epsilon: p,
                    momentum: g,
                    spatial: !!b,
                    trainingMode: !!h,
                    format: I ? "NHWC" : "NCHW"
                });
            },
            942047: (u, p, g)=>{
                t.ac("CumSum", u, {
                    exclusive: Number(p),
                    reverse: Number(g)
                });
            },
            942144: (u, p, g)=>{
                t.ac("DequantizeLinear", u, {
                    axis: p,
                    blockSize: g
                });
            },
            942234: (u, p, g, h, b)=>{
                t.ac("GridSample", u, {
                    align_corners: p,
                    mode: Te(g),
                    padding_mode: Te(h),
                    format: b ? "NHWC" : "NCHW"
                });
            },
            942404: (u, p, g, h, b)=>{
                t.ac("GridSample", u, {
                    align_corners: p,
                    mode: Te(g),
                    padding_mode: Te(h),
                    format: b ? "NHWC" : "NCHW"
                });
            },
            942574: (u, p)=>{
                t.ac("ScatterND", u, {
                    reduction: Te(p)
                });
            },
            942659: (u, p, g, h, b, I, C, N, L)=>{
                t.ac("Attention", u, {
                    numHeads: p,
                    isUnidirectional: g,
                    maskFilterValue: h,
                    scale: b,
                    doRotary: I,
                    qkvHiddenSizes: C ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(N) + C >>> 0)) : [],
                    pastPresentShareBuffer: !!L
                });
            },
            942931: (u)=>{
                t.ac("BiasAdd", u, void 0);
            },
            942986: (u)=>{
                t.ac("BiasSplitGelu", u, void 0);
            },
            943047: (u)=>{
                t.ac("FastGelu", u, void 0);
            },
            943103: (u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we, ct, gi)=>{
                t.ac("Conv", u, {
                    format: ce ? "NHWC" : "NCHW",
                    auto_pad: p,
                    dilations: g ? Array.from((S(), B).subarray(Number(g) >>> 0, Number(h) >>> 0)) : [],
                    group: b,
                    kernel_shape: I ? Array.from((S(), B).subarray(Number(I) >>> 0, Number(C) >>> 0)) : [],
                    pads: N ? Array.from((S(), B).subarray(Number(N) >>> 0, Number(L) >>> 0)) : [],
                    strides: G ? Array.from((S(), B).subarray(Number(G) >>> 0, Number(ne) >>> 0)) : [],
                    w_is_const: o(()=>!!(S(), W)[Number(ge) >>> 0], "w_is_const"),
                    activation: Te(we),
                    activation_params: ct ? Array.from((S(), H).subarray(Number(ct) >>> 0, Number(gi) >>> 0)) : []
                });
            },
            943687: (u)=>{
                t.ac("Gelu", u, void 0);
            },
            943739: (u, p, g, h, b, I, C, N, L)=>{
                t.ac("GroupQueryAttention", u, {
                    numHeads: p,
                    kvNumHeads: g,
                    scale: h,
                    softcap: b,
                    doRotary: I,
                    rotaryInterleaved: C,
                    smoothSoftmax: N,
                    localWindowSize: L
                });
            },
            943956: (u, p, g, h)=>{
                t.ac("LayerNormalization", u, {
                    axis: p,
                    epsilon: g,
                    simplified: !!h
                });
            },
            944067: (u, p, g, h)=>{
                t.ac("LayerNormalization", u, {
                    axis: p,
                    epsilon: g,
                    simplified: !!h
                });
            },
            944178: (u, p, g, h, b, I)=>{
                t.ac("MatMulNBits", u, {
                    k: p,
                    n: g,
                    accuracyLevel: h,
                    bits: b,
                    blockSize: I
                });
            },
            944305: (u, p, g, h, b, I)=>{
                t.ac("MultiHeadAttention", u, {
                    numHeads: p,
                    isUnidirectional: g,
                    maskFilterValue: h,
                    scale: b,
                    doRotary: I
                });
            },
            944464: (u, p)=>{
                t.ac("QuickGelu", u, {
                    alpha: p
                });
            },
            944528: (u, p, g, h, b)=>{
                t.ac("RotaryEmbedding", u, {
                    interleaved: !!p,
                    numHeads: g,
                    rotaryEmbeddingDim: h,
                    scale: b
                });
            },
            944667: (u, p, g)=>{
                t.ac("SkipLayerNormalization", u, {
                    epsilon: p,
                    simplified: !!g
                });
            },
            944769: (u, p, g)=>{
                t.ac("SkipLayerNormalization", u, {
                    epsilon: p,
                    simplified: !!g
                });
            },
            944871: (u, p, g, h)=>{
                t.ac("GatherBlockQuantized", u, {
                    gatherAxis: p,
                    quantizeAxis: g,
                    blockSize: h
                });
            },
            944992: (u)=>{
                t.Id(u);
            },
            945026: (u, p)=>t.Kd(Number(u), Number(p), t.$c.Nd, t.$c.errors)
        };
        function Wm(u, p, g) {
            return qn(async ()=>{
                await t.Gd(Number(u), Number(p), Number(g));
            });
        }
        o(Wm, "Am");
        function Lm() {
            return typeof wasmOffsetConverter < "u";
        }
        o(Lm, "Em");
        function Vm(u, p, g, h) {
            var b = oe();
            try {
                return vs(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(Vm, "km");
        function Gm(u, p, g) {
            var h = oe();
            try {
                return _s(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                le(1, 0);
            }
        }
        o(Gm, "Pm");
        function Hm(u, p, g) {
            var h = oe();
            try {
                fs(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                le(1, 0);
            }
        }
        o(Hm, "Om");
        function Fm(u, p) {
            var g = oe();
            try {
                return fi(u, p);
            } catch (h) {
                if (se(g), h !== h + 0) throw h;
                le(1, 0);
            }
        }
        o(Fm, "zm");
        function jm(u) {
            var p = oe();
            try {
                ms(u);
            } catch (g) {
                if (se(p), g !== g + 0) throw g;
                le(1, 0);
            }
        }
        o(jm, "Dm");
        function Km(u, p, g, h, b, I, C) {
            var N = oe();
            try {
                return $s(u, p, g, h, b, I, C);
            } catch (L) {
                if (se(N), L !== L + 0) throw L;
                le(1, 0);
            }
        }
        o(Km, "Bm");
        function Qm(u, p) {
            var g = oe();
            try {
                xs(u, p);
            } catch (h) {
                if (se(g), h !== h + 0) throw h;
                le(1, 0);
            }
        }
        o(Qm, "Mm");
        function Zm(u, p, g, h, b, I) {
            var C = oe();
            try {
                gs(u, p, g, h, b, I);
            } catch (N) {
                if (se(C), N !== N + 0) throw N;
                le(1, 0);
            }
        }
        o(Zm, "Rm");
        function Ym(u, p, g, h) {
            var b = oe();
            try {
                bs(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(Ym, "Um");
        function Xm(u, p, g, h, b) {
            var I = oe();
            try {
                ys(u, p, g, h, b);
            } catch (C) {
                if (se(I), C !== C + 0) throw C;
                le(1, 0);
            }
        }
        o(Xm, "Nm");
        function Jm(u, p, g, h, b, I, C) {
            var N = oe();
            try {
                Ts(u, p, g, h, b, I, C);
            } catch (L) {
                if (se(N), L !== L + 0) throw L;
                le(1, 0);
            }
        }
        o(Jm, "Vm");
        function eg(u, p, g, h, b, I, C) {
            var N = oe();
            try {
                ks(u, p, g, h, b, I, C);
            } catch (L) {
                if (se(N), L !== L + 0) throw L;
                le(1, 0);
            }
        }
        o(eg, "Lm");
        function tg(u, p, g, h, b, I, C, N) {
            var L = oe();
            try {
                Cs(u, p, g, h, b, I, C, N);
            } catch (G) {
                if (se(L), G !== G + 0) throw G;
                le(1, 0);
            }
        }
        o(tg, "Wm");
        function rg(u, p, g, h, b) {
            var I = oe();
            try {
                return Ss(u, p, g, h, b);
            } catch (C) {
                if (se(I), C !== C + 0) throw C;
                le(1, 0);
            }
        }
        o(rg, "Gm");
        function ig(u, p, g, h, b, I, C, N) {
            var L = oe();
            try {
                As(u, p, g, h, b, I, C, N);
            } catch (G) {
                if (se(L), G !== G + 0) throw G;
                le(1, 0);
            }
        }
        o(ig, "Hm");
        function ag(u, p, g, h, b, I, C, N, L, G, ne, ce) {
            var ge = oe();
            try {
                Is(u, p, g, h, b, I, C, N, L, G, ne, ce);
            } catch (we) {
                if (se(ge), we !== we + 0) throw we;
                le(1, 0);
            }
        }
        o(ag, "Fm");
        function ng(u, p, g, h, b, I) {
            var C = oe();
            try {
                return Es(u, p, g, h, b, I);
            } catch (N) {
                if (se(C), N !== N + 0) throw N;
                le(1, 0);
            }
        }
        o(ng, "qm");
        function sg(u, p, g) {
            var h = oe();
            try {
                return Os(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                return le(1, 0), 0n;
            }
        }
        o(sg, "Km");
        function og(u, p, g, h, b, I, C, N, L) {
            var G = oe();
            try {
                ws(u, p, g, h, b, I, C, N, L);
            } catch (ne) {
                if (se(G), ne !== ne + 0) throw ne;
                le(1, 0);
            }
        }
        o(og, "jm");
        function ug(u) {
            var p = oe();
            try {
                return Rs(u);
            } catch (g) {
                if (se(p), g !== g + 0) throw g;
                le(1, 0);
            }
        }
        o(ug, "Zm");
        function lg(u, p, g) {
            var h = oe();
            try {
                return Bs(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                le(1, 0);
            }
        }
        o(lg, "Qm");
        function dg(u, p) {
            var g = oe();
            try {
                return Zs(u, p);
            } catch (h) {
                if (se(g), h !== h + 0) throw h;
                return le(1, 0), 0n;
            }
        }
        o(dg, "Ym");
        function pg(u, p, g, h, b) {
            var I = oe();
            try {
                Ns(u, p, g, h, b);
            } catch (C) {
                if (se(I), C !== C + 0) throw C;
                le(1, 0);
            }
        }
        o(pg, "Xm");
        function cg(u) {
            var p = oe();
            try {
                return Ms(u);
            } catch (g) {
                if (se(p), g !== g + 0) throw g;
                return le(1, 0), 0n;
            }
        }
        o(cg, "Jm");
        function hg(u, p, g, h, b, I) {
            var C = oe();
            try {
                return Ls(u, p, g, h, b, I);
            } catch (N) {
                if (se(C), N !== N + 0) throw N;
                le(1, 0);
            }
        }
        o(hg, "ef");
        function fg(u, p, g, h, b, I) {
            var C = oe();
            try {
                return Vs(u, p, g, h, b, I);
            } catch (N) {
                if (se(C), N !== N + 0) throw N;
                le(1, 0);
            }
        }
        o(fg, "tf");
        function mg(u, p, g, h, b, I, C, N) {
            var L = oe();
            try {
                return zs(u, p, g, h, b, I, C, N);
            } catch (G) {
                if (se(L), G !== G + 0) throw G;
                le(1, 0);
            }
        }
        o(mg, "rf");
        function gg(u, p, g, h, b) {
            var I = oe();
            try {
                return Gs(u, p, g, h, b);
            } catch (C) {
                if (se(I), C !== C + 0) throw C;
                return le(1, 0), 0n;
            }
        }
        o(gg, "nf");
        function yg(u, p, g, h) {
            var b = oe();
            try {
                return Hs(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(yg, "of");
        function _g(u, p, g, h) {
            var b = oe();
            try {
                return Fs(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(_g, "af");
        function wg(u, p, g, h, b, I, C, N, L, G, ne, ce) {
            var ge = oe();
            try {
                return js(u, p, g, h, b, I, C, N, L, G, ne, ce);
            } catch (we) {
                if (se(ge), we !== we + 0) throw we;
                le(1, 0);
            }
        }
        o(wg, "sf");
        function $g(u, p, g, h, b, I, C, N, L, G, ne) {
            var ce = oe();
            try {
                qs(u, p, g, h, b, I, C, N, L, G, ne);
            } catch (ge) {
                if (se(ce), ge !== ge + 0) throw ge;
                le(1, 0);
            }
        }
        o($g, "uf");
        function bg(u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we, ct, gi) {
            var Ig = oe();
            try {
                Ws(u, p, g, h, b, I, C, N, L, G, ne, ce, ge, we, ct, gi);
            } catch (yi) {
                if (se(Ig), yi !== yi + 0) throw yi;
                le(1, 0);
            }
        }
        o(bg, "df");
        function vg(u, p, g, h) {
            var b = oe();
            try {
                return Ks(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(vg, "lf");
        function xg(u, p, g, h, b) {
            var I = oe();
            try {
                return Qs(u, p, g, h, b);
            } catch (C) {
                if (se(I), C !== C + 0) throw C;
                le(1, 0);
            }
        }
        o(xg, "cf");
        function Sg(u, p, g) {
            var h = oe();
            try {
                return Ds(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                le(1, 0);
            }
        }
        o(Sg, "pf");
        function Tg(u, p, g) {
            var h = oe();
            try {
                return Us(u, p, g);
            } catch (b) {
                if (se(h), b !== b + 0) throw b;
                le(1, 0);
            }
        }
        o(Tg, "mf");
        function kg(u, p, g, h) {
            var b = oe();
            try {
                Ps(u, p, g, h);
            } catch (I) {
                if (se(b), I !== I + 0) throw I;
                le(1, 0);
            }
        }
        o(kg, "ff");
        function xr() {
            if (0 < $e) Ce = xr;
            else if (a) v?.(t), re();
            else {
                for(var u = Se; 0 < u.length;)u.shift()(t);
                0 < $e ? Ce = xr : (t.calledRun = !0, A || (re(), v?.(t)));
            }
        }
        return o(xr, "vr"), a || (it = await Re(), xr()), t.PTR_SIZE = 4, D ? t : new Promise((u, p)=>{
            v = u, T = p;
        });
    }
    o(ro, "ps");
    var rp, io, Qg = q(()=>{
        rp = ro, io = globalThis.self?.name?.startsWith("em-pthread"), io && ro();
    }), xi, ga, ao, Be, ip, Tr, no, so, Si, oo, Ti, ap, ki, np, Ma = q(()=>{
        Na(), xi = typeof location > "u" ? void 0 : location.origin, ga = import.meta.url > "file:" && import.meta.url < "file;", ao = o(()=>{
            {
                if (ga) {
                    let e = URL;
                    return new URL(new e("ort.bundle.min.mjs", import.meta.url).href, xi).href;
                }
                return import.meta.url;
            }
        }, "Tf"), Be = ao(), ip = o(()=>{
            if (Be && !Be.startsWith("blob:")) return Be.substring(0, Be.lastIndexOf("/") + 1);
        }, "bs"), Tr = o((e, t)=>{
            try {
                let r = t ?? Be;
                return (r ? new URL(e, r) : new URL(e)).origin === xi;
            } catch  {
                return !1;
            }
        }, "Yn"), no = o((e, t)=>{
            let r = t ?? Be;
            try {
                return (r ? new URL(e, r) : new URL(e)).href;
            } catch  {
                return;
            }
        }, "If"), so = o((e, t)=>`${t ?? "./"}${e}`, "Cf"), Si = o(async (e)=>{
            let t = await (await fetch(e, {
                credentials: "same-origin"
            })).blob();
            return URL.createObjectURL(t);
        }, "ws"), oo = o(async (e)=>(await import(e).then(async (m)=>{
                await m.__tla;
                return m;
            })).default, "Af"), Ti = (Kg(), lr(Jd)).default, ap = o(async ()=>{
            if (!Be) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
            if (Tr(Be)) return [
                void 0,
                Ti()
            ];
            let e = await Si(Be);
            return [
                e,
                Ti(e)
            ];
        }, "_s"), ki = (Qg(), lr(tp)).default, np = o(async (e, t, r, i)=>{
            let a = ki && !(e || t);
            if (a) if (Be) a = Tr(Be) || i && !r;
            else if (i && !r) a = !0;
            else throw new Error("cannot determine the script source URL.");
            if (a) return [
                void 0,
                ki
            ];
            {
                let n = "ort-wasm-simd-threaded.jsep.mjs", s = e ?? no(n, t), l = r && s && !Tr(s, t), d = l ? await Si(s) : s ?? so(n, t);
                return [
                    l ? d : void 0,
                    await oo(d)
                ];
            }
        }, "vs");
    }), Ii, kr, Kt, Ei, uo, lo, po, Da, _e, Rt = q(()=>{
        Ma(), kr = !1, Kt = !1, Ei = !1, uo = o(()=>{
            if (typeof SharedArrayBuffer > "u") return !1;
            try {
                return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([
                    0,
                    97,
                    115,
                    109,
                    1,
                    0,
                    0,
                    0,
                    1,
                    4,
                    1,
                    96,
                    0,
                    0,
                    3,
                    2,
                    1,
                    0,
                    5,
                    4,
                    1,
                    3,
                    1,
                    1,
                    10,
                    11,
                    1,
                    9,
                    0,
                    65,
                    0,
                    254,
                    16,
                    2,
                    0,
                    26,
                    11
                ]));
            } catch  {
                return !1;
            }
        }, "Ef"), lo = o(()=>{
            try {
                return WebAssembly.validate(new Uint8Array([
                    0,
                    97,
                    115,
                    109,
                    1,
                    0,
                    0,
                    0,
                    1,
                    4,
                    1,
                    96,
                    0,
                    0,
                    3,
                    2,
                    1,
                    0,
                    10,
                    30,
                    1,
                    28,
                    0,
                    65,
                    0,
                    253,
                    15,
                    253,
                    12,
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
                    253,
                    186,
                    1,
                    26,
                    11
                ]));
            } catch  {
                return !1;
            }
        }, "kf"), po = o(()=>{
            try {
                return WebAssembly.validate(new Uint8Array([
                    0,
                    97,
                    115,
                    109,
                    1,
                    0,
                    0,
                    0,
                    1,
                    5,
                    1,
                    96,
                    0,
                    1,
                    123,
                    3,
                    2,
                    1,
                    0,
                    10,
                    19,
                    1,
                    17,
                    0,
                    65,
                    1,
                    253,
                    15,
                    65,
                    2,
                    253,
                    15,
                    65,
                    3,
                    253,
                    15,
                    253,
                    147,
                    2,
                    11
                ]));
            } catch  {
                return !1;
            }
        }, "Pf"), Da = o(async (e)=>{
            if (kr) return Promise.resolve();
            if (Kt) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
            if (Ei) throw new Error("previous call to 'initializeWebAssembly()' failed.");
            Kt = !0;
            let t = e.initTimeout, r = e.numThreads;
            if (e.simd !== !1) {
                if (e.simd === "relaxed") {
                    if (!po()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
                } else if (!lo()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
            }
            let i = uo();
            r > 1 && !i && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + r + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), e.numThreads = r = 1);
            let a = e.wasmPaths, n = typeof a == "string" ? a : void 0, s = a?.mjs, l = s?.href ?? s, d = a?.wasm, c = d?.href ?? d, m = e.wasmBinary, [f, y] = await np(l, n, r > 1, !!m || !!c), _ = !1, w = [];
            if (t > 0 && w.push(new Promise((v)=>{
                setTimeout(()=>{
                    _ = !0, v();
                }, t);
            })), w.push(new Promise((v, T)=>{
                let x = {
                    numThreads: r
                };
                if (m) x.wasmBinary = m, x.locateFile = ($)=>$;
                else if (c || n) x.locateFile = ($)=>c ?? n + $;
                else if (l && l.indexOf("blob:") !== 0) x.locateFile = ($)=>new URL($, l).href;
                else if (f) {
                    let $ = ip();
                    $ && (x.locateFile = (E)=>$ + E);
                }
                y(x).then(($)=>{
                    Kt = !1, kr = !0, Ii = $, v(), f && URL.revokeObjectURL(f);
                }, ($)=>{
                    Kt = !1, Ei = !0, T($);
                });
            })), await Promise.race(w), _) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`);
        }, "Ar"), _e = o(()=>{
            if (kr && Ii) return Ii;
            throw new Error("WebAssembly is not initialized yet.");
        }, "ge");
    }), je, qr, me, Ua = q(()=>{
        Rt(), je = o((e, t)=>{
            let r = _e(), i = r.lengthBytesUTF8(e) + 1, a = r._malloc(i);
            return r.stringToUTF8(e, a, i), t.push(a), a;
        }, "We"), qr = o((e, t, r, i)=>{
            if (typeof e == "object" && e !== null) {
                if (r.has(e)) throw new Error("Circular reference in options");
                r.add(e);
            }
            Object.entries(e).forEach(([a, n])=>{
                let s = t ? t + a : a;
                if (typeof n == "object") qr(n, s + ".", r, i);
                else if (typeof n == "string" || typeof n == "number") i(s, n.toString());
                else if (typeof n == "boolean") i(s, n ? "1" : "0");
                else throw new Error(`Can't handle extra config type: ${typeof n}`);
            });
        }, "er"), me = o((e)=>{
            let t = _e(), r = t.stackSave();
            try {
                let i = t.PTR_SIZE, a = t.stackAlloc(2 * i);
                t._OrtGetLastError(a, a + i);
                let n = Number(t.getValue(a, i === 4 ? "i32" : "i64")), s = t.getValue(a + i, "*"), l = s ? t.UTF8ToString(s) : "";
                throw new Error(`${e} ERROR_CODE: ${n}, ERROR_MESSAGE: ${l}`);
            } finally{
                t.stackRestore(r);
            }
        }, "me");
    }), sp, Zg = q(()=>{
        Rt(), Ua(), sp = o((e)=>{
            let t = _e(), r = 0, i = [], a = e || {};
            try {
                if (e?.logSeverityLevel === void 0) a.logSeverityLevel = 2;
                else if (typeof e.logSeverityLevel != "number" || !Number.isInteger(e.logSeverityLevel) || e.logSeverityLevel < 0 || e.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);
                if (e?.logVerbosityLevel === void 0) a.logVerbosityLevel = 0;
                else if (typeof e.logVerbosityLevel != "number" || !Number.isInteger(e.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);
                e?.terminate === void 0 && (a.terminate = !1);
                let n = 0;
                return e?.tag !== void 0 && (n = je(e.tag, i)), r = t._OrtCreateRunOptions(a.logSeverityLevel, a.logVerbosityLevel, !!a.terminate, n), r === 0 && me("Can't create run options."), e?.extra !== void 0 && qr(e.extra, "", new WeakSet, (s, l)=>{
                    let d = je(s, i), c = je(l, i);
                    t._OrtAddRunConfigEntry(r, d, c) !== 0 && me(`Can't set a run config entry: ${s} - ${l}.`);
                }), [
                    r,
                    i
                ];
            } catch (n) {
                throw r !== 0 && t._OrtReleaseRunOptions(r), i.forEach((s)=>t._free(s)), n;
            }
        }, "xs");
    }), co, ho, fo, Qt, mo, op, Yg = q(()=>{
        Rt(), Ua(), co = o((e)=>{
            switch(e){
                case "disabled":
                    return 0;
                case "basic":
                    return 1;
                case "extended":
                    return 2;
                case "layout":
                    return 3;
                case "all":
                    return 99;
                default:
                    throw new Error(`unsupported graph optimization level: ${e}`);
            }
        }, "Of"), ho = o((e)=>{
            switch(e){
                case "sequential":
                    return 0;
                case "parallel":
                    return 1;
                default:
                    throw new Error(`unsupported execution mode: ${e}`);
            }
        }, "zf"), fo = o((e)=>{
            e.extra || (e.extra = {}), e.extra.session || (e.extra.session = {});
            let t = e.extra.session;
            t.use_ort_model_bytes_directly || (t.use_ort_model_bytes_directly = "1"), e.executionProviders && e.executionProviders.some((r)=>(typeof r == "string" ? r : r.name) === "webgpu") && (e.enableMemPattern = !1);
        }, "Df"), Qt = o((e, t, r, i)=>{
            let a = je(t, i), n = je(r, i);
            _e()._OrtAddSessionConfigEntry(e, a, n) !== 0 && me(`Can't set a session config entry: ${t} - ${r}.`);
        }, "Ur"), mo = o(async (e, t, r)=>{
            let i = t.executionProviders;
            for (let a of i){
                let n = typeof a == "string" ? a : a.name, s = [];
                switch(n){
                    case "webnn":
                        if (n = "WEBNN", typeof a != "string") {
                            let f = a?.deviceType;
                            f && Qt(e, "deviceType", f, r);
                        }
                        break;
                    case "webgpu":
                        if (n = "JS", typeof a != "string") {
                            let f = a;
                            if (f?.preferredLayout) {
                                if (f.preferredLayout !== "NCHW" && f.preferredLayout !== "NHWC") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${f.preferredLayout}`);
                                Qt(e, "preferredLayout", f.preferredLayout, r);
                            }
                        }
                        break;
                    case "wasm":
                    case "cpu":
                        continue;
                    default:
                        throw new Error(`not supported execution provider: ${n}`);
                }
                let l = je(n, r), d = s.length, c = 0, m = 0;
                if (d > 0) {
                    c = _e()._malloc(d * _e().PTR_SIZE), r.push(c), m = _e()._malloc(d * _e().PTR_SIZE), r.push(m);
                    for(let f = 0; f < d; f++)_e().setValue(c + f * _e().PTR_SIZE, s[f][0], "*"), _e().setValue(m + f * _e().PTR_SIZE, s[f][1], "*");
                }
                await _e()._OrtAppendExecutionProvider(e, l, c, m, d) !== 0 && me(`Can't append execution provider: ${n}.`);
            }
        }, "Bf"), op = o(async (e)=>{
            let t = _e(), r = 0, i = [], a = e || {};
            fo(a);
            try {
                let n = co(a.graphOptimizationLevel ?? "all"), s = ho(a.executionMode ?? "sequential"), l = typeof a.logId == "string" ? je(a.logId, i) : 0, d = a.logSeverityLevel ?? 2;
                if (!Number.isInteger(d) || d < 0 || d > 4) throw new Error(`log severity level is not valid: ${d}`);
                let c = a.logVerbosityLevel ?? 0;
                if (!Number.isInteger(c) || c < 0 || c > 4) throw new Error(`log verbosity level is not valid: ${c}`);
                let m = typeof a.optimizedModelFilePath == "string" ? je(a.optimizedModelFilePath, i) : 0;
                if (r = t._OrtCreateSessionOptions(n, !!a.enableCpuMemArena, !!a.enableMemPattern, s, !!a.enableProfiling, 0, l, d, c, m), r === 0 && me("Can't create session options."), a.executionProviders && await mo(r, a, i), a.enableGraphCapture !== void 0) {
                    if (typeof a.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);
                    Qt(r, "enableGraphCapture", a.enableGraphCapture.toString(), i);
                }
                if (a.freeDimensionOverrides) for (let [f, y] of Object.entries(a.freeDimensionOverrides)){
                    if (typeof f != "string") throw new Error(`free dimension override name must be a string: ${f}`);
                    if (typeof y != "number" || !Number.isInteger(y) || y < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y}`);
                    let _ = je(f, i);
                    t._OrtAddFreeDimensionOverride(r, _, y) !== 0 && me(`Can't set a free dimension override: ${f} - ${y}.`);
                }
                return a.extra !== void 0 && qr(a.extra, "", new WeakSet, (f, y)=>{
                    Qt(r, f, y, i);
                }), [
                    r,
                    i
                ];
            } catch (n) {
                throw r !== 0 && t._OrtReleaseSessionOptions(r) !== 0 && me("Can't release session options."), i.forEach((s)=>t._free(s)), n;
            }
        }, "Ts");
    }), kt, nt, It, jr, Wr, Pa, qa, ya, ee = q(()=>{
        kt = o((e)=>{
            switch(e){
                case "int8":
                    return 3;
                case "uint8":
                    return 2;
                case "bool":
                    return 9;
                case "int16":
                    return 5;
                case "uint16":
                    return 4;
                case "int32":
                    return 6;
                case "uint32":
                    return 12;
                case "float16":
                    return 10;
                case "float32":
                    return 1;
                case "float64":
                    return 11;
                case "string":
                    return 8;
                case "int64":
                    return 7;
                case "uint64":
                    return 13;
                case "int4":
                    return 22;
                case "uint4":
                    return 21;
                default:
                    throw new Error(`unsupported data type: ${e}`);
            }
        }, "$t"), nt = o((e)=>{
            switch(e){
                case 3:
                    return "int8";
                case 2:
                    return "uint8";
                case 9:
                    return "bool";
                case 5:
                    return "int16";
                case 4:
                    return "uint16";
                case 6:
                    return "int32";
                case 12:
                    return "uint32";
                case 10:
                    return "float16";
                case 1:
                    return "float32";
                case 11:
                    return "float64";
                case 8:
                    return "string";
                case 7:
                    return "int64";
                case 13:
                    return "uint64";
                case 22:
                    return "int4";
                case 21:
                    return "uint4";
                default:
                    throw new Error(`unsupported data type: ${e}`);
            }
        }, "rt"), It = o((e, t)=>{
            let r = [
                -1,
                4,
                1,
                1,
                2,
                2,
                4,
                8,
                -1,
                1,
                2,
                8,
                4,
                8,
                -1,
                -1,
                -1,
                -1,
                -1,
                -1,
                -1,
                .5,
                .5
            ][e], i = typeof t == "number" ? t : t.reduce((a, n)=>a * n, 1);
            return r > 0 ? Math.ceil(i * r) : void 0;
        }, "xt"), jr = o((e)=>{
            switch(e){
                case "float16":
                    return typeof Float16Array < "u" && Float16Array.from ? Float16Array : Uint16Array;
                case "float32":
                    return Float32Array;
                case "uint8":
                    return Uint8Array;
                case "int8":
                    return Int8Array;
                case "uint16":
                    return Uint16Array;
                case "int16":
                    return Int16Array;
                case "int32":
                    return Int32Array;
                case "bool":
                    return Uint8Array;
                case "float64":
                    return Float64Array;
                case "uint32":
                    return Uint32Array;
                case "int64":
                    return BigInt64Array;
                case "uint64":
                    return BigUint64Array;
                default:
                    throw new Error(`unsupported type: ${e}`);
            }
        }, "Lt"), Wr = o((e)=>{
            switch(e){
                case "verbose":
                    return 0;
                case "info":
                    return 1;
                case "warning":
                    return 2;
                case "error":
                    return 3;
                case "fatal":
                    return 4;
                default:
                    throw new Error(`unsupported logging level: ${e}`);
            }
        }, "tr"), Pa = o((e)=>e === "float32" || e === "float16" || e === "int32" || e === "int64" || e === "uint32" || e === "uint8" || e === "bool" || e === "uint4" || e === "int4", "Nr"), qa = o((e)=>e === "float32" || e === "float16" || e === "int32" || e === "int64" || e === "uint32" || e === "uint64" || e === "int8" || e === "uint8" || e === "bool" || e === "uint4" || e === "int4", "Vr"), ya = o((e)=>{
            switch(e){
                case "none":
                    return 0;
                case "cpu":
                    return 1;
                case "cpu-pinned":
                    return 2;
                case "texture":
                    return 3;
                case "gpu-buffer":
                    return 4;
                case "ml-tensor":
                    return 5;
                default:
                    throw new Error(`unsupported data location: ${e}`);
            }
        }, "to");
    }), Wa, up = q(()=>{
        Na(), Wa = o(async (e)=>{
            if (typeof e == "string") {
                let t = await fetch(e);
                if (!t.ok) throw new Error(`failed to load external data file: ${e}`);
                let r = t.headers.get("Content-Length"), i = r ? parseInt(r, 10) : 0;
                if (i < 1073741824) return new Uint8Array(await t.arrayBuffer());
                {
                    if (!t.body) throw new Error(`failed to load external data file: ${e}, no response body.`);
                    let a = t.body.getReader(), n;
                    try {
                        n = new ArrayBuffer(i);
                    } catch (l) {
                        if (l instanceof RangeError) {
                            let d = Math.ceil(i / 65536);
                            n = new WebAssembly.Memory({
                                initial: d,
                                maximum: d
                            }).buffer;
                        } else throw l;
                    }
                    let s = 0;
                    for(;;){
                        let { done: l, value: d } = await a.read();
                        if (l) break;
                        let c = d.byteLength;
                        new Uint8Array(n, s, c).set(d), s += c;
                    }
                    return new Uint8Array(n, 0, i);
                }
            } else return e instanceof Blob ? new Uint8Array(await e.arrayBuffer()) : e instanceof Uint8Array ? e : new Uint8Array(e);
        }, "rr");
    }), go, yo, _o, wo, La, $o, de, st = q(()=>{
        ee(), go = [
            "V",
            "I",
            "W",
            "E",
            "F"
        ], yo = o((e, t)=>{
            console.log(`[${go[e]},${new Date().toISOString()}]${t}`);
        }, "Rf"), La = o((e, t)=>{
            _o = e, wo = t;
        }, "Lr"), $o = o((e, t)=>{
            let r = Wr(e), i = Wr(_o);
            r >= i && yo(r, typeof t == "function" ? t() : t);
        }, "Uf"), de = o((...e)=>{
            wo && $o(...e);
        }, "se");
    }), bo, qt, R, Lr, lp, dp, pp, ie = q(()=>{
        bo = class {
            static{
                o(this, "no");
            }
            static calcMatMulShape(e, t) {
                return e[1] !== t[0] ? void 0 : [
                    e[0],
                    t[1]
                ];
            }
        }, qt = class {
            static{
                o(this, "ot");
            }
            static calcShape(e, t, r = !1) {
                let i = e.length, a = t.length;
                if (i === 0) return t;
                if (a === 0) return e;
                let n = Math.max(e.length, t.length), s = new Array(n);
                if (r) {
                    if (i < 2 || a < 2) return;
                    let l = bo.calcMatMulShape([
                        e[i - 2],
                        e[i - 1]
                    ], [
                        t[a - 2],
                        t[a - 1]
                    ]);
                    if (l === void 0) return;
                    [s[n - 2], s[n - 1]] = l;
                }
                for(let l = r ? 3 : 1; l <= n; l++){
                    let d = i - l < 0 ? 1 : e[i - l], c = a - l < 0 ? 1 : t[a - l];
                    if (d !== c && d > 1 && c > 1) return;
                    let m = Math.max(d, c);
                    if (d && c) s[n - l] = Math.max(d, c);
                    else {
                        if (m > 1) return;
                        s[n - l] = 0;
                    }
                }
                return s;
            }
            static isValidBroadcast(e, t) {
                let r = e.length, i = t.length;
                if (r > i) return !1;
                for(let a = 1; a <= r; a++)if (e[r - a] !== 1 && e[r - a] !== t[i - a]) return !1;
                return !0;
            }
        }, R = class Dr {
            static{
                o(this, "t");
            }
            static size(t) {
                return Dr.getSizeFromDimensionRange(t, 0, t.length);
            }
            static convertShape(t, r = 4) {
                let i = t.length;
                if (i === 0) return [];
                let a = new Array(i), n = i - 1;
                for(; n >= 0;){
                    if (t[n] % r === 0) {
                        a[n] = t[n] / r;
                        break;
                    }
                    if (r % t[n] !== 0) throw new Error("cannot convert shape");
                    a[n] = 1, r /= t[n], n--;
                }
                for(n--; n >= 0; n--)a[n] = t[n];
                return a;
            }
            static sizeFromDimension(t, r) {
                if (r < 0 || r > t.length) throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);
                return Dr.getSizeFromDimensionRange(t, r, t.length);
            }
            static sizeToDimension(t, r) {
                if (r < 0 || r > t.length) throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);
                return Dr.getSizeFromDimensionRange(t, 0, r);
            }
            static getSizeFromDimensionRange(t, r, i) {
                let a = 1;
                for(let n = r; n < i; n++){
                    if (t[n] < 0) throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");
                    a *= Number(t[n]);
                }
                return a;
            }
            static computeStrides(t) {
                let r = t.length;
                if (r === 0) return [];
                if (r === 1) return [
                    1
                ];
                let i = new Array(r);
                i[r - 1] = 1, i[r - 2] = t[r - 1];
                for(let a = r - 3; a >= 0; --a)i[a] = i[a + 1] * t[a + 1];
                return i;
            }
            static normalizeAxis(t, r) {
                if (t < -r && t >= r) throw new Error("unsupported axis for this operation.");
                return t < 0 ? t + r : t;
            }
            static normalizeAxes(t, r) {
                return t.map((i)=>this.normalizeAxis(i, r ?? t.length));
            }
            static sortBasedOnPerm(t, r) {
                return r ? r.map((i)=>t[i]) : t.slice().reverse();
            }
            static padShape(t, r) {
                let i = t.length;
                return t.map((a, n)=>a + r[n] + r[n + i]);
            }
            static areEqual(t, r) {
                return t.length !== r.length ? !1 : t.every((i, a)=>i === r[a]);
            }
        }, Lr = class nr {
            static{
                o(this, "t");
            }
            static adjustPoolAttributes(t, r, i, a, n, s) {
                if (!t && i.length !== r.length - 2) throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");
                if (t) for(let l = 0; l < r.length - 2; l++)l >= i.length ? i.push(r[l + 2]) : i[l] = r[l + 2];
                for(let l = 0; l < i.length; l++)if (l < a.length) {
                    if (a[l] < 0) throw new Error("strides should be greater than or equal to 1");
                } else a.push(1);
                for(let l = 0; l < i.length; l++)if (l < n.length) {
                    if (n[l] < 0) throw new Error("dilations should be greater than or equal to 1");
                } else n.push(1);
                for(let l = 0; l < i.length * 2; l++)if (l < s.length) {
                    if (s[l] < 0) throw new Error("pad should be greater than or equal to 1");
                } else s.push(0);
                for(let l = 0; l < i.length; l++){
                    if (i[l] <= 0) throw new Error("kernel shapes need to be greater than 0");
                    if (s[l] >= i[l] || s[l + i.length] >= i[l]) throw new Error("pads should be smaller than kernel");
                }
            }
            static adjustPadsBasedOnAutoPad(t, r, i, a, n, s, l) {
                if (l) {
                    if (n.length !== 2 * (t.length - 2)) throw new Error("length of pads should be twice the length of data dimensions");
                    if (r.length !== t.length - 2) throw new Error("length of strides should be the length of data dimensions");
                    if (a.length !== t.length - 2) throw new Error("length of kernel shapes should be the length of data dimensions");
                    for(let d = 0; d < t.length - 2; d++)nr.adjustPadAndReturnShape(t[d + (s ? 1 : 2)], r[d], i[d], a[d], n, d, d + t.length - 2, l);
                }
            }
            static computePoolOutputShape(t, r, i, a, n, s, l) {
                if (r.length <= 0) throw new Error("input shape must be of size greater than 0");
                let d = [
                    r[0],
                    r[1]
                ];
                return nr.computeShapeHelper(t, r, d, i, a, n, s, l), d;
            }
            static computeConvOutputShape(t, r, i, a, n, s, l) {
                if (t.length <= 0 || r.length <= 0) throw new Error("invalid input tensor dims or invalid filter tensor dims");
                let d = [
                    t[0],
                    r[0]
                ];
                return nr.computeShapeHelper(!1, t, d, i, a, n, s, l), d;
            }
            static computeShapeHelper(t, r, i, a, n, s, l, d) {
                if (t) for(let c = 0; c < r.length - 2; c++)i.push(1);
                else for(let c = 0; c < r.length - 2; c++)i.push(nr.adjustPadAndReturnShape(r[c + 2], a[c], n[c], s[c], l, c, c + r.length - 2, d));
            }
            static adjustPadAndReturnShape(t, r, i, a, n, s, l, d) {
                let c = i * (a - 1) + 1;
                if (d && d !== "NOTSET") switch(d){
                    case "VALID":
                        return n[s] = 0, n[l] = 0, Math.floor((t - c) / r + 1);
                    case "SAME_LOWER":
                    case "SAME_UPPER":
                        if (i !== 1) throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");
                        {
                            let m = ((t + r - 1) / r - 1) * r + a - t;
                            return n[s] = Math.floor(d === "SAME_LOWER" ? (m + 1) / 2 : m / 2), n[l] = m - n[s], Math.floor((t + m - a) / r + 1);
                        }
                    default:
                        throw new Error("Unsupported AutoPad type");
                }
                else return Math.floor((t + n[s] + n[l] - c) / r + 1);
            }
        }, lp = class {
            static{
                o(this, "Wr");
            }
            static getShapeOfGemmResult(e, t, r, i, a) {
                if (e.length !== 2 || r.length !== 2) throw new Error("shape need to be of size 2");
                let n, s, l;
                t ? (n = e[1], s = e[0]) : (n = e[0], s = e[1]);
                let d = -1;
                if (i ? (l = r[0], d = 1) : (l = r[1], d = 0), r[d] !== s) throw new Error("dimension mismatch");
                if (n <= 0 || l <= 0 || s <= 0) throw new Error("invalid shape specified");
                if (a && !qt.isValidBroadcast(a, [
                    n,
                    l
                ])) throw new Error("gemm: invalid bias shape for broadcast");
                return [
                    n,
                    l,
                    s
                ];
            }
        }, dp = -34028234663852886e22, pp = 34028234663852886e22;
    }), Va, cp = q(()=>{
        ee(), Va = o((e, t)=>new (jr(t))(e), "Gr");
    }), zi, _a, Ci, vo, Ai, xo, Oi, Ri, Bi, So, hp, Xg = q(()=>{
        ee(), st(), zi = new Map([
            [
                "float32",
                32
            ],
            [
                "float16",
                16
            ],
            [
                "int32",
                32
            ],
            [
                "uint32",
                32
            ],
            [
                "int64",
                64
            ],
            [
                "uint64",
                64
            ],
            [
                "int8",
                8
            ],
            [
                "uint8",
                8
            ],
            [
                "int4",
                4
            ],
            [
                "uint4",
                4
            ]
        ]), _a = o((e, t)=>{
            if (t === "int32") return e;
            let r = zi.get(t);
            if (!r) throw new Error(`WebNN backend does not support data type: ${t}`);
            let i = r / 8;
            if (e.byteLength % i !== 0) throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);
            let a = e.byteLength / i, n = new (jr(t))(e.buffer, e.byteOffset, a);
            switch(t){
                case "int64":
                case "uint64":
                    {
                        let s = new Int32Array(a);
                        for(let l = 0; l < a; l++){
                            let d = n[l];
                            if (d > 2147483647n || d < -2147483648n) throw new Error("Can not convert int64 data to int32 - value out of range.");
                            s[l] = Number(d);
                        }
                        return new Uint8Array(s.buffer);
                    }
                case "int8":
                case "uint8":
                case "uint32":
                    {
                        if (t === "uint32" && n.some((l)=>l > 2147483647)) throw new Error("Can not convert uint32 data to int32 - value out of range.");
                        let s = Int32Array.from(n, Number);
                        return new Uint8Array(s.buffer);
                    }
                default:
                    throw new Error(`Unsupported data conversion from ${t} to 'int32'`);
            }
        }, "ao"), Ci = o((e, t)=>{
            if (t === "int32") return e;
            if (e.byteLength % 4 !== 0) throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");
            let r = e.byteLength / 4, i = new Int32Array(e.buffer, e.byteOffset, r);
            switch(t){
                case "int64":
                    {
                        let a = BigInt64Array.from(i, BigInt);
                        return new Uint8Array(a.buffer);
                    }
                case "uint64":
                    {
                        if (i.some((n)=>n < 0)) throw new Error("Can not convert int32 data to uin64 - negative value found.");
                        let a = BigUint64Array.from(i, BigInt);
                        return new Uint8Array(a.buffer);
                    }
                case "int8":
                    {
                        if (i.some((n)=>n < -128 || n > 127)) throw new Error("Can not convert int32 data to int8 - value out of range.");
                        let a = Int8Array.from(i, Number);
                        return new Uint8Array(a.buffer);
                    }
                case "uint8":
                    {
                        if (i.some((a)=>a < 0 || a > 255)) throw new Error("Can not convert int32 data to uint8 - value out of range.");
                        return Uint8Array.from(i, Number);
                    }
                case "uint32":
                    {
                        if (i.some((n)=>n < 0)) throw new Error("Can not convert int32 data to uint32 - negative value found.");
                        let a = Uint32Array.from(i, Number);
                        return new Uint8Array(a.buffer);
                    }
                default:
                    throw new Error(`Unsupported data conversion from 'int32' to ${t}`);
            }
        }, "zs"), vo = 1, Ai = o(()=>vo++, "Ps"), xo = new Map([
            [
                "int8",
                "int32"
            ],
            [
                "uint8",
                "int32"
            ],
            [
                "uint32",
                "int32"
            ],
            [
                "int64",
                "int32"
            ]
        ]), Oi = o((e, t)=>{
            let r = zi.get(e);
            if (!r) throw new Error(`WebNN backend does not support data type: ${e}`);
            return t.length > 0 ? Math.ceil(t.reduce((i, a)=>i * a) * r / 8) : 0;
        }, "Ds"), Ri = class {
            static{
                o(this, "Hr");
            }
            constructor(e){
                this.isDataConverted = !1;
                let { sessionId: t, context: r, tensor: i, dataType: a, shape: n, fallbackDataType: s } = e;
                this.sessionId = t, this.mlContext = r, this.mlTensor = i, this.dataType = a, this.tensorShape = n, this.fallbackDataType = s;
            }
            get tensor() {
                return this.mlTensor;
            }
            get type() {
                return this.dataType;
            }
            get fallbackType() {
                return this.fallbackDataType;
            }
            get shape() {
                return this.tensorShape;
            }
            get byteLength() {
                return Oi(this.dataType, this.tensorShape);
            }
            destroy() {
                de("verbose", ()=>"[WebNN] TensorWrapper.destroy"), this.mlTensor.destroy();
            }
            write(e) {
                this.mlContext.writeTensor(this.mlTensor, e);
            }
            async read(e) {
                if (this.fallbackDataType) {
                    let t = await this.mlContext.readTensor(this.mlTensor), r = Ci(new Uint8Array(t), this.dataType);
                    if (e) {
                        (e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength)).set(r);
                        return;
                    } else return r.buffer;
                } else return e ? this.mlContext.readTensor(this.mlTensor, e) : this.mlContext.readTensor(this.mlTensor);
            }
            canReuseTensor(e, t, r) {
                return this.mlContext === e && this.dataType === t && this.tensorShape.length === r.length && this.tensorShape.every((i, a)=>i === r[a]);
            }
            setIsDataConverted(e) {
                this.isDataConverted = e;
            }
        }, Bi = class {
            static{
                o(this, "Fr");
            }
            constructor(e, t){
                this.tensorManager = e, this.wrapper = t;
            }
            get tensorWrapper() {
                return this.wrapper;
            }
            releaseTensor() {
                this.tensorWrapper && (this.tensorManager.releaseTensor(this.tensorWrapper), this.wrapper = void 0);
            }
            async ensureTensor(e, t, r, i) {
                let a = this.tensorManager.getMLContext(e), n = this.tensorManager.getMLOpSupportLimits(e), s;
                if (!n?.input.dataTypes.includes(t)) {
                    if (s = xo.get(t), !s || n?.input.dataTypes.includes(s)) throw new Error(`WebNN backend does not support data type: ${t}`);
                    de("verbose", ()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`);
                }
                if (this.wrapper) {
                    if (this.wrapper.canReuseTensor(a, t, r)) return this.wrapper.tensor;
                    if (i) {
                        if (this.wrapper.byteLength !== Oi(t, r)) throw new Error("Unable to copy data to tensor with different size.");
                        this.activeUpload = new Uint8Array(await this.wrapper.read());
                    }
                    this.tensorManager.releaseTensor(this.wrapper);
                }
                let l = typeof MLTensorUsage > "u" ? void 0 : MLTensorUsage.READ | MLTensorUsage.WRITE;
                return this.wrapper = await this.tensorManager.getCachedTensor(e, t, r, l, !0, !0, s), i && this.activeUpload && (this.wrapper.write(this.activeUpload), this.activeUpload = void 0), this.wrapper.tensor;
            }
            upload(e) {
                let t = e;
                if (this.wrapper) {
                    if (this.wrapper.fallbackType) if (this.wrapper.fallbackType === "int32") t = _a(e, this.wrapper.type), this.wrapper.setIsDataConverted(!0);
                    else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);
                    if (e.byteLength === this.wrapper.byteLength) {
                        this.wrapper.write(t);
                        return;
                    } else de("verbose", ()=>"Data size does not match tensor size. Releasing tensor."), this.releaseTensor();
                }
                this.activeUpload ? this.activeUpload.set(t) : this.activeUpload = new Uint8Array(t);
            }
            async download(e) {
                if (this.activeUpload) {
                    let t = this.wrapper?.isDataConverted ? Ci(this.activeUpload, this.wrapper?.type) : this.activeUpload;
                    if (e) {
                        e instanceof ArrayBuffer ? new Uint8Array(e).set(t) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength).set(t);
                        return;
                    } else return t.buffer;
                }
                if (!this.wrapper) throw new Error("Tensor has not been created.");
                return e ? this.wrapper.read(e) : this.wrapper.read();
            }
        }, So = class {
            static{
                o(this, "io");
            }
            constructor(e){
                this.backend = e, this.tensorTrackersById = new Map, this.freeTensors = [], this.externalTensors = new Set;
            }
            getMLContext(e) {
                let t = this.backend.getMLContext(e);
                if (!t) throw new Error("MLContext not found for session.");
                return t;
            }
            getMLOpSupportLimits(e) {
                return this.backend.getMLOpSupportLimits(e);
            }
            reserveTensorId() {
                let e = Ai();
                return this.tensorTrackersById.set(e, new Bi(this)), e;
            }
            releaseTensorId(e) {
                let t = this.tensorTrackersById.get(e);
                t && (this.tensorTrackersById.delete(e), t.tensorWrapper && this.releaseTensor(t.tensorWrapper));
            }
            async ensureTensor(e, t, r, i, a) {
                de("verbose", ()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${i}, copyOld: ${a}}`);
                let n = this.tensorTrackersById.get(t);
                if (!n) throw new Error("Tensor not found.");
                return n.ensureTensor(e, r, i, a);
            }
            upload(e, t) {
                let r = this.tensorTrackersById.get(e);
                if (!r) throw new Error("Tensor not found.");
                r.upload(t);
            }
            async download(e, t) {
                de("verbose", ()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);
                let r = this.tensorTrackersById.get(e);
                if (!r) throw new Error("Tensor not found.");
                return r.download(t);
            }
            releaseTensorsForSession(e) {
                for (let t of this.freeTensors)t.sessionId === e && t.destroy();
                this.freeTensors = this.freeTensors.filter((t)=>t.sessionId !== e);
            }
            registerTensor(e, t, r, i) {
                let a = this.getMLContext(e), n = Ai(), s = new Ri({
                    sessionId: e,
                    context: a,
                    tensor: t,
                    dataType: r,
                    shape: i
                });
                return this.tensorTrackersById.set(n, new Bi(this, s)), this.externalTensors.add(s), n;
            }
            async getCachedTensor(e, t, r, i, a, n, s) {
                let l = this.getMLContext(e);
                for (let [c, m] of this.freeTensors.entries())if (m.canReuseTensor(l, t, r)) {
                    de("verbose", ()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s ? `fallbackDataType: ${s},` : ""} shape: ${r}`);
                    let f = this.freeTensors.splice(c, 1)[0];
                    return f.sessionId = e, f;
                }
                de("verbose", ()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s ? `fallbackDataType: ${s},` : ""} shape: ${r}}`);
                let d = await l.createTensor({
                    dataType: s ?? t,
                    shape: r,
                    dimensions: r,
                    usage: i,
                    writable: a,
                    readable: n
                });
                return new Ri({
                    sessionId: e,
                    context: l,
                    tensor: d,
                    dataType: t,
                    shape: r,
                    fallbackDataType: s
                });
            }
            releaseTensor(e) {
                this.externalTensors.has(e) && this.externalTensors.delete(e), this.freeTensors.push(e);
            }
        }, hp = o((...e)=>new So(...e), "Bs");
    }), Zt, To, fp, Jg = q(()=>{
        ee(), Rt(), cp(), Xg(), st(), Zt = new Map([
            [
                1,
                "float32"
            ],
            [
                10,
                "float16"
            ],
            [
                6,
                "int32"
            ],
            [
                12,
                "uint32"
            ],
            [
                7,
                "int64"
            ],
            [
                13,
                "uint64"
            ],
            [
                22,
                "int4"
            ],
            [
                21,
                "uint4"
            ],
            [
                3,
                "int8"
            ],
            [
                2,
                "uint8"
            ],
            [
                9,
                "uint8"
            ]
        ]), To = o((e, t)=>{
            if (e === t) return !0;
            if (e === void 0 || t === void 0) return !1;
            let r = Object.keys(e).sort(), i = Object.keys(t).sort();
            return r.length === i.length && r.every((a, n)=>a === i[n] && e[a] === t[a]);
        }, "Lf"), fp = class {
            static{
                o(this, "Kr");
            }
            constructor(e){
                this.tensorManager = hp(this), this.mlContextBySessionId = new Map, this.sessionIdsByMLContext = new Map, this.mlContextCache = [], this.sessionGraphInputs = new Map, this.sessionGraphOutputs = new Map, this.temporaryGraphInputs = [], this.temporaryGraphOutputs = [], this.temporarySessionTensorIds = new Map, this.mlOpSupportLimitsBySessionId = new Map, La(e.logLevel, !!e.debug);
            }
            get currentSessionId() {
                if (this.activeSessionId === void 0) throw new Error("No active session");
                return this.activeSessionId;
            }
            onRunStart(e) {
                de("verbose", ()=>`[WebNN] onRunStart {sessionId: ${e}}`), this.activeSessionId = e;
            }
            onRunEnd(e) {
                de("verbose", ()=>`[WebNN] onRunEnd {sessionId: ${e}}`);
                let t = this.temporarySessionTensorIds.get(e);
                if (t) {
                    for (let r of t)de("verbose", ()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`), this.tensorManager.releaseTensorId(r);
                    this.temporarySessionTensorIds.delete(e), this.activeSessionId = void 0;
                }
            }
            async createMLContext(e) {
                if (e instanceof GPUDevice) {
                    let r = this.mlContextCache.findIndex((i)=>i.gpuDevice === e);
                    if (r !== -1) return this.mlContextCache[r].mlContext;
                    {
                        let i = await navigator.ml.createContext(e);
                        return this.mlContextCache.push({
                            gpuDevice: e,
                            mlContext: i
                        }), i;
                    }
                } else if (e === void 0) {
                    let r = this.mlContextCache.findIndex((i)=>i.options === void 0 && i.gpuDevice === void 0);
                    if (r !== -1) return this.mlContextCache[r].mlContext;
                    {
                        let i = await navigator.ml.createContext();
                        return this.mlContextCache.push({
                            mlContext: i
                        }), i;
                    }
                }
                let t = this.mlContextCache.findIndex((r)=>To(r.options, e));
                if (t !== -1) return this.mlContextCache[t].mlContext;
                {
                    let r = await navigator.ml.createContext(e);
                    return this.mlContextCache.push({
                        options: e,
                        mlContext: r
                    }), r;
                }
            }
            registerMLContext(e, t) {
                this.mlContextBySessionId.set(e, t);
                let r = this.sessionIdsByMLContext.get(t);
                r || (r = new Set, this.sessionIdsByMLContext.set(t, r)), r.add(e), this.mlOpSupportLimitsBySessionId.has(e) || this.mlOpSupportLimitsBySessionId.set(e, t.opSupportLimits()), this.temporaryGraphInputs.length > 0 && (this.sessionGraphInputs.set(e, this.temporaryGraphInputs), this.temporaryGraphInputs = []), this.temporaryGraphOutputs.length > 0 && (this.sessionGraphOutputs.set(e, this.temporaryGraphOutputs), this.temporaryGraphOutputs = []);
            }
            onReleaseSession(e) {
                this.sessionGraphInputs.delete(e), this.sessionGraphOutputs.delete(e);
                let t = this.mlContextBySessionId.get(e);
                if (!t) return;
                this.tensorManager.releaseTensorsForSession(e), this.mlContextBySessionId.delete(e), this.mlOpSupportLimitsBySessionId.delete(e);
                let r = this.sessionIdsByMLContext.get(t);
                if (r.delete(e), r.size === 0) {
                    this.sessionIdsByMLContext.delete(t);
                    let i = this.mlContextCache.findIndex((a)=>a.mlContext === t);
                    i !== -1 && this.mlContextCache.splice(i, 1);
                }
            }
            getMLContext(e) {
                return this.mlContextBySessionId.get(e);
            }
            getMLOpSupportLimits(e) {
                return this.mlOpSupportLimitsBySessionId.get(e);
            }
            reserveTensorId() {
                return this.tensorManager.reserveTensorId();
            }
            releaseTensorId(e) {
                de("verbose", ()=>`[WebNN] releaseTensorId {tensorId: ${e}}`), this.tensorManager.releaseTensorId(e);
            }
            async ensureTensor(e, t, r, i, a) {
                let n = Zt.get(r);
                if (!n) throw new Error(`Unsupported ONNX data type: ${r}`);
                return this.tensorManager.ensureTensor(e ?? this.currentSessionId, t, n, i, a);
            }
            async createTemporaryTensor(e, t, r) {
                de("verbose", ()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);
                let i = Zt.get(t);
                if (!i) throw new Error(`Unsupported ONNX data type: ${t}`);
                let a = this.tensorManager.reserveTensorId();
                await this.tensorManager.ensureTensor(e, a, i, r, !1);
                let n = this.temporarySessionTensorIds.get(e);
                return n ? n.push(a) : this.temporarySessionTensorIds.set(e, [
                    a
                ]), a;
            }
            uploadTensor(e, t) {
                if (!_e().shouldTransferToMLTensor) throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");
                de("verbose", ()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`), this.tensorManager.upload(e, t);
            }
            async downloadTensor(e, t) {
                return this.tensorManager.download(e, t);
            }
            createMLTensorDownloader(e, t) {
                return async ()=>{
                    let r = await this.tensorManager.download(e);
                    return Va(r, t);
                };
            }
            registerMLTensor(e, t, r, i) {
                let a = Zt.get(r);
                if (!a) throw new Error(`Unsupported ONNX data type: ${r}`);
                let n = this.tensorManager.registerTensor(e, t, a, i);
                return de("verbose", ()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${a}, dimensions: ${i}} -> {tensorId: ${n}}`), n;
            }
            registerMLConstant(e, t, r, i, a, n, s = !1) {
                if (!n) throw new Error("External mounted files are not available.");
                let l = e;
                e.startsWith("./") && (l = e.substring(2));
                let d = n.get(l);
                if (!d) throw new Error(`File with name ${l} not found in preloaded files.`);
                if (t + r > d.byteLength) throw new Error("Out of bounds: data offset and length exceed the external file data size.");
                let c = d.slice(t, t + r).buffer, m;
                switch(a.dataType){
                    case "float32":
                        m = new Float32Array(c);
                        break;
                    case "float16":
                        m = typeof Float16Array < "u" && Float16Array.from ? new Float16Array(c) : new Uint16Array(c);
                        break;
                    case "int32":
                        m = new Int32Array(c);
                        break;
                    case "uint32":
                        m = new Uint32Array(c);
                        break;
                    case "int64":
                        if (s) {
                            let f = _a(new Uint8Array(c), "int64");
                            m = new Int32Array(f.buffer), a.dataType = "int32";
                        } else m = new BigInt64Array(c);
                        break;
                    case "uint64":
                        m = new BigUint64Array(c);
                        break;
                    case "int8":
                        m = new Int8Array(c);
                        break;
                    case "int4":
                    case "uint4":
                    case "uint8":
                        m = new Uint8Array(c);
                        break;
                    default:
                        throw new Error(`Unsupported data type: ${a.dataType} in creating WebNN Constant from external data.`);
                }
                return de("verbose", ()=>`[WebNN] registerMLConstant {dataType: ${a.dataType}, shape: ${a.shape}}} ${s ? "(Note: it was int64 data type and registered to int32 as workaround)" : ""}`), i.constant(a, m);
            }
            registerGraphInput(e) {
                this.temporaryGraphInputs.push(e);
            }
            registerGraphOutput(e) {
                this.temporaryGraphOutputs.push(e);
            }
            isGraphInput(e, t) {
                let r = this.sessionGraphInputs.get(e);
                return r ? r.includes(t) : !1;
            }
            isGraphOutput(e, t) {
                let r = this.sessionGraphOutputs.get(e);
                return r ? r.includes(t) : !1;
            }
            isGraphInputOutputTypeSupported(e, t, r = !0) {
                let i = Zt.get(kt(t)), a = this.mlOpSupportLimitsBySessionId.get(e);
                return typeof i > "u" ? !1 : r ? !!a?.input.dataTypes.includes(i) : !!a?.output.dataTypes.includes(i);
            }
            flush() {}
        };
    }), Ga = q(()=>{}), Ni, Ir, Er, ko, Io, Mi, wa, Eo, mp, ey = q(()=>{
        st(), Ga(), Ni = new Map([
            [
                64,
                250
            ],
            [
                128,
                200
            ],
            [
                256,
                200
            ],
            [
                512,
                200
            ],
            [
                2048,
                230
            ],
            [
                4096,
                200
            ],
            [
                8192,
                50
            ],
            [
                16384,
                50
            ],
            [
                32768,
                50
            ],
            [
                65536,
                50
            ],
            [
                131072,
                50
            ],
            [
                262144,
                50
            ],
            [
                524288,
                50
            ],
            [
                1048576,
                50
            ],
            [
                2097152,
                30
            ],
            [
                4194304,
                20
            ],
            [
                8388608,
                10
            ],
            [
                12582912,
                10
            ],
            [
                16777216,
                10
            ],
            [
                26214400,
                15
            ],
            [
                33554432,
                22
            ],
            [
                44236800,
                2
            ],
            [
                58982400,
                6
            ],
            [
                67108864,
                6
            ],
            [
                134217728,
                6
            ],
            [
                167772160,
                6
            ]
        ]), Ir = [], Er = o((e)=>Math.ceil(Number(e) / 16) * 16, "uo"), ko = o((e)=>{
            for(let t = 0; t < Ir.length; t++){
                let r = Ir[t];
                if (e <= r) return r;
            }
            return Math.ceil(e / 16) * 16;
        }, "Wf"), Io = 1, Mi = o(()=>Io++, "Ns"), wa = o(async (e, t, r, i)=>{
            let a = Er(r), n = e.device.createBuffer({
                size: a,
                usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
            });
            try {
                let s = e.getCommandEncoder();
                e.endComputePass(), s.copyBufferToBuffer(t, 0, n, 0, a), e.flush(), await n.mapAsync(GPUMapMode.READ);
                let l = n.getMappedRange();
                if (i) {
                    let d = i();
                    return d.set(new Uint8Array(l, 0, r)), d;
                } else return new Uint8Array(l.slice(0, r));
            } finally{
                n.destroy();
            }
        }, "co"), Eo = class {
            static{
                o(this, "lo");
            }
            constructor(e){
                this.backend = e, this.storageCache = new Map, this.freeBuffers = new Map, this.freeUniformBuffers = new Map, this.buffersPending = [], this.capturedPendingBuffers = new Map;
                for (let [t] of Ni)Ir.push(t), this.freeBuffers.set(t, []), this.freeUniformBuffers.set(t, []);
                this.sessionCount = 0;
            }
            upload(e, t) {
                let r = t.buffer, i = t.byteOffset, a = t.byteLength, n = Er(a), s = this.storageCache.get(e);
                if (!s) throw new Error("gpu data for uploading does not exist");
                if (Number(s.originalSize) !== a) throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${a}`);
                let l = this.backend.device.createBuffer({
                    mappedAtCreation: !0,
                    size: n,
                    usage: GPUBufferUsage.MAP_WRITE | GPUBufferUsage.COPY_SRC
                }), d = l.getMappedRange();
                new Uint8Array(d).set(new Uint8Array(r, i, a)), l.unmap();
                let c = this.backend.device.createCommandEncoder();
                c.copyBufferToBuffer(l, 0, s.gpuData.buffer, 0, n), this.backend.device.queue.submit([
                    c.finish()
                ]), l.destroy(), de("verbose", ()=>`[WebGPU] GpuDataManager.upload(id=${e})`);
            }
            memcpy(e, t) {
                let r = this.storageCache.get(e);
                if (!r) throw new Error("source gpu data for memcpy does not exist");
                let i = this.storageCache.get(t);
                if (!i) throw new Error("destination gpu data for memcpy does not exist");
                if (r.originalSize !== i.originalSize) throw new Error("inconsistent source and destination gpu data size");
                let a = Er(r.originalSize), n = this.backend.getCommandEncoder();
                this.backend.endComputePass(), n.copyBufferToBuffer(r.gpuData.buffer, 0, i.gpuData.buffer, 0, a);
            }
            registerExternalBuffer(e, t, r) {
                let i;
                if (r) {
                    if (i = r[0], e === r[1]) return de("verbose", ()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`), i;
                    if (this.backend.capturedCommandList.has(this.backend.currentSessionId)) throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`);
                } else i = Mi();
                return this.storageCache.set(i, {
                    gpuData: {
                        id: i,
                        type: 0,
                        buffer: e
                    },
                    originalSize: t
                }), de("verbose", ()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`), i;
            }
            unregisterExternalBuffer(e) {
                e !== void 0 && (this.storageCache.delete(e), de("verbose", ()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`));
            }
            create(e, t = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST) {
                let r = ko(e), i, a = (t & GPUBufferUsage.STORAGE) === GPUBufferUsage.STORAGE, n = (t & GPUBufferUsage.UNIFORM) === GPUBufferUsage.UNIFORM;
                if (a || n) {
                    let l = (a ? this.freeBuffers : this.freeUniformBuffers).get(r);
                    l ? l.length > 0 ? i = l.pop() : i = this.backend.device.createBuffer({
                        size: r,
                        usage: t
                    }) : i = this.backend.device.createBuffer({
                        size: r,
                        usage: t
                    });
                } else i = this.backend.device.createBuffer({
                    size: r,
                    usage: t
                });
                let s = {
                    id: Mi(),
                    type: 0,
                    buffer: i
                };
                return this.storageCache.set(s.id, {
                    gpuData: s,
                    originalSize: Number(e)
                }), de("verbose", ()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`), s;
            }
            get(e) {
                return this.storageCache.get(e)?.gpuData;
            }
            release(e) {
                let t = typeof e == "bigint" ? Number(e) : e, r = this.storageCache.get(t);
                if (!r) {
                    if (this.storageCache.size === 0) return 0;
                    throw new Error("releasing data does not exist");
                }
                return de("verbose", ()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`), this.storageCache.delete(t), this.buffersPending.push(r.gpuData.buffer), r.originalSize;
            }
            async download(e, t) {
                let r = this.storageCache.get(Number(e));
                if (!r) throw new Error("data does not exist");
                await wa(this.backend, r.gpuData.buffer, r.originalSize, t);
            }
            refreshPendingBuffers() {
                if (this.buffersPending.length !== 0) if (this.backend.sessionStatus === "default") {
                    for (let e of this.buffersPending){
                        let t = Ni.get(e.size);
                        if ((e.usage & GPUBufferUsage.STORAGE) === GPUBufferUsage.STORAGE) {
                            let r = this.freeBuffers.get(e.size) || [];
                            t === void 0 || r.length >= t ? e.destroy() : r.push(e);
                        } else if ((e.usage & GPUBufferUsage.UNIFORM) === GPUBufferUsage.UNIFORM) {
                            let r = this.freeUniformBuffers.get(e.size) || [];
                            t === void 0 || r.length >= t ? e.destroy() : r.push(e);
                        } else e.destroy();
                    }
                    this.buffersPending = [];
                } else {
                    let e = this.capturedPendingBuffers.get(this.backend.currentSessionId);
                    e || (e = [], this.capturedPendingBuffers.set(this.backend.currentSessionId, e));
                    for (let t of this.buffersPending)e.push(t);
                    this.buffersPending = [];
                }
            }
            dispose() {
                this.freeBuffers.forEach((e)=>{
                    e.forEach((t)=>{
                        t.destroy();
                    });
                }), this.freeUniformBuffers.forEach((e)=>{
                    e.forEach((t)=>{
                        t.destroy();
                    });
                }), this.storageCache.forEach((e)=>{
                    e.gpuData.buffer.destroy();
                }), this.capturedPendingBuffers.forEach((e)=>{
                    e.forEach((t)=>{
                        t.destroy();
                    });
                }), this.storageCache = new Map, this.freeBuffers = new Map, this.freeUniformBuffers = new Map, this.capturedPendingBuffers = new Map;
            }
            onCreateSession() {
                this.sessionCount += 1;
            }
            onReleaseSession(e) {
                let t = this.capturedPendingBuffers.get(e);
                t && (t.forEach((r)=>{
                    r.destroy();
                }), this.capturedPendingBuffers.delete(e)), this.sessionCount -= 1, this.sessionCount === 0 && (de("warning", ()=>"[WebGPU] Clearing webgpu buffer cache"), this.storageCache.forEach((r)=>{
                    r.gpuData.buffer.destroy();
                }), this.storageCache = new Map);
            }
        }, mp = o((...e)=>new Eo(...e), "Ls");
    }), zo, fe, xe = q(()=>{
        zo = class {
            static{
                o(this, "po");
            }
            constructor(e){
                Object.assign(this, e);
            }
            get cacheKey() {
                return this.key || (this.key = Object.getOwnPropertyNames(this).sort().map((e)=>`${this[e]}`).join(";")), this.key;
            }
        }, fe = o((e)=>new zo(e), "ee");
    }), Wt, zr, ke, ze, Q, ve, $a, Pt, gt, K, Yt, M, j, gp, Ha, Co, yp, ae = q(()=>{
        ee(), ie(), Wt = 64, zr = o((e, t)=>{
            if (t === 3) throw new Error("vec3 has same alignment as vec4, use vec4 instead");
            switch(Number(e)){
                case 10:
                    return t > 1 ? `vec${t}<f16>` : "f16";
                case 1:
                    return t > 1 ? `vec${t}<f32>` : "f32";
                case 6:
                    return t > 1 ? `vec${t}<i32>` : "i32";
                case 12:
                    return t > 1 ? `vec${t}<u32>` : "u32";
                case 7:
                    if (t > 1) throw new Error("currently not supported vecX of uint64 yet");
                    return [
                        "vec2<u32>",
                        "i32"
                    ];
                case 13:
                    if (t > 1) throw new Error("currently not supported vecX of uint64 yet");
                    return [
                        "vec2<u32>",
                        "u32"
                    ];
                case 9:
                    if (t !== 4) throw new Error("bool must be vec4");
                    return [
                        "u32",
                        "vec4<bool>"
                    ];
                case 22:
                    return "i32";
                case 21:
                    return "u32";
                default:
                    throw new Error(`Unknown data type: ${e}`);
            }
        }, "fo"), ke = o((e, t = 1)=>{
            let r = zr(e, t);
            return typeof r == "string" ? r : r[0];
        }, "be"), ze = o((e, t = 1)=>{
            let r = zr(e, t);
            return typeof r == "string" ? r : r[1];
        }, "Pe"), Q = o((...e)=>{
            let t = [];
            return e.forEach((r)=>{
                r.length !== 0 && t.push({
                    type: 12,
                    data: r
                }, {
                    type: 12,
                    data: R.computeStrides(r)
                });
            }), t;
        }, "L"), ve = o((e)=>e % 4 === 0 ? 4 : e % 2 === 0 ? 2 : 1, "fe"), $a = o((e = "f32", t, r = "0")=>!t || t === 1 ? `${e}(${r})` : `vec${t}<${e}>(${r})`, "ho"), Pt = o((e, t, r)=>e === "f32" ? r : t === 1 ? `f32(${r})` : `vec${t}<f32>(${r})`, "Bt"), gt = o((e, t)=>t === 4 ? `(${e}.x + ${e}.y + ${e}.z + ${e}.w)` : t === 2 ? `(${e}.x + ${e}.y)` : t === 3 ? `(${e}.x + ${e}.y + ${e}.z)` : e, "je"), K = o((e, t, r, i)=>e.startsWith("uniforms.") && r > 4 ? typeof t == "string" ? i === "f16" ? `${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]` : `${e}[(${t}) / 4][(${t}) % 4]` : i === "f16" ? `${e}[${Math.floor(t / 8)}][${Math.floor(t % 8 / 4)}][${t % 8 % 4}]` : `${e}[${Math.floor(t / 4)}][${t % 4}]` : r > 1 ? `${e}[${t}]` : e, "F"), Yt = o((e, t, r, i, a)=>{
            let n = typeof r == "number", s = n ? r : r.length, l = [
                ...new Array(s).keys()
            ], d = s < 2 ? "u32" : s <= 4 ? `vec${s}<u32>` : `array<u32, ${s}>`, c = zr(t, a), m = typeof c == "string" ? c : c[1], f = typeof c == "string" ? c : c[0], y = {
                indices: d,
                value: m,
                storage: f,
                tensor: t
            }, _ = o((D)=>typeof D == "string" ? D : `${D}u`, "b"), w = {
                offsetToIndices: !1,
                indicesToOffset: !1,
                broadcastedIndicesToOffset: !1,
                set: !1,
                setByIndices: !1,
                get: !1,
                getByIndices: !1
            }, v = n ? "uniforms." : "", T = `${v}${e}_shape`, x = `${v}${e}_strides`, $ = "";
            for(let D = 0; D < s - 1; D++)$ += `
    let dim${D} = current / ${K(x, D, s)};
    let rest${D} = current % ${K(x, D, s)};
    indices[${D}] = dim${D};
    current = rest${D};
    `;
            $ += `indices[${s - 1}] = current;`;
            let E = s < 2 ? "" : `
  fn o2i_${e}(offset: u32) -> ${y.indices} {
    var indices: ${y.indices};
    var current = offset;
    ${$}
    return indices;
  }`, k = o((D)=>(w.offsetToIndices = !0, s < 2 ? D : `o2i_${e}(${D})`), "I"), z = [];
            if (s >= 2) for(let D = s - 1; D >= 0; D--)z.push(`${K(x, D, s)} * (indices[${D}])`);
            let A = s < 2 ? "" : `
  fn i2o_${e}(indices: ${y.indices}) -> u32 {
    return ${z.join("+")};
  }`, O = o((D)=>(w.indicesToOffset = !0, s < 2 ? D : `i2o_${e}(${D})`), "z"), S = o((...D)=>s === 0 ? "0u" : `${y.indices}(${D.map(_).join(",")})`, "v"), P = o((D, V)=>s < 2 ? `${D}` : `${K(D, V, s)}`, "M"), W = o((D, V, re)=>s < 2 ? `${D}=${re};` : `${K(D, V, s)}=${re};`, "N"), X = {}, F = o((D, V)=>{
                w.broadcastedIndicesToOffset = !0;
                let re = `${V.name}broadcastedIndicesTo${e}Offset`;
                if (re in X) return `${re}(${D})`;
                let ue = [];
                for(let Oe = s - 1; Oe >= 0; Oe--){
                    let Re = V.indicesGet("outputIndices", Oe + V.rank - s);
                    ue.push(`${P(x, Oe)} * (${Re} % ${P(T, Oe)})`);
                }
                return X[re] = `fn ${re}(outputIndices: ${V.type.indices}) -> u32 {
             return ${ue.length > 0 ? ue.join("+") : "0u"};
           }`, `${re}(${D})`;
            }, "q"), Z = o((D, V)=>(()=>{
                    if (y.storage === y.value) return `${e}[${D}]=${V};`;
                    if (y.storage === "vec2<u32>" && y.value === "i32") return `${e}[${D}]=vec2<u32>(u32(${V}), select(0u, 0xFFFFFFFFu, ${V} < 0));`;
                    if (y.storage === "vec2<u32>" && y.value === "u32") return `${e}[${D}]=vec2<u32>(u32(${V}), 0u);`;
                    if (y.storage === "u32" && y.value === "vec4<bool>") return `${e}[${D}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${V}));`;
                    throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`);
                })(), "Q"), B = o((D)=>(()=>{
                    if (y.storage === y.value) return `${e}[${D}]`;
                    if (y.storage === "vec2<u32>" && y.value === "i32") return `i32(${e}[${D}].x)`;
                    if (y.storage === "vec2<u32>" && y.value === "u32") return `u32(${e}[${D}].x)`;
                    if (y.storage === "u32" && y.value === "vec4<bool>") return `vec4<bool>(bool(${e}[${D}] & 0xFFu), bool(${e}[${D}] & 0xFF00u), bool(${e}[${D}] & 0xFF0000u), bool(${e}[${D}] & 0xFF000000u))`;
                    throw new Error(`not supported combination of storage type ${y.storage} and value type ${y.value} yet`);
                })(), "D"), U = s < 2 ? "" : `
  fn get_${e}ByIndices(indices: ${y.indices}) -> ${m} {
    return ${B(`i2o_${e}(indices)`)};
  }`, H = s < 2 ? "" : (()=>{
                let D = l.map((re)=>`d${re}: u32`).join(", "), V = l.map((re)=>`d${re}`).join(", ");
                return `
  fn get_${e}(${D}) -> ${m} {
    return get_${e}ByIndices(${S(V)});
  }`;
            })(), te = o((...D)=>{
                if (D.length !== s) throw new Error(`indices length must be ${s}`);
                let V = D.map(_).join(",");
                return s === 0 ? B("0u") : s === 1 ? B(V[0]) : (w.get = !0, w.getByIndices = !0, w.indicesToOffset = !0, `get_${e}(${V})`);
            }, "Y"), Y = o((D)=>s < 2 ? B(D) : (w.getByIndices = !0, w.indicesToOffset = !0, `get_${e}ByIndices(${D})`), "Z"), J = s < 2 ? "" : `
  fn set_${e}ByIndices(indices: ${y.indices}, value: ${m}) {
    ${Z(`i2o_${e}(indices)`, "value")}
  }`, pe = s < 2 ? "" : (()=>{
                let D = l.map((re)=>`d${re}: u32`).join(", "), V = l.map((re)=>`d${re}`).join(", ");
                return `
  fn set_${e}(${D}, value: ${m}) {
    set_${e}ByIndices(${S(V)}, value);
  }`;
            })();
            return {
                impl: o(()=>{
                    let D = [], V = !1;
                    return w.offsetToIndices && (D.push(E), V = !0), w.indicesToOffset && (D.push(A), V = !0), w.broadcastedIndicesToOffset && (Object.values(X).forEach((re)=>D.push(re)), V = !0), w.set && (D.push(pe), V = !0), w.setByIndices && (D.push(J), V = !0), w.get && (D.push(H), V = !0), w.getByIndices && (D.push(U), V = !0), !n && V && D.unshift(`const ${T} = ${y.indices}(${r.join(",")});`, `const ${x} = ${y.indices}(${R.computeStrides(r).join(",")});`), D.join(`
`);
                }, "impl"),
                type: y,
                offsetToIndices: k,
                indicesToOffset: O,
                broadcastedIndicesToOffset: F,
                indices: S,
                indicesGet: P,
                indicesSet: W,
                set: o((...D)=>{
                    if (D.length !== s + 1) throw new Error(`indices length must be ${s}`);
                    let V = D[s];
                    if (typeof V != "string") throw new Error("value must be string");
                    let re = D.slice(0, s).map(_).join(",");
                    return s === 0 ? Z("0u", V) : s === 1 ? Z(re[0], V) : (w.set = !0, w.setByIndices = !0, w.indicesToOffset = !0, `set_${e}(${re}, ${V})`);
                }, "set"),
                setByOffset: Z,
                setByIndices: o((D, V)=>s < 2 ? Z(D, V) : (w.setByIndices = !0, w.indicesToOffset = !0, `set_${e}ByIndices(${D}, ${V});`), "setByIndices"),
                get: te,
                getByOffset: B,
                getByIndices: Y,
                usage: i,
                name: e,
                strides: x,
                shape: T,
                rank: s
            };
        }, "Zr"), M = o((e, t, r, i = 1)=>Yt(e, t, r, "input", i), "O"), j = o((e, t, r, i = 1)=>Yt(e, t, r, "output", i), "R"), gp = o((e, t, r)=>Yt(e, t, r, "atomicOutput", 1), "Gs"), Ha = o((e, t, r, i = 1)=>Yt(e, t, r, "internal", i), "Qr"), Co = class {
            static{
                o(this, "mo");
            }
            constructor(e, t){
                this.normalizedDispatchGroup = e, this.limits = t, this.internalVariables = [], this.variables = [], this.uniforms = [], this.variableIndex = 0;
            }
            guardAgainstOutOfBoundsWorkgroupSizes(e) {
                return `if (global_idx >= ${typeof e == "number" ? `${e}u` : e}) { return; }`;
            }
            mainStart(e = Wt) {
                let t = typeof e == "number" ? e : e[0], r = typeof e == "number" ? 1 : e[1], i = typeof e == "number" ? 1 : e[2];
                if (t > this.limits.maxComputeWorkgroupSizeX || r > this.limits.maxComputeWorkgroupSizeY || i > this.limits.maxComputeWorkgroupSizeZ) throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);
                if (t * r * i > this.limits.maxComputeInvocationsPerWorkgroup) throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);
                let a = this.normalizedDispatchGroup[1] === 1 && this.normalizedDispatchGroup[2] === 1, n = a ? `@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>` : `@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`, s = a ? `let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;` : `let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t * r * i}u + local_idx;`;
                return `@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${n}) {
    ${s}
  `;
            }
            appendVariableUniforms(e) {
                e.rank !== 0 && (e.shape.startsWith("uniforms.") && this.uniforms.push({
                    name: e.shape.replace("uniforms.", ""),
                    type: "u32",
                    length: e.rank
                }), e.strides.startsWith("uniforms.") && this.uniforms.push({
                    name: e.strides.replace("uniforms.", ""),
                    type: "u32",
                    length: e.rank
                }));
            }
            declareVariable(e, t) {
                if (e.usage === "internal") throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");
                this.variables.push(e), this.appendVariableUniforms(e);
                let r = e.usage === "input" ? "read" : "read_write", i = e.usage === "atomicOutput" ? "atomic<i32>" : e.type.storage;
                return `@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`;
            }
            declareVariables(...e) {
                return e.map((t)=>this.declareVariable(t, this.variableIndex++)).join(`
`);
            }
            registerInternalVariable(e) {
                if (e.usage !== "internal") throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");
                this.internalVariables.push(e), this.appendVariableUniforms(e);
            }
            registerInternalVariables(...e) {
                return e.forEach((t)=>this.registerInternalVariable(t)), this;
            }
            registerUniform(e, t, r = 1) {
                return this.uniforms.push({
                    name: e,
                    type: t,
                    length: r
                }), this;
            }
            registerUniforms(e) {
                return this.uniforms = this.uniforms.concat(e), this;
            }
            uniformDeclaration() {
                if (this.uniforms.length === 0) return "";
                let e = [];
                for (let { name: t, type: r, length: i } of this.uniforms)if (i && i > 4) r === "f16" ? e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i / 8)}>`) : e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i / 4)}>`);
                else {
                    let a = i == null || i === 1 ? r : `vec${i}<${r}>`;
                    e.push(`${t}:${a}`);
                }
                return `
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`;
            }
            get additionalImplementations() {
                return this.uniformDeclaration() + this.variables.map((e)=>e.impl()).join(`
`) + this.internalVariables.map((e)=>e.impl()).join(`
`);
            }
            get variablesInfo() {
                if (this.uniforms.length === 0) return;
                let e = o((t)=>[
                        12,
                        10,
                        1,
                        6
                    ][[
                        "u32",
                        "f16",
                        "f32",
                        "i32"
                    ].indexOf(t)], "e");
                return this.uniforms.map((t)=>[
                        e(t.type),
                        t.length ?? 1
                    ]);
            }
        }, yp = o((e, t)=>new Co(e, t), "Hs");
    }), Ao, Di, Oo, Ro, Bo, No, Me, _p, wp, yt = q(()=>{
        ee(), ie(), xe(), ae(), Ao = o((e, t)=>{
            if (!e || e.length !== 1) throw new Error("Transpose requires 1 input.");
            if (t.length !== 0 && t.length !== e[0].dims.length) throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`);
        }, "Hf"), Di = o((e, t)=>t.length !== 0 ? t : [
                ...new Array(e).keys()
            ].reverse(), "Fs"), Oo = o((e, t)=>R.sortBasedOnPerm(e, Di(e.length, t)), "Ff"), Ro = o((e, t, r, i)=>{
            let a = `fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;
            for(let n = 0; n < t; ++n)a += `a[${e[n]}]=i[${n}];`;
            return a += "return a;}";
        }, "qf"), Bo = o((e, t)=>{
            let r = [], i = [];
            for(let a = 0; a < e.length; ++a)e[a] !== 1 && r.push(e[a]), e[t[a]] !== 1 && i.push(t[a]);
            return {
                newShape: r,
                newPerm: i
            };
        }, "Kf"), No = o((e, t)=>{
            let r = 0;
            for(let i = 0; i < e.length; ++i)if (t[e[i]] !== 1) {
                if (e[i] < r) return !1;
                r = e[i];
            }
            return !0;
        }, "jf"), Me = o((e, t)=>{
            let r = e.dataType, i = e.dims.length, a = Di(i, t), n = Oo(e.dims, a), s = e.dims, l = n, d = i < 2 || No(a, e.dims), c;
            if (d) return c = o((w)=>{
                let v = M("input", r, s, 4), T = j("output", r, l, 4);
                return `
  ${w.registerUniform("output_size", "u32").declareVariables(v, T)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`;
            }, "c"), {
                name: "TransposeCopy",
                shaderCache: {
                    inputDependencies: [
                        "type"
                    ]
                },
                getRunData: o(()=>{
                    let w = R.size(n);
                    return {
                        outputs: [
                            {
                                dims: n,
                                dataType: e.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(w / 64 / 4)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: Math.ceil(w / 4)
                            }
                        ]
                    };
                }, "getRunData"),
                getShaderSource: c
            };
            let { newShape: m, newPerm: f } = Bo(e.dims, a), y = R.areEqual(f, [
                2,
                3,
                1
            ]), _ = R.areEqual(f, [
                3,
                1,
                2
            ]);
            if (m.length === 2 || y || _) {
                s = y ? [
                    m[0],
                    m[1] * m[2]
                ] : _ ? [
                    m[0] * m[1],
                    m[2]
                ] : m, l = [
                    s[1],
                    s[0]
                ];
                let w = 16;
                return c = o((v)=>{
                    let T = M("a", r, s.length), x = j("output", r, l.length);
                    return `
  ${v.registerUniform("output_size", "u32").declareVariables(T, x)}
  var<workgroup> tile : array<array<${x.type.value}, ${w + 1}>, ${w}>;
  ${v.mainStart([
                        w,
                        w,
                        1
                    ])}
    let stride = (uniforms.output_shape[1] - 1) / ${w} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${w}u + local_id.x;
    let input_row = workgroup_id_x * ${w}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${T.getByIndices(`${T.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${w}u + local_id.x;
    let output_row = workgroup_id_y * ${w}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${x.setByIndices(`${x.type.indices}(output_row, output_col)`, "tile[local_id.x][local_id.y]")}
    }
  }`;
                }, "c"), {
                    name: "TransposeShared",
                    shaderCache: {
                        inputDependencies: [
                            "type"
                        ]
                    },
                    getRunData: o(()=>{
                        let v = R.size(n);
                        return {
                            outputs: [
                                {
                                    dims: n,
                                    dataType: e.dataType
                                }
                            ],
                            dispatchGroup: {
                                x: Math.ceil(l[1] / w),
                                y: Math.ceil(l[0] / w)
                            },
                            programUniforms: [
                                {
                                    type: 12,
                                    data: v
                                },
                                ...Q(s, l)
                            ]
                        };
                    }, "getRunData"),
                    getShaderSource: c
                };
            }
            return c = o((w)=>{
                let v = M("a", r, s.length), T = j("output", r, l.length);
                return `
  ${w.registerUniform("output_size", "u32").declareVariables(v, T)}

  ${Ro(a, i, v, T)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${T.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${T.setByOffset("global_idx", v.getByIndices("aIndices"))}
  }`;
            }, "c"), {
                name: "Transpose",
                shaderCache: {
                    hint: `${t}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getRunData: o(()=>{
                    let w = R.size(n);
                    return {
                        outputs: [
                            {
                                dims: n,
                                dataType: e.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(w / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: w
                            },
                            ...Q(s, l)
                        ]
                    };
                }, "getRunData"),
                getShaderSource: c
            };
        }, "Oe"), _p = o((e, t)=>{
            Ao(e.inputs, t.perm), e.compute(Me(e.inputs[0], t.perm));
        }, "qs"), wp = o((e)=>fe({
                perm: e.perm
            }), "Ks");
    }), Mo, Do, Uo, Po, qo, Wo, Lo, Vo, Go, Ho, Le, $p, bp, vp, xp, Sp, Tp, kp, Ip, Ep, zp, ty = q(()=>{
        ee(), ie(), ae(), Fa(), yt(), Mo = {
            max: "select(bestValue, candidate, candidate > bestValue)",
            min: "select(bestValue, candidate, candidate < bestValue)",
            mean: "bestValue + candidate",
            sum: "bestValue + candidate",
            prod: "bestValue * candidate",
            sumSquare: "bestValue + candidate * candidate",
            logSumExp: "bestValue + exp(candidate)",
            l1: "bestValue + abs(candidate)",
            l2: "bestValue + candidate * candidate",
            logSum: "bestValue + candidate"
        }, Do = {
            max: "select(bestValue, candidate, candidate > bestValue)",
            min: "select(bestValue, candidate, candidate < bestValue)",
            mean: "bestValue + candidate",
            sum: "bestValue + candidate",
            prod: "bestValue * candidate",
            sumSquare: "bestValue + candidate",
            logSumExp: "bestValue + candidate",
            l1: "bestValue + candidate",
            l2: "bestValue + candidate",
            logSum: "bestValue + candidate"
        }, Uo = {
            max: "_A[offset]",
            min: "_A[offset]",
            mean: "0",
            sum: "0",
            prod: "1",
            sumSquare: "0",
            logSumExp: "0",
            l1: "0",
            l2: "0",
            logSum: "0"
        }, Po = {
            max: "bestValue",
            min: "bestValue",
            sum: "bestValue",
            prod: "bestValue",
            sumSquare: "bestValue",
            logSumExp: "log(bestValue)",
            l1: "bestValue",
            l2: "sqrt(bestValue)",
            logSum: "log(bestValue)"
        }, qo = o((e, t)=>{
            let r = [];
            for(let i = t - e; i < t; ++i)r.push(i);
            return r;
        }, "Jf"), Wo = o((e, t)=>{
            let r = [], i = e.length;
            for(let n = 0; n < i; n++)t.indexOf(n) === -1 && r.push(e[n]);
            let a = t.map((n)=>e[n]);
            return [
                r,
                a
            ];
        }, "eh"), Lo = o((e, t)=>{
            let r = e.length + t.length, i = [], a = 0;
            for(let n = 0; n < r; n++)t.indexOf(n) === -1 ? i.push(e[a++]) : i.push(1);
            return i;
        }, "th"), Vo = o((e, t)=>{
            for(let r = 0; r < e.length; ++r)if (e[e.length - r - 1] !== t - 1 - r) return !1;
            return !0;
        }, "rh"), Go = o((e, t)=>{
            let r = [];
            if (!Vo(e, t)) {
                for(let i = 0; i < t; ++i)e.indexOf(i) === -1 && r.push(i);
                e.forEach((i)=>r.push(i));
            }
            return r;
        }, "nh"), Ho = o((e, t, r, i, a, n, s)=>{
            let l = r[0].dims, d = R.size(n), c = R.size(s), m = M("_A", r[0].dataType, l), f = j("output", a, n), y = 64;
            d === 1 && (y = 256);
            let _ = `
          var<workgroup> aBestValues : array<f32, ${y}>;
       `, w = o((v)=>`
        ${v.registerUniform("reduceSize", "u32").declareVariables(m, f)}
        ${_}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${v.mainStart(y)}

          let outputIndex = global_idx / ${y};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Uo[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${y}) {
           let candidate = f32(${m.getByOffset("offset + k")});
           bestValue = ${Mo[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${y}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Do[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex", `${i === "mean" ? `${f.type.storage}(bestValue / f32(uniforms.reduceSize))` : `${f.type.storage}(${Po[i]})`}`)};
         }
        }`, "y");
            return {
                name: e,
                shaderCache: {
                    hint: `${t};${y}`,
                    inputDependencies: [
                        "type"
                    ]
                },
                getShaderSource: w,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n,
                                dataType: a
                            }
                        ],
                        dispatchGroup: {
                            x: d
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: c
                            }
                        ]
                    }), "getRunData")
            };
        }, "oh"), Le = o((e, t, r, i)=>{
            let a = e.inputs.length === 1 ? r : ba(e.inputs, r), n = a.axes;
            n.length === 0 && !a.noopWithEmptyAxes && (n = e.inputs[0].dims.map((_, w)=>w));
            let s = R.normalizeAxes(n, e.inputs[0].dims.length), l = s, d = e.inputs[0], c = Go(l, e.inputs[0].dims.length);
            c.length > 0 && (d = e.compute(Me(e.inputs[0], c), {
                inputs: [
                    0
                ],
                outputs: [
                    -1
                ]
            })[0], l = qo(l.length, d.dims.length));
            let [m, f] = Wo(d.dims, l), y = m;
            a.keepDims && (y = Lo(m, s)), e.compute(Ho(t, a.cacheKey, [
                d
            ], i, e.inputs[0].dataType, y, f), {
                inputs: [
                    d
                ]
            });
        }, "it"), $p = o((e, t)=>{
            Le(e, "ReduceMeanShared", t, "mean");
        }, "js"), bp = o((e, t)=>{
            Le(e, "ReduceL1Shared", t, "l1");
        }, "Zs"), vp = o((e, t)=>{
            Le(e, "ReduceL2Shared", t, "l2");
        }, "Qs"), xp = o((e, t)=>{
            Le(e, "ReduceLogSumExpShared", t, "logSumExp");
        }, "Ys"), Sp = o((e, t)=>{
            Le(e, "ReduceMaxShared", t, "max");
        }, "Xs"), Tp = o((e, t)=>{
            Le(e, "ReduceMinShared", t, "min");
        }, "Js"), kp = o((e, t)=>{
            Le(e, "ReduceProdShared", t, "prod");
        }, "eu"), Ip = o((e, t)=>{
            Le(e, "ReduceSumShared", t, "sum");
        }, "tu"), Ep = o((e, t)=>{
            Le(e, "ReduceSumSquareShared", t, "sumSquare");
        }, "ru"), zp = o((e, t)=>{
            Le(e, "ReduceLogSumShared", t, "logSum");
        }, "nu");
    }), Ve, Fo, Vr, ba, Ge, jo, Ko, Qo, Zo, Yo, Xo, Jo, eu, tu, ru, He, Cp, Ap, Op, Rp, Bp, Np, Mp, Dp, Up, Pp, Fa = q(()=>{
        ee(), ie(), xe(), ae(), ty(), Ve = o((e)=>{
            if (!e || e.length === 0 || e.length > 2) throw new Error("Reduce op requires 1 or 2 inputs.");
            if (e.length === 2 && e[1].dims.length !== 1) throw new Error("Invalid axes input dims.");
        }, "at"), Fo = o((e)=>[
                "",
                "",
                `var value = ${e.getByIndices("input_indices")};`,
                ""
            ], "ih"), Vr = o((e, t, r, i, a, n, s = !1, l = !1)=>{
            let d = [], c = r[0].dims, m = c.length, f = R.normalizeAxes(a, m), y = !l && f.length === 0;
            c.forEach((v, T)=>{
                y || f.indexOf(T) >= 0 ? s && d.push(1) : d.push(v);
            });
            let _ = d.length, w = R.size(d);
            return {
                name: e,
                shaderCache: t,
                getShaderSource: o((v)=>{
                    let T = [], x = M("_A", r[0].dataType, m), $ = j("output", n, _), E = i(x, $, f), k = E[2];
                    for(let z = 0, A = 0; z < m; z++)y || f.indexOf(z) >= 0 ? (s && A++, k = `for(var j${z}: u32 = 0; j${z} < ${c[z]}; j${z}++) {
                  ${E[2].includes("last_index") ? `let last_index = j${z};` : ""}
                  ${x.indicesSet("input_indices", z, `j${z}`)}
                  ${k}
                }`) : (T.push(`${x.indicesSet("input_indices", z, $.indicesGet("output_indices", A))};`), A++);
                    return `

        ${v.registerUniform("output_size", "u32").declareVariables(x, $)}

        ${v.mainStart()}
          ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${x.type.indices};
          let output_indices = ${$.offsetToIndices("global_idx")};

          ${T.join(`
`)}
          ${E[0]}       // init ops for reduce max/min
          ${E[1]}
          ${k}
          ${E[3]}
          ${E.length === 4 ? $.setByOffset("global_idx", "value") : E.slice(4).join(`
`)}
        }`;
                }, "getShaderSource"),
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: d,
                                dataType: n
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(w / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: w
                            },
                            ...Q(c, d)
                        ]
                    }), "getRunData")
            };
        }, "Xr"), ba = o((e, t)=>{
            let r = [];
            return e[1].dims[0] > 0 && e[1].getBigInt64Array().forEach((i)=>r.push(Number(i))), fe({
                axes: r,
                keepDims: t.keepDims,
                noopWithEmptyAxes: t.noopWithEmptyAxes
            });
        }, "go"), Ge = o((e, t, r, i)=>{
            let a = e.inputs, n = a.length === 1 ? r : ba(a, r);
            e.compute(Vr(t, {
                hint: n.cacheKey,
                inputDependencies: [
                    "rank"
                ]
            }, [
                a[0]
            ], n.noopWithEmptyAxes && n.axes.length === 0 ? Fo : i, n.axes, a[0].dataType, n.keepDims, n.noopWithEmptyAxes), {
                inputs: [
                    0
                ]
            });
        }, "st"), jo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceLogSum", t, (r, i)=>[
                    `var value = ${i.type.storage}(0);`,
                    "",
                    `value += ${r.getByIndices("input_indices")};`,
                    "value = log(value);"
                ]);
        }, "ah"), Ko = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceL1", t, (r, i)=>[
                    `var value = ${i.type.storage}(0);`,
                    "",
                    `value += abs(${r.getByIndices("input_indices")});`,
                    ""
                ]);
        }, "sh"), Qo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceL2", t, (r, i)=>[
                    `var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,
                    "",
                    `t = ${r.getByIndices("input_indices")}; value += (t * t);`,
                    "value = sqrt(value);"
                ]);
        }, "uh"), Zo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceLogSumExp", t, (r, i)=>[
                    `var value = ${i.type.storage}(0);`,
                    "",
                    `value += exp(${r.getByIndices("input_indices")});`,
                    "value = log(value);"
                ]);
        }, "dh"), Yo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceMax", t, (r, i, a)=>{
                let n = [];
                for(let s = 0; s < r.rank; s++)(a.indexOf(s) >= 0 || a.length === 0) && n.push(r.indicesSet("input_indices", s, 0));
                return [
                    `${n.join(`
`)}`,
                    `var value = ${r.getByIndices("input_indices")};`,
                    `value = max(value, ${r.getByIndices("input_indices")});`,
                    ""
                ];
            });
        }, "lh"), Xo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceMean", t, (r, i, a)=>{
                let n = 1;
                for(let s = 0; s < r.rank; s++)(a.indexOf(s) >= 0 || a.length === 0) && (n *= e.inputs[0].dims[s]);
                return [
                    "var sum = f32(0);",
                    "",
                    `sum += f32(${r.getByIndices("input_indices")});`,
                    `let value = ${i.type.value}(sum / ${n});`
                ];
            });
        }, "ch"), Jo = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceMin", t, (r, i, a)=>{
                let n = [];
                for(let s = 0; s < r.rank; s++)(a.indexOf(s) >= 0 || a.length === 0) && n.push(`input_indices[${s}] = 0;`);
                return [
                    `${n.join(`
`)}`,
                    `var value = ${r.getByIndices("input_indices")};`,
                    `value = min(value, ${r.getByIndices("input_indices")});`,
                    ""
                ];
            });
        }, "ph"), eu = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceProd", t, (r, i)=>[
                    `var value = ${i.type.storage}(1);`,
                    "",
                    `value *= ${r.getByIndices("input_indices")};`,
                    ""
                ]);
        }, "mh"), tu = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceSum", t, (r, i)=>[
                    `var value = ${i.type.storage}(0);`,
                    "",
                    `value += ${r.getByIndices("input_indices")};`,
                    ""
                ]);
        }, "fh"), ru = o((e, t)=>{
            Ve(e.inputs), Ge(e, "ReduceSumSquare", t, (r, i)=>[
                    `var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,
                    "",
                    `t = ${r.getByIndices("input_indices")}; value += t * t;`,
                    ""
                ]);
        }, "hh"), He = o((e, t, r)=>{
            if (t.length === 0) return r;
            let i = 1, a = 1;
            for(let n = 0; n < t.length; n++)t.indexOf(n) === -1 ? i *= e[n] : a *= e[n];
            return a < 32 && i > 1024;
        }, "ut"), Cp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Xo(e, t) : $p(e, t);
        }, "iu"), Ap = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Ko(e, t) : bp(e, t);
        }, "au"), Op = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Qo(e, t) : vp(e, t);
        }, "su"), Rp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Zo(e, t) : xp(e, t);
        }, "uu"), Bp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Yo(e, t) : Sp(e, t);
        }, "du"), Np = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? Jo(e, t) : Tp(e, t);
        }, "lu"), Mp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? eu(e, t) : kp(e, t);
        }, "cu"), Dp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? tu(e, t) : Ip(e, t);
        }, "pu"), Up = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? ru(e, t) : Ep(e, t);
        }, "mu"), Pp = o((e, t)=>{
            He(e.inputs[0].dims, t.axes, t.noopWithEmptyAxes) ? jo(e, t) : zp(e, t);
        }, "fu");
    }), Ui, qp, Wp, va, ry = q(()=>{
        ee(), xe(), Fa(), Ui = o((e)=>{
            if (!e || e.length === 0 || e.length > 2) throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");
            if (e[0].dataType !== 1) throw new Error("Invalid input type.");
        }, "hu"), qp = o((e, t)=>{
            Ui(e.inputs);
            let r = o((i, a, n)=>{
                let s = [];
                for(let l = 0; l < i.rank; l++)(n.indexOf(l) >= 0 || n.length === 0) && s.push(`input_indices[${l}] = 0;`);
                return [
                    `${s.join(`
`)}`,
                    `var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,
                    `if (${i.getByIndices("input_indices")} ${t.selectLastIndex > 0 ? "<=" : "<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,
                    "",
                    a.setByOffset("global_idx", "best_index")
                ];
            }, "r");
            e.compute(Vr("ArgMin", {
                hint: t.cacheKey,
                inputDependencies: [
                    "rank"
                ]
            }, [
                e.inputs[0]
            ], r, [
                t.axis
            ], 7, t.keepDims), {
                inputs: [
                    0
                ]
            });
        }, "gu"), Wp = o((e, t)=>{
            Ui(e.inputs);
            let r = o((i, a, n)=>{
                let s = [];
                for(let l = 0; l < i.rank; l++)(n.indexOf(l) >= 0 || n.length === 0) && s.push(`input_indices[${l}] = 0;`);
                return [
                    `${s.join(`
`)}`,
                    `var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,
                    `if (${i.getByIndices("input_indices")} ${t.selectLastIndex > 0 ? ">=" : ">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,
                    "",
                    a.setByOffset("global_idx", "best_index")
                ];
            }, "r");
            e.compute(Vr("argMax", {
                hint: t.cacheKey,
                inputDependencies: [
                    "rank"
                ]
            }, [
                e.inputs[0]
            ], r, [
                t.axis
            ], 7, t.keepDims), {
                inputs: [
                    0
                ]
            });
        }, "yu"), va = o((e)=>fe(e), "yo");
    }), iu, Cr, au, nu, su, dr, ou, Lp, ja = q(()=>{
        ee(), ie(), Ga(), ae(), iu = o((e, t)=>{
            let r = e[0], i = e[1], a = e[2], n = e[3], s = e[4], l = e[5];
            if (s && l) throw new Error("Attention cannot have both past and attention_bias");
            if (r.dims.length !== 3) throw new Error('Input "input" must have 3 dimensions');
            let d = r.dims[0], c = r.dims[1], m = r.dims[2];
            if (a.dims.length !== 1) throw new Error('Input "bias" is expected to have 1 dimensions');
            if (i.dims.length !== 2) throw new Error('Input "weights" is expected to have 2 dimensions');
            if (i.dims[0] !== m) throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");
            if (a.dims[0] !== i.dims[1]) throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');
            let f = a.dims[0] / 3, y = f, _ = y;
            if (t.qkvHiddenSizes.length > 0) {
                if (t.qkvHiddenSizes.length !== 3) throw new Error("qkv_hidden_sizes attribute should have 3 elements");
                for (let E of t.qkvHiddenSizes)if (E % t.numHeads !== 0) throw new Error("qkv_hidden_sizes should be divisible by num_heads");
                f = t.qkvHiddenSizes[0], y = t.qkvHiddenSizes[1], _ = t.qkvHiddenSizes[2];
            }
            let w = c;
            if (f !== y) throw new Error("qkv_hidden_sizes first element should be same as the second");
            if (a.dims[0] !== f + y + _) throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');
            let v = 0;
            if (s) {
                if (y !== _) throw new Error('Input "past" expect k_hidden_size == v_hidden_size');
                if (s.dims.length !== 5) throw new Error('Input "past" must have 5 dimensions');
                if (s.dims[0] !== 2) throw new Error('Input "past" first dimension must be 2');
                if (s.dims[1] !== d) throw new Error('Input "past" second dimension must be batch_size');
                if (s.dims[2] !== t.numHeads) throw new Error('Input "past" third dimension must be num_heads');
                if (s.dims[4] !== y / t.numHeads) throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');
                t.pastPresentShareBuffer || (v = s.dims[3]);
            }
            let T = w + v, x = -1, $ = 0;
            if (n) throw new Error("Mask not supported");
            if (s) throw new Error("past is not supported");
            if (l) {
                if (l.dims.length !== 4) throw new Error('Input "attention_bias" must have 4 dimensions');
                if (l.dims[0] !== d || l.dims[1] !== t.numHeads || l.dims[2] !== c || l.dims[3] !== T) throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)');
            }
            return {
                batchSize: d,
                sequenceLength: c,
                pastSequenceLength: v,
                kvSequenceLength: w,
                totalSequenceLength: T,
                maxSequenceLength: x,
                inputHiddenSize: m,
                hiddenSize: f,
                vHiddenSize: _,
                headSize: Math.floor(f / t.numHeads),
                vHeadSize: Math.floor(_ / t.numHeads),
                numHeads: t.numHeads,
                isUnidirectional: !1,
                pastPresentShareBuffer: !1,
                maskFilterValue: t.maskFilterValue,
                maskType: $,
                scale: t.scale,
                broadcastResPosBias: !1,
                passPastInKv: !1,
                qkvFormat: 1
            };
        }, "gh"), Cr = o((e, t, r)=>t && e ? `
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       ` : `
    ${r ? "let past_sequence_length = uniforms.past_sequence_length" : ""};
    let present_sequence_length = total_sequence_length;
    `, "bo"), au = o((e, t, r, i, a, n, s, l)=>{
            let d = ve(s ? 1 : n), c = 64, m = n / d;
            m < c && (c = 32);
            let f = Math.ceil(n / d / c), y = [
                {
                    type: 12,
                    data: t
                },
                {
                    type: 12,
                    data: r
                },
                {
                    type: 12,
                    data: i
                },
                {
                    type: 12,
                    data: a
                },
                {
                    type: 12,
                    data: m
                },
                {
                    type: 12,
                    data: f
                }
            ], _ = ke(e.dataType, d), w = ze(1, d), v = [
                "type"
            ];
            s && v.push("type"), l && v.push("type");
            let T = o((x)=>{
                let $ = j("x", e.dataType, e.dims, d), E = [
                    $
                ], k = s ? M("seq_lens", s.dataType, s.dims) : void 0;
                k && E.push(k);
                let z = l ? M("total_sequence_length_input", l.dataType, l.dims) : void 0;
                z && E.push(z);
                let A = ze(e.dataType), O = [
                    {
                        name: "batch_size",
                        type: "u32"
                    },
                    {
                        name: "num_heads",
                        type: "u32"
                    },
                    {
                        name: "past_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "sequence_length",
                        type: "u32"
                    },
                    {
                        name: "total_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "elements_per_thread",
                        type: "u32"
                    }
                ];
                return `
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${x.registerUniforms(O).declareVariables(...E)}
  ${x.mainStart([
                    c,
                    1,
                    1
                ])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Cr(k, z, !1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s ? "u32(past_sequence_length + workgroup_id.y + 1)" : "total_sequence_length"};
    var thread_max_vector = ${w}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${w}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{
                    switch(d){
                        case 1:
                            return "thread_max_vector";
                        case 2:
                            return "max(thread_max_vector.x, thread_max_vector.y)";
                        case 4:
                            return "max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";
                        default:
                            throw new Error(`Unsupported components: ${d}`);
                    }
                })()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${w}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${w}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{
                    switch(d){
                        case 1:
                            return "sum_vector";
                        case 2:
                            return "sum_vector.x + sum_vector.y";
                        case 4:
                            return "sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";
                        default:
                            throw new Error(`Unsupported components: ${d}`);
                    }
                })()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${$.type.value}(${A}(1.0) / ${A}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${w}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s ? `
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${$.type.value}(${A}(0));
        }` : ""};
  }`;
            }, "S");
            return {
                name: "AttentionProbsSoftmax",
                shaderCache: {
                    hint: `${c};${_};${d}`,
                    inputDependencies: v
                },
                getShaderSource: T,
                getRunData: o(()=>({
                        outputs: [],
                        dispatchGroup: {
                            x: 1,
                            y: a,
                            z: t * r
                        },
                        programUniforms: y
                    }), "getRunData")
            };
        }, "yh"), nu = o((e, t, r, i, a, n, s, l, d)=>{
            let c = s + n.kvSequenceLength, m = [
                n.batchSize,
                n.numHeads,
                n.sequenceLength,
                c
            ], f = e > 1 && i, y = n.kvNumHeads ? n.kvNumHeads : n.numHeads, _ = f ? [
                n.batchSize,
                y,
                c,
                n.headSize
            ] : void 0, w = n.nReps ? n.nReps : 1, v = n.scale === 0 ? 1 / Math.sqrt(n.headSize) : n.scale, T = ve(n.headSize), x = n.headSize / T, $ = 12, E = {
                x: Math.ceil(c / $),
                y: Math.ceil(n.sequenceLength / $),
                z: n.batchSize * n.numHeads
            }, k = [
                {
                    type: 12,
                    data: n.sequenceLength
                },
                {
                    type: 12,
                    data: x
                },
                {
                    type: 12,
                    data: c
                },
                {
                    type: 12,
                    data: n.numHeads
                },
                {
                    type: 12,
                    data: n.headSize
                },
                {
                    type: 1,
                    data: v
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 12,
                    data: n.kvSequenceLength
                },
                {
                    type: 12,
                    data: w
                }
            ], z = f && i && R.size(i.dims) > 0, A = [
                "type",
                "type"
            ];
            z && A.push("type"), a && A.push("type"), l && A.push("type"), d && A.push("type");
            let O = [
                {
                    dims: m,
                    dataType: t.dataType,
                    gpuDataType: 0
                }
            ];
            f && O.push({
                dims: _,
                dataType: t.dataType,
                gpuDataType: 0
            });
            let S = o((P)=>{
                let W = M("q", t.dataType, t.dims, T), X = M("key", r.dataType, r.dims, T), F = [
                    W,
                    X
                ];
                if (z) {
                    let J = M("past_key", i.dataType, i.dims, T);
                    F.push(J);
                }
                a && F.push(M("attention_bias", a.dataType, a.dims));
                let Z = l ? M("seq_lens", l.dataType, l.dims) : void 0;
                Z && F.push(Z);
                let B = d ? M("total_sequence_length_input", d.dataType, d.dims) : void 0;
                B && F.push(B);
                let U = j("output", t.dataType, m), H = [
                    U
                ];
                f && H.push(j("present_key", t.dataType, _, T));
                let te = ze(1, T), Y = [
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "num_heads",
                        type: "u32"
                    },
                    {
                        name: "head_size",
                        type: "u32"
                    },
                    {
                        name: "alpha",
                        type: "f32"
                    },
                    {
                        name: "past_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "kv_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "n_reps",
                        type: "u32"
                    }
                ];
                return `
  const TILE_SIZE = ${$}u;

  var<workgroup> tileQ: array<${W.type.storage}, ${$ * $}>;
  var<workgroup> tileK: array<${W.type.storage}, ${$ * $}>;
  ${P.registerUniforms(Y).declareVariables(...F, ...H)}
  ${P.mainStart([
                    $,
                    $,
                    1
                ])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${w === 1 ? "headIdx" : "headIdx / uniforms.n_reps"};
    let kv_num_heads = ${w === 1 ? "uniforms.num_heads" : "uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Cr(Z, B, !0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${z && f ? "let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;" : ""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f ? "let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;" : ""}
    var value = ${te}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${z && f ? `
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }` : `
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f ? `if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }` : ""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${te}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{
                    switch(T){
                        case 1:
                            return "value";
                        case 2:
                            return "value.x + value.y";
                        case 4:
                            return "value.x + value.y + value.z + value.w";
                        default:
                            throw new Error(`Unsupported components: ${T}`);
                    }
                })()};
        output[outputIdx] = ${U.type.value} (sum * uniforms.alpha) + ${a ? "attention_bias[outputIdx]" : "0.0"};
    }
  }`;
            }, "v");
            return {
                name: "AttentionProbs",
                shaderCache: {
                    hint: `${T};${a !== void 0};${i !== void 0};${e}`,
                    inputDependencies: A
                },
                getRunData: o(()=>({
                        outputs: O,
                        dispatchGroup: E,
                        programUniforms: k
                    }), "getRunData"),
                getShaderSource: S
            };
        }, "bh"), su = o((e, t, r, i, a, n, s = void 0, l = void 0)=>{
            let d = n + a.kvSequenceLength, c = a.nReps ? a.nReps : 1, m = a.vHiddenSize * c, f = e > 1 && i, y = a.kvNumHeads ? a.kvNumHeads : a.numHeads, _ = f ? [
                a.batchSize,
                y,
                d,
                a.headSize
            ] : void 0, w = [
                a.batchSize,
                a.sequenceLength,
                m
            ], v = 12, T = {
                x: Math.ceil(a.vHeadSize / v),
                y: Math.ceil(a.sequenceLength / v),
                z: a.batchSize * a.numHeads
            }, x = [
                {
                    type: 12,
                    data: a.sequenceLength
                },
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: a.vHeadSize
                },
                {
                    type: 12,
                    data: a.numHeads
                },
                {
                    type: 12,
                    data: a.headSize
                },
                {
                    type: 12,
                    data: m
                },
                {
                    type: 12,
                    data: n
                },
                {
                    type: 12,
                    data: a.kvSequenceLength
                },
                {
                    type: 12,
                    data: c
                }
            ], $ = f && i && R.size(i.dims) > 0, E = [
                "type",
                "type"
            ];
            $ && E.push("type"), s && E.push("type"), l && E.push("type");
            let k = [
                {
                    dims: w,
                    dataType: t.dataType,
                    gpuDataType: 0
                }
            ];
            f && k.push({
                dims: _,
                dataType: t.dataType,
                gpuDataType: 0
            });
            let z = o((A)=>{
                let O = M("probs", t.dataType, t.dims), S = M("v", r.dataType, r.dims), P = [
                    O,
                    S
                ];
                $ && P.push(M("past_value", i.dataType, i.dims));
                let W = s ? M("seq_lens", s.dataType, s.dims) : void 0;
                s && P.push(W);
                let X = l ? M("total_sequence_length_input", l.dataType, l.dims) : void 0;
                l && P.push(X);
                let F = [
                    j("output", t.dataType, w)
                ];
                f && F.push(j("present_value", t.dataType, _));
                let Z = [
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "num_heads",
                        type: "u32"
                    },
                    {
                        name: "head_size",
                        type: "u32"
                    },
                    {
                        name: "v_hidden_size",
                        type: "u32"
                    },
                    {
                        name: "past_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "kv_sequence_length",
                        type: "u32"
                    },
                    {
                        name: "n_reps",
                        type: "u32"
                    }
                ];
                return `
  const TILE_SIZE = ${v}u;
  var<workgroup> tileQ: array<${O.type.value}, ${v * v}>;
  var<workgroup> tileV: array<${O.type.value}, ${v * v}>;
  ${A.registerUniforms(Z).declareVariables(...P, ...F)}
  ${A.mainStart([
                    v,
                    v,
                    1
                ])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c === 1 ? "headIdx" : "headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c === 1 ? "uniforms.num_heads" : "uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Cr(W, X, !0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${$ && f ? "let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;" : ""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f ? "let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;" : ""}
   var value = ${O.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${$ && f ? `
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      ` : `
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f ? `
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }` : ""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`;
            }, "E");
            return {
                name: "AttentionScore",
                shaderCache: {
                    hint: `${i !== void 0};${e}`,
                    inputDependencies: E
                },
                getRunData: o(()=>({
                        outputs: k,
                        dispatchGroup: T,
                        programUniforms: x
                    }), "getRunData"),
                getShaderSource: z
            };
        }, "wh"), dr = o((e, t, r, i, a, n, s, l, d, c, m = void 0, f = void 0)=>{
            let y = Math.min(e.outputCount, 1 + (s ? 1 : 0) + (l ? 1 : 0)), _ = y > 1 ? c.pastSequenceLength : 0, w = _ + c.kvSequenceLength, v = d && R.size(d.dims) > 0 ? d : void 0, T = [
                t,
                r
            ];
            y > 1 && s && R.size(s.dims) > 0 && T.push(s), v && T.push(v), m && T.push(m), f && T.push(f);
            let x = e.compute(nu(y, t, r, s, v, c, _, m, f), {
                inputs: T,
                outputs: y > 1 ? [
                    -1,
                    1
                ] : [
                    -1
                ]
            })[0];
            e.compute(au(x, c.batchSize, c.numHeads, _, c.sequenceLength, w, m, f), {
                inputs: m && f ? [
                    x,
                    m,
                    f
                ] : [
                    x
                ],
                outputs: []
            });
            let $ = [
                x,
                i
            ];
            y > 1 && l && R.size(l.dims) > 0 && $.push(l), m && $.push(m), f && $.push(f), e.compute(su(y, x, i, l, c, _, m, f), {
                inputs: $,
                outputs: y > 1 ? [
                    0,
                    2
                ] : [
                    0
                ]
            });
        }, "Wt"), ou = o((e, t)=>{
            let r = [
                t.batchSize,
                t.numHeads,
                t.sequenceLength,
                t.headSize
            ], i = t.sequenceLength, a = t.inputHiddenSize, n = t.headSize, s = 12, l = {
                x: Math.ceil(t.headSize / s),
                y: Math.ceil(t.sequenceLength / s),
                z: t.batchSize * t.numHeads
            }, d = [
                e.inputs[0],
                e.inputs[1],
                e.inputs[2]
            ], c = [
                {
                    type: 12,
                    data: i
                },
                {
                    type: 12,
                    data: a
                },
                {
                    type: 12,
                    data: n
                },
                {
                    type: 12,
                    data: t.numHeads
                },
                {
                    type: 12,
                    data: t.headSize
                },
                {
                    type: 12,
                    data: t.hiddenSize
                },
                {
                    type: 12,
                    data: t.hiddenSize + t.hiddenSize + t.vHiddenSize
                }
            ], m = o((f)=>{
                let y = j("output_q", d[0].dataType, r), _ = j("output_k", d[0].dataType, r), w = j("output_v", d[0].dataType, r), v = M("input", d[0].dataType, d[0].dims), T = M("weight", d[1].dataType, d[1].dims), x = M("bias", d[2].dataType, d[2].dims), $ = v.type.storage, E = [
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "num_heads",
                        type: "u32"
                    },
                    {
                        name: "head_size",
                        type: "u32"
                    },
                    {
                        name: "hidden_size",
                        type: "u32"
                    },
                    {
                        name: "ldb",
                        type: "u32"
                    }
                ];
                return `
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${$}, ${s * s}>;
  var<workgroup> tileWeightQ: array<${$}, ${s * s}>;
  var<workgroup> tileWeightK: array<${$}, ${s * s}>;
  var<workgroup> tileWeightV: array<${$}, ${s * s}>;
  ${f.registerUniforms(E).declareVariables(v, T, x, y, _, w)}
  ${f.mainStart([
                    s,
                    s,
                    1
                ])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${$}(0);
    var valueK = ${$}(0);
    var valueV = ${$}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`;
            }, "p");
            return e.compute({
                name: "AttentionPrepare",
                shaderCache: {
                    inputDependencies: [
                        "type",
                        "type",
                        "type"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: r,
                                dataType: e.inputs[0].dataType,
                                gpuDataType: 0
                            },
                            {
                                dims: r,
                                dataType: e.inputs[0].dataType,
                                gpuDataType: 0
                            },
                            {
                                dims: r,
                                dataType: e.inputs[0].dataType,
                                gpuDataType: 0
                            }
                        ],
                        dispatchGroup: l,
                        programUniforms: c
                    }), "getRunData"),
                getShaderSource: m
            }, {
                inputs: d,
                outputs: [
                    -1,
                    -1,
                    -1
                ]
            });
        }, "_h"), Lp = o((e, t)=>{
            let r = iu(e.inputs, t), [i, a, n] = ou(e, r);
            return dr(e, i, a, n, e.inputs[4], void 0, void 0, void 0, e.inputs[5], r);
        }, "wu");
    }), uu, lu, du, Vp, iy = q(()=>{
        qe(), ee(), ie(), xe(), ae(), uu = o((e, t)=>{
            if (!e || e.length !== 5) throw new Error("BatchNormalization requires 5 inputs");
            let r = o((i, a, n)=>{
                let s = a.length;
                if (s !== i.length) throw new Error(`${n}: num dimensions != ${s}`);
                a.forEach((l, d)=>{
                    if (l !== i[d]) throw new Error(`${n}: dim[${d}] do not match`);
                });
            }, "r");
            if (e[0].dims.length > 1) {
                let i = t.format === "NHWC" ? t.spatial ? e[0].dims.slice(-1) : e[0].dims.slice(-1).concat(e[0].dims.slice(1, e[0].dims.length - 1)) : e[0].dims.slice(1, t.spatial ? 2 : void 0);
                r(e[1].dims, i, "Invalid input scale"), r(e[2].dims, i, "Invalid input B"), r(e[3].dims, i, "Invalid input mean"), r(e[4].dims, i, "Invalid input var");
            } else r(e[1].dims, [
                1
            ], "Invalid input scale"), r(e[2].dims, [
                1
            ], "Invalid input B"), r(e[3].dims, [
                1
            ], "Invalid input mean"), r(e[4].dims, [
                1
            ], "Invalid input var");
        }, "vh"), lu = o((e, t)=>{
            let { epsilon: r, spatial: i, format: a } = t, n = e[0].dims, s = i ? ve(n[n.length - 1]) : 1, l = a === "NHWC" && n.length > 1 ? s : 1, d = R.size(n) / s, c = i, m = c ? n.length : n, f = M("x", e[0].dataType, e[0].dims, s), y = M("scale", e[1].dataType, e[1].dims, l), _ = M("bias", e[2].dataType, e[2].dims, l), w = M("inputMean", e[3].dataType, e[3].dims, l), v = M("inputVar", e[4].dataType, e[4].dims, l), T = j("y", e[0].dataType, m, s), x = o(()=>{
                let E = "";
                if (i) E = `let cOffset = ${n.length === 1 ? "0u" : a === "NHWC" ? `outputIndices[${n.length - 1}] / ${s}` : "outputIndices[1]"};`;
                else if (a === "NCHW") E = `
            ${T.indicesSet("outputIndices", "0", "0")}
            let cOffset = ${T.indicesToOffset("outputIndices")};`;
                else {
                    E = `var cIndices = ${y.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length - 1}];`;
                    for(let k = 1; k < y.rank; k++)E += `cIndices[${k}] = outputIndices[${k}];`;
                    E += `let cOffset = ${y.indicesToOffset("cIndices")};`;
                }
                return E;
            }, "x"), $ = o((E)=>`
  const epsilon = ${r};
  ${E.registerUniform("outputSize", "u32").declareVariables(f, y, _, w, v, T)}
  ${E.mainStart()}
  ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${T.offsetToIndices(`global_idx * ${s}`)};
    ${x()}
    let scale = ${y.getByOffset("cOffset")};
    let bias = ${_.getByOffset("cOffset")};
    let inputMean = ${w.getByOffset("cOffset")};
    let inputVar = ${v.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${T.setByOffset("global_idx", "value")}
  }`, "$");
            return {
                name: "BatchNormalization",
                shaderCache: {
                    hint: `${t.epsilon}_${t.format}_${i}_${s}`,
                    inputDependencies: c ? [
                        "rank",
                        "type",
                        "type",
                        "type",
                        "type"
                    ] : void 0
                },
                getShaderSource: $,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: e[0].dims,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(d / 64)
                        },
                        programUniforms: c ? [
                            {
                                type: 12,
                                data: d
                            },
                            ...Q(n)
                        ] : [
                            {
                                type: 12,
                                data: d
                            }
                        ]
                    }), "getRunData")
            };
        }, "$h"), du = o((e)=>fe(e), "xh"), Vp = o((e, t)=>{
            let { inputs: r, outputCount: i } = e, a = du({
                ...t,
                outputCount: i
            });
            if (ye.webgpu.validateInputContent && uu(r, a), t.trainingMode) throw new Error("BatchNormalization trainingMode is not supported yet.");
            e.compute(lu(r, a));
        }, "_u");
    }), pu, cu, Gp, ay = q(()=>{
        ie(), ae(), pu = o((e)=>{
            if (e[0].dims.length !== 3) throw new Error("input should have 3 dimensions");
            if (![
                320,
                640,
                1280
            ].includes(e[0].dims[2])) throw new Error("number of channels should be 320, 640 or 1280");
            if (e[1].dims.length !== 1) throw new Error("bias is expected to have 1 dimensions");
            if (e[0].dims[2] !== e[1].dims[0]) throw new Error("last dimension of input and bias are not the same");
        }, "Sh"), cu = o((e)=>{
            let t = e[0].dims, r = e[0].dims[2], i = R.size(t) / 4, a = e[0].dataType, n = M("input", a, t, 4), s = M("bias", a, [
                r
            ], 4), l = M("residual", a, t, 4), d = j("output", a, t, 4);
            return {
                name: "BiasAdd",
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: t,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(i / 64)
                        }
                    }), "getRunData"),
                getShaderSource: o((c)=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(n, s, l, d)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${n.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx", "value")}
  }`, "getShaderSource")
            };
        }, "Th"), Gp = o((e)=>{
            pu(e.inputs), e.compute(cu(e.inputs));
        }, "$u");
    }), hu, he, Hp, Fp, jp, Kp, Qp, Zp, Yp, Xp, Jp, fu, ec, tc, rc, ic, sr, ac, Ur, nc, sc, oc, uc, lc, dc, pc, cc, hc, fc, mc, gc, yc, _c, wc, $c, Pi, bc, xa, Sa, vc, xc, Sc, mu, gu, Tc, Ka = q(()=>{
        ee(), ie(), xe(), ae(), hu = o((e, t, r, i, a, n, s)=>{
            let l = Math.ceil(t / 4), d = "";
            typeof a == "string" ? d = `${a}(a)` : d = a("a");
            let c = M("inputData", r, [
                l
            ], 4), m = j("outputData", i, [
                l
            ], 4), f = [
                {
                    name: "vec_size",
                    type: "u32"
                }
            ];
            return s && f.push(...s), `
      ${e.registerUniforms(f).declareVariables(c, m)}

  ${n ?? ""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${m.setByOffset("global_idx", d)}
  }`;
        }, "Ih"), he = o((e, t, r, i, a, n = e.dataType, s, l)=>{
            let d = [
                {
                    type: 12,
                    data: Math.ceil(R.size(e.dims) / 4)
                }
            ];
            return s && d.push(...s), {
                name: t,
                shaderCache: {
                    hint: a,
                    inputDependencies: [
                        "type"
                    ]
                },
                getShaderSource: o((c)=>hu(c, R.size(e.dims), e.dataType, n, r, i, l), "getShaderSource"),
                getRunData: o((c)=>({
                        outputs: [
                            {
                                dims: e.dims,
                                dataType: n
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(R.size(c[0].dims) / 64 / 4)
                        },
                        programUniforms: d
                    }), "getRunData")
            };
        }, "he"), Hp = o((e)=>{
            e.compute(he(e.inputs[0], "Abs", "abs"));
        }, "Su"), Fp = o((e)=>{
            e.compute(he(e.inputs[0], "Acos", "acos"));
        }, "Tu"), jp = o((e)=>{
            e.compute(he(e.inputs[0], "Acosh", "acosh"));
        }, "Iu"), Kp = o((e)=>{
            e.compute(he(e.inputs[0], "Asin", "asin"));
        }, "Cu"), Qp = o((e)=>{
            e.compute(he(e.inputs[0], "Asinh", "asinh"));
        }, "Au"), Zp = o((e)=>{
            e.compute(he(e.inputs[0], "Atan", "atan"));
        }, "Eu"), Yp = o((e)=>{
            e.compute(he(e.inputs[0], "Atanh", "atanh"));
        }, "ku"), Xp = o((e)=>fe(e), "Pu"), Jp = o((e, t)=>{
            let r;
            switch(t.to){
                case 10:
                    r = "vec4<f16>";
                    break;
                case 1:
                    r = "vec4<f32>";
                    break;
                case 12:
                    r = "vec4<u32>";
                    break;
                case 6:
                    r = "vec4<i32>";
                    break;
                case 9:
                    r = "vec4<bool>";
                    break;
                default:
                    throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`);
            }
            e.compute(he(e.inputs[0], "Cast", r, void 0, t.cacheKey, t.to));
        }, "Ou"), fu = o((e)=>{
            let t, r, i = e.length >= 2 && e[1].data !== 0, a = e.length >= 3 && e[2].data !== 0;
            switch(e[0].dataType){
                case 1:
                    t = i ? e[1].getFloat32Array()[0] : -34028234663852886e22, r = a ? e[2].getFloat32Array()[0] : 34028234663852886e22;
                    break;
                case 10:
                    t = i ? e[1].getUint16Array()[0] : 64511, r = a ? e[2].getUint16Array()[0] : 31743;
                    break;
                default:
                    throw new Error("Unsupport data type");
            }
            return fe({
                min: t,
                max: r
            });
        }, "Ch"), ec = o((e, t)=>{
            let r = t || fu(e.inputs), i = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "Clip", (a)=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`, void 0, r.cacheKey, void 0, [
                {
                    type: e.inputs[0].dataType,
                    data: r.min
                },
                {
                    type: e.inputs[0].dataType,
                    data: r.max
                }
            ], [
                {
                    name: "min",
                    type: i
                },
                {
                    name: "max",
                    type: i
                }
            ]), {
                inputs: [
                    0
                ]
            });
        }, "zu"), tc = o((e)=>{
            e.compute(he(e.inputs[0], "Ceil", "ceil"));
        }, "Du"), rc = o((e)=>{
            e.compute(he(e.inputs[0], "Cos", "cos"));
        }, "Bu"), ic = o((e)=>{
            e.compute(he(e.inputs[0], "Cosh", "cosh"));
        }, "Mu"), sr = o((e)=>fe(e), "nr"), ac = o((e, t)=>{
            let r = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "Elu", (i)=>`elu_vf32(${i})`, `
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`, t.cacheKey));
        }, "Ru"), Ur = o((e = "f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`, "en"), nc = o((e)=>{
            let t = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "Erf", (r)=>`erf_vf32(${r})`, Ur(t)));
        }, "Uu"), sc = o((e)=>{
            e.compute(he(e.inputs[0], "Exp", "exp"));
        }, "Nu"), oc = o((e)=>{
            e.compute(he(e.inputs[0], "Floor", "floor"));
        }, "Vu"), uc = o((e)=>{
            let t = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "Gelu", (r)=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`, Ur(t)));
        }, "Lu"), lc = o((e, t)=>{
            let r = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "LeakyRelu", (i)=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`, `const leaky_relu_alpha_ = ${r}(${t.alpha});`, t.cacheKey));
        }, "Wu"), dc = o((e)=>{
            e.compute(he(e.inputs[0], "Not", (t)=>`!${t}`));
        }, "Gu"), pc = o((e)=>{
            e.compute(he(e.inputs[0], "Neg", (t)=>`-${t}`));
        }, "Hu"), cc = o((e)=>{
            e.compute(he(e.inputs[0], "Reciprocal", (t)=>`1.0/${t}`));
        }, "Fu"), hc = o((e)=>{
            let t = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "Relu", (r)=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`));
        }, "qu"), fc = o((e)=>{
            e.compute(he(e.inputs[0], "Sigmoid", (t)=>`(1.0 / (1.0 + exp(-${t})))`));
        }, "Ku"), mc = o((e)=>fe(e), "ju"), gc = o((e, t)=>{
            let r = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "HardSigmoid", (i)=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`, void 0, t.cacheKey));
        }, "Zu"), yc = o((e)=>{
            e.compute(he(e.inputs[0], "Sin", "sin"));
        }, "Qu"), _c = o((e)=>{
            e.compute(he(e.inputs[0], "Sinh", "sinh"));
        }, "Yu"), wc = o((e)=>{
            e.compute(he(e.inputs[0], "Sqrt", "sqrt"));
        }, "Xu"), $c = o((e)=>{
            e.compute(he(e.inputs[0], "Tan", "tan"));
        }, "Ju"), Pi = o((e)=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`, "ed"), bc = o((e)=>{
            e.compute(he(e.inputs[0], "Tanh", Pi));
        }, "td"), xa = o((e = "f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Pi("v")};
}
`, "wo"), Sa = o((e)=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`, "_o"), vc = o((e)=>{
            let t = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "FastGelu", Sa, xa(t), void 0, e.inputs[0].dataType));
        }, "rd"), xc = o((e, t)=>{
            let r = ze(e.inputs[0].dataType);
            return e.compute(he(e.inputs[0], "ThresholdedRelu", (i)=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`, `const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`, t.cacheKey)), 0;
        }, "nd"), Sc = o((e)=>{
            e.compute(he(e.inputs[0], "Log", "log"));
        }, "od"), mu = o((e, t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`, "Ah"), gu = o((e)=>`quick_gelu_impl(${e})`, "Eh"), Tc = o((e, t)=>{
            let r = ze(e.inputs[0].dataType);
            e.compute(he(e.inputs[0], "QuickGelu", gu, mu(r, t.alpha), t.cacheKey, e.inputs[0].dataType));
        }, "id");
    }), yu, _u, kc, ny = q(()=>{
        ie(), ae(), Ka(), yu = o((e)=>{
            if (e[0].dims.length !== 3) throw new Error("input should have 3 dimensions");
            if (![
                2560,
                5120,
                10240
            ].includes(e[0].dims[2])) throw new Error("hidden state should be 2560, 5120 or 10240");
            if (e[1].dims.length !== 1) throw new Error("bias is expected to have 1 dimensions");
            if (e[0].dims[2] !== e[1].dims[0]) throw new Error("last dimension of input and bias are not the same");
        }, "kh"), _u = o((e)=>{
            let t = e[0].dims.slice();
            t[2] = t[2] / 2;
            let r = M("input", e[0].dataType, e[0].dims, 4), i = M("bias", e[0].dataType, [
                e[0].dims[2]
            ], 4), a = j("output", e[0].dataType, t, 4), n = R.size(t) / 4, s = ke(e[0].dataType);
            return {
                name: "BiasSplitGelu",
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: t,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(n / 64)
                        }
                    }), "getRunData"),
                getShaderSource: o((l)=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2] / 4 / 2}u;

  ${l.declareVariables(r, i, a)}

  ${Ur(s)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx", "valueLeft * geluRight")}
  }`, "getShaderSource")
            };
        }, "Ph"), kc = o((e)=>{
            yu(e.inputs), e.compute(_u(e.inputs));
        }, "sd");
    }), wu, $u, Fe, Ic, Ec, zc, Cc, Ac, Oc, Rc, Bc, Nc, Mc, sy = q(()=>{
        ee(), ie(), ae(), wu = o((e, t, r, i, a, n, s, l, d, c, m, f)=>{
            let y, _;
            typeof l == "string" ? y = _ = o(($, E)=>`${l}((${$}),(${E}))`, "b") : typeof l == "function" ? y = _ = l : (y = l.scalar, _ = l.vector);
            let w = j("outputData", m, i.length, 4), v = M("aData", d, t.length, 4), T = M("bData", c, r.length, 4), x;
            if (a) if (n) {
                let $ = R.size(t) === 1, E = R.size(r) === 1, k = t.length > 0 && t[t.length - 1] % 4 === 0, z = r.length > 0 && r[r.length - 1] % 4 === 0;
                $ || E ? x = w.setByOffset("global_idx", _($ ? `${v.type.value}(${v.getByOffset("0")}.x)` : v.getByOffset("global_idx"), E ? `${T.type.value}(${T.getByOffset("0")}.x)` : T.getByOffset("global_idx"))) : x = `
            let outputIndices = ${w.offsetToIndices("global_idx * 4u")};
            let offsetA = ${v.broadcastedIndicesToOffset("outputIndices", w)};
            let offsetB = ${T.broadcastedIndicesToOffset("outputIndices", w)};
            ${w.setByOffset("global_idx", _(s || k ? v.getByOffset("offsetA / 4u") : `${v.type.value}(${v.getByOffset("offsetA / 4u")}[offsetA % 4u])`, s || z ? T.getByOffset("offsetB / 4u") : `${T.type.value}(${T.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `;
            } else x = w.setByOffset("global_idx", _(v.getByOffset("global_idx"), T.getByOffset("global_idx")));
            else {
                if (!n) throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");
                let $ = o((E, k, z = "")=>{
                    let A = `aData[indexA${k}][componentA${k}]`, O = `bData[indexB${k}][componentB${k}]`;
                    return `
            let outputIndices${k} = ${w.offsetToIndices(`global_idx * 4u + ${k}u`)};
            let offsetA${k} = ${v.broadcastedIndicesToOffset(`outputIndices${k}`, w)};
            let offsetB${k} = ${T.broadcastedIndicesToOffset(`outputIndices${k}`, w)};
            let indexA${k} = offsetA${k} / 4u;
            let indexB${k} = offsetB${k} / 4u;
            let componentA${k} = offsetA${k} % 4u;
            let componentB${k} = offsetB${k} % 4u;
            ${E}[${k}] = ${z}(${y(A, O)});
          `;
                }, "$");
                m === 9 ? x = `
            var data = vec4<u32>(0);
            ${$("data", 0, "u32")}
            ${$("data", 1, "u32")}
            ${$("data", 2, "u32")}
            ${$("data", 3, "u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));` : x = `
            ${$("outputData[global_idx]", 0)}
            ${$("outputData[global_idx]", 1)}
            ${$("outputData[global_idx]", 2)}
            ${$("outputData[global_idx]", 3)}
          `;
            }
            return `
        ${e.registerUniform("vec_size", "u32").declareVariables(v, T, w)}

        ${f ?? ""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${x}
      }`;
        }, "Oh"), $u = o((e, t, r, i, a, n, s = r.dataType)=>{
            let l = r.dims.map(Number), d = i.dims.map(Number), c = !R.areEqual(l, d), m = l, f = R.size(l), y = !1, _ = !1, w = [
                c
            ];
            if (c) {
                let v = qt.calcShape(l, d, !1);
                if (!v) throw new Error("Can't perform binary op on the given tensors");
                m = v.slice(), f = R.size(m);
                let T = R.size(l) === 1, x = R.size(d) === 1, $ = l.length > 0 && l[l.length - 1] % 4 === 0, E = d.length > 0 && d[d.length - 1] % 4 === 0;
                w.push(T), w.push(x), w.push($), w.push(E);
                let k = 1;
                for(let z = 1; z < m.length; z++){
                    let A = l[l.length - z], O = d[d.length - z];
                    if (A === O) k *= A;
                    else break;
                }
                k % 4 === 0 ? (_ = !0, y = !0) : (T || x || $ || E) && (y = !0);
            } else y = !0;
            return w.push(y), {
                name: e,
                shaderCache: {
                    hint: t + w.map((v)=>v.toString()).join("_"),
                    inputDependencies: [
                        "rank",
                        "rank"
                    ]
                },
                getShaderSource: o((v)=>wu(v, l, d, m, y, c, _, a, r.dataType, i.dataType, s, n), "getShaderSource"),
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: m,
                                dataType: s
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(f / 64 / 4)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: Math.ceil(R.size(m) / 4)
                            },
                            ...Q(l, d, m)
                        ]
                    }), "getRunData")
            };
        }, "zh"), Fe = o((e, t, r, i, a, n)=>{
            e.compute($u(t, a ?? "", e.inputs[0], e.inputs[1], r, i, n));
        }, "dt"), Ic = o((e)=>{
            Fe(e, "Add", (t, r)=>`${t}+${r}`);
        }, "dd"), Ec = o((e)=>{
            Fe(e, "Div", (t, r)=>`${t}/${r}`);
        }, "ld"), zc = o((e)=>{
            Fe(e, "Equal", {
                scalar: o((t, r)=>`u32(${t}==${r})`, "scalar"),
                vector: o((t, r)=>`vec4<u32>(${t}==${r})`, "vector")
            }, void 0, void 0, 9);
        }, "cd"), Cc = o((e)=>{
            Fe(e, "Mul", (t, r)=>`${t}*${r}`);
        }, "pd"), Ac = o((e)=>{
            let t = M("input", e.inputs[0].dataType, e.inputs[0].dims).type.value;
            Fe(e, "Pow", {
                scalar: o((r, i)=>`pow_custom(${r},${i})`, "scalar"),
                vector: o((r, i)=>`pow_vector_custom(${r},${i})`, "vector")
            }, `
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t === "i32" ? "round" : ""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `);
        }, "md"), Oc = o((e)=>{
            Fe(e, "Sub", (t, r)=>`${t}-${r}`);
        }, "fd"), Rc = o((e)=>{
            Fe(e, "Greater", {
                scalar: o((t, r)=>`u32(${t}>${r})`, "scalar"),
                vector: o((t, r)=>`vec4<u32>(${t}>${r})`, "vector")
            }, void 0, void 0, 9);
        }, "hd"), Bc = o((e)=>{
            Fe(e, "Less", {
                scalar: o((t, r)=>`u32(${t}<${r})`, "scalar"),
                vector: o((t, r)=>`vec4<u32>(${t}<${r})`, "vector")
            }, void 0, void 0, 9);
        }, "gd"), Nc = o((e)=>{
            Fe(e, "GreaterOrEqual", {
                scalar: o((t, r)=>`u32(${t}>=${r})`, "scalar"),
                vector: o((t, r)=>`vec4<u32>(${t}>=${r})`, "vector")
            }, void 0, void 0, 9);
        }, "yd"), Mc = o((e)=>{
            Fe(e, "LessOrEqual", {
                scalar: o((t, r)=>`u32(${t}<=${r})`, "scalar"),
                vector: o((t, r)=>`vec4<u32>(${t}<=${r})`, "vector")
            }, void 0, void 0, 9);
        }, "bd");
    }), bu, vu, xu, Su, Dc, Uc, oy = q(()=>{
        ee(), ie(), xe(), ae(), bu = o((e, t)=>{
            if (!e || e.length < 1) throw new Error("too few inputs");
            let r = 0, i = e[r], a = i.dataType, n = i.dims.length;
            e.forEach((s, l)=>{
                if (l !== r) {
                    if (s.dataType !== a) throw new Error("input tensors should be one type");
                    if (s.dims.length !== n) throw new Error("input tensors should have the same shape");
                    s.dims.forEach((d, c)=>{
                        if (c !== t && d !== i.dims[c]) throw new Error("non concat dimensions must match");
                    });
                }
            });
        }, "Bh"), vu = o((e, t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`, "Mh"), xu = o((e, t)=>{
            let r = e.length, i = [];
            for(let a = 0; a < r; ++a){
                let n = t.setByOffset("global_idx", e[a].getByIndices("indices"));
                r === 1 ? i.push(n) : a === 0 ? i.push(`if (inputIndex == ${a}u) { ${n} }`) : a === r - 1 ? i.push(`else { ${n} }`) : i.push(`else if (inputIndex == ${a}) { ${n} }`);
            }
            return i.join(`
`);
        }, "Rh"), Su = o((e, t, r, i)=>{
            let a = R.size(r), n = new Array(e.length), s = new Array(e.length), l = 0, d = [], c = [], m = [
                {
                    type: 12,
                    data: a
                }
            ];
            for(let v = 0; v < e.length; ++v)l += e[v].dims[t], n[v] = l, c.push(e[v].dims.length), s[v] = M(`input${v}`, i, c[v]), d.push("rank"), m.push({
                type: 12,
                data: n[v]
            });
            for(let v = 0; v < e.length; ++v)m.push(...Q(e[v].dims));
            m.push(...Q(r));
            let f = j("output", i, r.length), y = f.indicesGet("indices", t), _ = Array.from(Array(n.length).keys()).map((v)=>`uniforms.sizeInConcatAxis${v}`).join(","), w = o((v)=>`

  ${(()=>{
                    v.registerUniform("outputSize", "u32");
                    for(let T = 0; T < e.length; T++)v.registerUniform(`sizeInConcatAxis${T}`, "u32");
                    return v.declareVariables(...s, f);
                })()}

  ${vu(n.length, _)}

  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${f.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${y});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${n.length}u>(${_});
      ${y} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${xu(s, f)}
  }`, "y");
            return {
                name: "Concat",
                shaderCache: {
                    hint: `${t}`,
                    inputDependencies: d
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: r,
                                dataType: i
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(a / 64)
                        },
                        programUniforms: m
                    }), "getRunData"),
                getShaderSource: w
            };
        }, "Uh"), Dc = o((e, t)=>{
            let r = e.inputs, i = r[0].dims, a = R.normalizeAxis(t.axis, i.length);
            bu(r, a);
            let n = i.slice();
            n[a] = r.reduce((l, d)=>l + (d.dims.length > a ? d.dims[a] : 0), 0);
            let s = r.filter((l)=>R.size(l.dims) > 0);
            e.compute(Su(s, a, n, r[0].dataType), {
                inputs: s
            });
        }, "_d"), Uc = o((e)=>fe({
                axis: e.axis
            }), "vd");
    }), Ct, At, Ot, Qa, Bt = q(()=>{
        ee(), ie(), Ct = o((e, t, r = "f32")=>{
            switch(e.activation){
                case "Relu":
                    return `value = max(value, ${t}(0.0));`;
                case "Sigmoid":
                    return `value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;
                case "Clip":
                    return `value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;
                case "HardSigmoid":
                    return `value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;
                case "LeakyRelu":
                    return `value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;
                case "Tanh":
                    return `let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;
                case "":
                    return "";
                default:
                    throw new Error(`Unsupported activation ${e.activation}`);
            }
        }, "Ze"), At = o((e, t)=>{
            e.activation === "Clip" ? t.push({
                type: 1,
                data: e.clipMax
            }, {
                type: 1,
                data: e.clipMin
            }) : e.activation === "HardSigmoid" ? t.push({
                type: 1,
                data: e.alpha
            }, {
                type: 1,
                data: e.beta
            }) : e.activation === "LeakyRelu" && t.push({
                type: 1,
                data: e.alpha
            });
        }, "Qe"), Ot = o((e, t)=>{
            e.activation === "Clip" ? t.push({
                name: "clip_max",
                type: "f32"
            }, {
                name: "clip_min",
                type: "f32"
            }) : e.activation === "HardSigmoid" ? t.push({
                name: "alpha",
                type: "f32"
            }, {
                name: "beta",
                type: "f32"
            }) : e.activation === "LeakyRelu" && t.push({
                name: "alpha",
                type: "f32"
            });
        }, "Ye"), Qa = o((e)=>{
            let t = e?.activation || "";
            if (t === "HardSigmoid") {
                let [r, i] = e?.activation_params || [
                    .2,
                    .5
                ];
                return {
                    activation: t,
                    alpha: r,
                    beta: i
                };
            } else if (t === "Clip") {
                let [r, i] = e?.activation_params || [
                    dp,
                    pp
                ];
                return {
                    activation: t,
                    clipMax: i,
                    clipMin: r
                };
            } else if (t === "LeakyRelu") {
                let [r] = e?.activation_params || [
                    .01
                ];
                return {
                    activation: t,
                    alpha: r
                };
            }
            return {
                activation: t
            };
        }, "rn");
    }), Ee, Pc, Za = q(()=>{
        Ee = o((e, t)=>{
            switch(e){
                case 1:
                    return t;
                case 2:
                    return `vec2<${t}>`;
                case 3:
                    return `vec3<${t}>`;
                case 4:
                    return `vec4<${t}>`;
                default:
                    throw new Error(`${e}-component is not supported.`);
            }
        }, "Ee"), Pc = o((e)=>`
      ${e ? "value = value + getBiasByOutputCoords(coords);" : ""}
      `, "xd");
    }), qc, uy = q(()=>{
        qc = o((e)=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`, "Sd");
    }), ur, Ya, Xa = q(()=>{
        ee(), ie(), ae(), Bt(), ur = o((e, t, r, i, a)=>{
            let n = i - r;
            return `
      ${Array.from({
                length: r
            }).map((s, l)=>`
      if (${K(t.shape, l, t.rank)} != 1) {
        ${t.indicesSet(e, l, K(a, l + n, i))}
      } else {
        ${t.indicesSet(e, l, 0)}
      }`).join("")}
`;
        }, "or"), Ya = o((e, t, r, i, a = !1, n)=>{
            let s = e[0].dims, l = e[1].dims, d = s[s.length - 2], c = l[l.length - 1], m = s[s.length - 1], f = ve(c), y = ve(m), _ = ve(d), w = R.size(r) / f / _, v = e.length > 2, T = i ? i.slice(0, -2) : r.slice(0, -2), x = [
                R.size(T),
                d,
                c
            ], $ = [
                {
                    type: 12,
                    data: w
                },
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: c
                },
                {
                    type: 12,
                    data: m
                }
            ];
            At(t, $), $.push(...Q(T, s, l)), v && $.push(...Q(e[2].dims)), $.push(...Q(x));
            let E = o((k)=>{
                let z = Ha("batch_dims", e[0].dataType, T.length), A = M("a", e[0].dataType, s.length, y), O = M("b", e[1].dataType, l.length, f), S = j("output", e[0].dataType, x.length, f), P = ke(S.type.tensor), W = Ct(t, S.type.value, P), X = [
                    A,
                    O
                ], F = "";
                if (v) {
                    let U = a ? f : 1;
                    X.push(M("bias", e[2].dataType, e[2].dims.length, U)), F = `${a ? `value += bias[col / ${U}];` : `value += ${S.type.value}(bias[row + i]);`}`;
                }
                let Z = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    }
                ];
                Ot(t, Z);
                let B = o(()=>{
                    let U = `var a_data: ${A.type.value};`;
                    for(let H = 0; H < y; H++)U += `
              let b_data${H} = b[(b_offset + (k + ${H}) * uniforms.N + col) / ${f}];`;
                    for(let H = 0; H < _; H++){
                        U += `a_data = a[(a_offset + (row + ${H}) * uniforms.K + k) / ${y}];`;
                        for(let te = 0; te < y; te++)U += `
            values[${H}] = fma(${O.type.value}(a_data${y === 1 ? "" : `[${te}]`}), b_data${te}, values[${H}]);
`;
                    }
                    return U;
                }, "W");
                return `
  ${k.registerUniforms(Z).registerInternalVariables(z).declareVariables(...X, S)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${_};
    let row = (index1 % stride1) * ${_};
    let batch = index1 / stride1;

    ${r.length === 2 ? "" : `let batch_indices = ${z.offsetToIndices("batch")};`}

    var a_indices: ${A.type.indices};
    ${ur("a_indices", A, A.rank - 2, z.rank, "batch_indices")}
    ${A.indicesSet("a_indices", A.rank - 2, 0)}
    ${A.indicesSet("a_indices", A.rank - 1, 0)}
    let a_offset = ${A.indicesToOffset("a_indices")};

    var b_indices: ${O.type.indices};
    ${ur("b_indices", O, O.rank - 2, z.rank, "batch_indices")}
    ${O.indicesSet("b_indices", O.rank - 2, 0)}
    ${O.indicesSet("b_indices", O.rank - 1, 0)}
    let b_offset = ${O.indicesToOffset("b_indices")};
    var values: array<${S.type.value}, ${_}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${y}) {
      ${B()}
    }
    for (var i = 0u; i < ${_}u; i++) {
      var value = values[i];
      ${F}
      ${W}
      let cur_indices = ${S.type.indices}(batch, row + i, col);
      let offset = ${S.indicesToOffset("cur_indices")};
      ${S.setByOffset(`offset / ${f}`, "value")};
    }
  }
  `;
            }, "I");
            return {
                name: "MatMulNaive",
                shaderCache: {
                    hint: `${t.activation};${f};${y};${_};${a}`,
                    inputDependencies: v ? [
                        "rank",
                        "rank",
                        "rank"
                    ] : [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n ? n(r) : r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(w / 64)
                        },
                        programUniforms: $
                    }), "getRunData"),
                getShaderSource: E
            };
        }, "on");
    }), Tu, ku, Ta, qi, Iu, ka, Eu, Gr, Ja = q(()=>{
        ee(), ie(), ae(), Bt(), Xa(), Za(), Tu = o((e, t)=>e ? `
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t ? ", batchIndices" : ""});
        ` : `
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t ? ", batchIndices" : ""});
        `, "Nh"), ku = o((e, t)=>e ? `
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t === 3 ? "" : "let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t === 3 ? "" : "acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }` : `
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t === 3 ? "" : "acc[i] = BCached3 * ACached.w + acc[i];"}
        }`, "Vh"), Ta = o((e, t, r = "f32", i, a = !1, n = 32, s = !1, l = 32)=>{
            let d = t[1] * e[1], c = t[0] * e[0], m = a ? d : n, f = a ? n : d, y = m / t[0], _ = n / t[1];
            if (!((a && y === 4 && e[1] === 4 || !a && (y === 3 || y === 4)) && m % t[0] === 0 && n % t[1] === 0 && e[0] === 4)) throw new Error(`If transposeA ${a} is true, innerElementSize ${y} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${y} must be 3 or 4.
  tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);
            return `
var<workgroup> mm_Asub: array<array<vec${y}<${r}>, ${m / y}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${c / e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${y};
const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s ? "0" : "i32(globalId.z)"};
  ${i ? `let batchIndices = ${i.offsetToIndices("u32(batch)")};` : ""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${s ? `${Math.ceil(l / n)}` : "(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s ? `i32(globalId.z) * ${l}` : "0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${_};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Tu(a, i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i ? ", batchIndices" : ""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${y === 3 ? "" : "let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${ku(a, y)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`;
        }, "vo"), qi = o((e, t)=>e ? `
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t ? ", batchIndices" : ""});
            ` : `
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t ? ", batchIndices" : ""});
            `, "Id"), Iu = o((e)=>e ? "let ACached = mm_Asub[k][tileRow + innerRow];" : "let ACached = mm_Asub[tileRow + innerRow][k];", "Lh"), ka = o((e, t, r = "f32", i, a = !1, n = 32, s = !1, l = 32, d = !1)=>{
            let c = e[1] * t[1], m = e[0] * t[0], f = a ? c : n, y = a ? n : c;
            if (!(y % t[1] === 0 && f % t[0] === 0 && n % t[1] === 0)) throw new Error(`tileAHight ${y} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);
            let _ = y / t[1], w = f / t[0], v = n / t[1], T = d ? `
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${m};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${y}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${qi(a, i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i ? ", batchIndices" : ""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a ? `mm_Asub[k][localRow + innerRow * ${t[1]}];` : `mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    ` : `
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${_};
let tileColA = i32(localId.x) * ${w};
let tileRowB = i32(localId.y) * ${v};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${_}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${w}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${qi(a, i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i ? ", batchIndices" : ""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Iu(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;
            return `
  var<workgroup> mm_Asub : array<array<${r}, ${f}>, ${y}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${m}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s ? "0" : "i32(globalId.z)"};
    ${i ? `let batchIndices = ${i.offsetToIndices("u32(batch)")};` : ""}
    let num_tiles = ${s ? `${Math.ceil(l / n)}` : "(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s ? `i32(globalId.z) * ${l}` : "0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${T}
  }
`;
        }, "$o"), Eu = o((e, t, r, i, a = !1)=>{
            let [n, s, l, d] = i, c = ke(i[0].type.tensor);
            return `
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Ee(e, c)} {
      var value = ${Ee(e, c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${ur("aIndices", s, s.rank - 2, n.rank, "batchIndices")}
        ${s.indicesSet("aIndices", s.rank - 2, "u32(row)")}
        ${s.indicesSet("aIndices", s.rank - 1, "u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Ee(e, c)} {
      var value = ${Ee(e, c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${l.type.indices};
        ${ur("bIndices", l, l.rank - 2, n.rank, "batchIndices")}
        ${l.indicesSet("bIndices", l.rank - 2, "u32(row)")}
        ${l.indicesSet("bIndices", l.rank - 1, "u32(colIn)")}
        value = ${l.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ee(e, c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t ? `value = value + ${a ? "bias[colIn]" : `${Ee(e, c)}(bias[row])`};` : ""}
        ${r}
        ${d.setByIndices("vec3<u32>(coords)", "value")}
      }
    }
    `;
        }, "Wh"), Gr = o((e, t, r, i, a = !1, n)=>{
            let s = e[0].dims, l = e[1].dims, d = s.slice(0, -2), c = l.slice(0, -2), m = i ? i.slice(0, -2) : r.slice(0, -2), f = R.size(m), y = s[s.length - 2], _ = s[s.length - 1], w = l[l.length - 1], v = _ % 4 === 0 && w % 4 === 0, T = y <= 8 ? [
                4,
                1,
                1
            ] : [
                4,
                4,
                1
            ], x = [
                8,
                8,
                1
            ], $ = [
                Math.ceil(w / x[0] / T[0]),
                Math.ceil(y / x[1] / T[1]),
                Math.ceil(f / x[2] / T[2])
            ], E = v ? 4 : 1, k = [
                ...d,
                y,
                _ / E
            ], z = k.length, A = [
                ...c,
                _,
                w / E
            ], O = A.length, S = [
                f,
                y,
                w / E
            ], P = [
                {
                    type: 6,
                    data: y
                },
                {
                    type: 6,
                    data: w
                },
                {
                    type: 6,
                    data: _
                }
            ];
            At(t, P), P.push(...Q(m, k, A));
            let W = [
                "rank",
                "rank"
            ], X = e.length > 2;
            X && (P.push(...Q(e[2].dims)), W.push("rank")), P.push(...Q(S));
            let F = o((Z)=>{
                let B = m.length, U = Ha("batchDims", e[0].dataType, B, 1), H = ke(e[0].dataType), te = M("a", e[0].dataType, z, E), Y = M("b", e[1].dataType, O, E), J = j("result", e[0].dataType, S.length, E), pe = [
                    te,
                    Y
                ];
                if (X) {
                    let Oe = a ? E : 1;
                    pe.push(M("bias", e[2].dataType, e[2].dims.length, Oe));
                }
                let D = [
                    {
                        name: "dim_a_outer",
                        type: "i32"
                    },
                    {
                        name: "dim_b_outer",
                        type: "i32"
                    },
                    {
                        name: "dim_inner",
                        type: "i32"
                    }
                ];
                Ot(t, D);
                let V = ke(J.type.tensor), re = Ct(t, J.type.value, V), ue = Eu(E, X, re, [
                    U,
                    te,
                    Y,
                    J
                ], a);
                return `
  ${Z.registerUniforms(D).registerInternalVariables(U).declareVariables(...pe, J)}
  ${ue}
  ${v ? Ta(T, x, H, U) : ka(T, x, H, U)}
                   `;
            }, "q");
            return {
                name: "MatMul",
                shaderCache: {
                    hint: `${T};${t.activation};${v};${a}`,
                    inputDependencies: W
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n ? n(r) : r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: $[0],
                            y: $[1],
                            z: $[2]
                        },
                        programUniforms: P
                    }), "getRunData"),
                getShaderSource: F
            };
        }, "ir");
    }), zu, Wc, ly = q(()=>{
        ee(), st(), ae(), Bt(), Za(), uy(), Ja(), zu = o((e, t, r, i, a = !1, n, s = 4, l = 4, d = 4, c = "f32")=>{
            let m = o((P)=>{
                switch(P){
                    case 1:
                        return "resData = x[xIndex];";
                    case 3:
                        return `resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;
                    case 4:
                        return "resData = x[xIndex / 4];";
                    default:
                        throw new Error(`innerElementSize ${P} is not supported.`);
                }
            }, "p"), f = o((P)=>{
                switch(P){
                    case 1:
                        return "return w[row * i32(uniforms.w_shape[3]) + colIn];";
                    case 4:
                        return "return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";
                    default:
                        throw new Error(`innerElementSize ${P} is not supported.`);
                }
            }, "m"), y = e ? `
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    ` : `
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `, _ = e ? `
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    ` : `
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `, w = e ? "i32(uniforms.x_shape[1])" : "i32(uniforms.x_shape[2])", v = e ? "i32(uniforms.x_shape[2])" : "i32(uniforms.x_shape[3])", T = e ? "row" : "col", x = e ? "col" : "row", $ = `
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e ? "i32(uniforms.result_shape[2])" : "i32(uniforms.result_shape[3])"};
    let outRow = ${T} / outWidth;
    let outCol = ${T} % outWidth;

    let WRow = ${x} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${x} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${x} % inChannels;
    var resData = ${Ee(s, c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${w} && xCol >= 0 && xCol < ${v}) {
      ${y}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${m(s)}
    }
    return resData;`, E = e ? t && i ? `
    let col = colIn * ${s};
    ${$}` : `
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${$}
    }
    return ${Ee(s, c)}(0.0);` : i && r ? `
    let col = colIn * ${s};
    ${$}` : `
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${$}
    }
    return ${Ee(s, c)}(0.0);`, k = e ? i && r ? f(l) : `
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(l)}
    }
    return ${Ee(l, c)}(0.0);` : `
    let col = colIn * ${l};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(l)}
    }
    return ${Ee(l, c)}(0.0);`, z = Ee(d, c), A = Ee(e ? s : l, c), O = Ee(e ? l : s, c), S = Ct(n, z, c);
            return `
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e ? E : k}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${O} {
      ${e ? k : E}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${z}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e ? "i32(uniforms.result_shape[2])" : "i32(uniforms.result_shape[3])"};
      ${_}
      ${Pc(a)}
      ${S}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`;
        }, "Gh"), Wc = o((e, t, r, i, a, n, s, l, d)=>{
            let c = t.format === "NHWC", m = c ? e[0].dims[3] : e[0].dims[1], f = r[0], y = c ? r[2] : r[3], _ = c ? r[1] : r[2], w = c ? r[3] : r[1], v = c && (m % 4 === 0 || m % 3 === 0) && w % 4 === 0, T = c ? w : y * _, x = c ? y * _ : w, $ = [
                8,
                8,
                1
            ], E = i <= 8 ? [
                4,
                1,
                1
            ] : [
                4,
                4,
                1
            ], k = [
                Math.ceil(T / $[0] / E[0]),
                Math.ceil(x / $[1] / E[1]),
                Math.ceil(f / $[2] / E[2])
            ];
            de("verbose", ()=>`[conv2d_mm_webgpu] dispatch = ${k}`);
            let z = v ? c && m % 4 !== 0 ? 3 : 4 : 1, A = $[1] * E[1], O = $[0] * E[0], S = Math.max($[0] * z, $[1]), P = i % A === 0, W = a % O === 0, X = n % S === 0, F = v ? [
                z,
                4,
                4
            ] : [
                1,
                1,
                1
            ], Z = [
                {
                    type: 6,
                    data: i
                },
                {
                    type: 6,
                    data: a
                },
                {
                    type: 6,
                    data: n
                },
                {
                    type: 6,
                    data: [
                        t.pads[0],
                        t.pads[1]
                    ]
                },
                {
                    type: 6,
                    data: t.strides
                },
                {
                    type: 6,
                    data: t.dilations
                }
            ];
            At(t, Z), Z.push(...Q(e[0].dims, e[1].dims));
            let B = [
                "rank",
                "rank"
            ];
            s && (Z.push(...Q(e[2].dims)), B.push("rank")), Z.push(...Q(r));
            let U = o((H)=>{
                let te = [
                    {
                        name: "dim_a_outer",
                        type: "i32"
                    },
                    {
                        name: "dim_b_outer",
                        type: "i32"
                    },
                    {
                        name: "dim_inner",
                        type: "i32"
                    },
                    {
                        name: "pad",
                        type: "i32",
                        length: 2
                    },
                    {
                        name: "stride",
                        type: "i32",
                        length: 2
                    },
                    {
                        name: "dilation",
                        type: "i32",
                        length: 2
                    }
                ];
                Ot(t, te);
                let Y = v ? 4 : 1, J = ke(e[0].dataType), pe = `
      fn setOutputAtIndex(flatIndex : i32, value : ${v ? `vec4<${J}>` : J}) {
        result[flatIndex] = ${v ? `vec4<${J}>` : J}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${v ? `vec4<${J}>` : J}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${v ? "/ 4" : ""}, value);
      }`, D = M("x", e[0].dataType, e[0].dims.length, z === 3 ? 1 : z), V = M("w", e[1].dataType, e[1].dims.length, Y), re = [
                    D,
                    V
                ], ue = j("result", e[0].dataType, r.length, Y);
                if (s) {
                    let Oe = M("bias", e[2].dataType, e[2].dims.length, Y);
                    re.push(Oe), pe += `
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${v ? `vec4<${J}>` : J} {
          return bias[coords.${c ? "w" : "y"}${v ? "/ 4" : ""}];
        }`;
                }
                return `
        ${qc("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${H.registerUniforms(te).declareVariables(...re, ue)}
        ${pe}
        ${zu(c, P, W, X, s, t, F[0], F[1], F[2], J)}
        ${v ? Ta(E, $, J, void 0, !c, S) : ka(E, $, J, void 0, !c, S, !1, void 0, l)}`;
            }, "W");
            return {
                name: "Conv2DMatMul",
                shaderCache: {
                    hint: `${t.cacheKey};${z};${v};${P};${W};${X};${A};${O};${S}`,
                    inputDependencies: B
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: d ? d(r) : r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: k[0],
                            y: k[1],
                            z: k[2]
                        },
                        programUniforms: Z
                    }), "getRunData"),
                getShaderSource: U
            };
        }, "Cd");
    }), Cu, Wi, Xt, Au, Li, Ou, Lc, Vc, dy = q(()=>{
        ee(), st(), ie(), ae(), Bt(), Za(), Cu = o((e)=>{
            let t = 1;
            for(let r = 0; r < e.length; r++)t *= e[r];
            return t;
        }, "Hh"), Wi = o((e)=>typeof e == "number" ? [
                e,
                e,
                e
            ] : e, "Ed"), Xt = o((e, t)=>t <= 1 ? e : e + (e - 1) * (t - 1), "un"), Au = o((e, t, r, i = 1)=>{
            let a = Xt(t, i);
            return Math.floor((e[0] * (r - 1) - r + a) / 2);
        }, "Fh"), Li = o((e, t, r, i, a)=>{
            a == null && (a = Au(e, t[0], i[0]));
            let n = [
                0,
                0,
                0,
                r
            ];
            for(let s = 0; s < 3; s++)e[s] + 2 * a >= t[s] && (n[s] = Math.trunc((e[s] - t[s] + 2 * a) / i[s] + 1));
            return n;
        }, "kd"), Ou = o((e, t, r, i, a, n, s, l, d, c)=>{
            let m, f, y, _;
            if (e === "VALID" && (e = 0), typeof e == "number") {
                m = {
                    top: e,
                    bottom: e,
                    left: e,
                    right: e,
                    front: e,
                    back: e
                };
                let w = Li([
                    t,
                    r,
                    i,
                    1
                ], [
                    l,
                    d,
                    c
                ], 1, [
                    a,
                    n,
                    s
                ], e);
                f = w[0], y = w[1], _ = w[2];
            } else if (Array.isArray(e)) {
                if (!e.every((v, T, x)=>v === x[0])) throw Error(`Unsupported padding parameter: ${e}`);
                m = {
                    top: e[0],
                    bottom: e[1],
                    left: e[2],
                    right: e[3],
                    front: e[4],
                    back: e[5]
                };
                let w = Li([
                    t,
                    r,
                    i,
                    1
                ], [
                    l,
                    d,
                    c
                ], 1, [
                    a,
                    n,
                    s
                ], e[0]);
                f = w[0], y = w[1], _ = w[2];
            } else if (e === "SAME_UPPER") {
                f = Math.ceil(t / a), y = Math.ceil(r / n), _ = Math.ceil(i / s);
                let w = (f - 1) * a + l - t, v = (y - 1) * n + d - r, T = (_ - 1) * s + c - i, x = Math.floor(w / 2), $ = w - x, E = Math.floor(v / 2), k = v - E, z = Math.floor(T / 2), A = T - z;
                m = {
                    top: E,
                    bottom: k,
                    left: z,
                    right: A,
                    front: x,
                    back: $
                };
            } else throw Error(`Unknown padding parameter: ${e}`);
            return {
                padInfo: m,
                outDepth: f,
                outHeight: y,
                outWidth: _
            };
        }, "qh"), Lc = o((e, t, r, i, a, n = !1, s = "channelsLast")=>{
            let l, d, c, m, f;
            if (s === "channelsLast") [l, d, c, m, f] = e;
            else if (s === "channelsFirst") [l, f, d, c, m] = e;
            else throw new Error(`Unknown dataFormat ${s}`);
            let [y, , _, w, v] = t, [T, x, $] = Wi(r), [E, k, z] = Wi(i), A = Xt(_, E), O = Xt(w, k), S = Xt(v, z), { padInfo: P, outDepth: W, outHeight: X, outWidth: F } = Ou(a, d, c, m, T, x, $, A, O, S), Z = n ? y * f : y, B = [
                0,
                0,
                0,
                0,
                0
            ];
            return s === "channelsFirst" ? B = [
                l,
                Z,
                W,
                X,
                F
            ] : s === "channelsLast" && (B = [
                l,
                W,
                X,
                F,
                Z
            ]), {
                batchSize: l,
                dataFormat: s,
                inDepth: d,
                inHeight: c,
                inWidth: m,
                inChannels: f,
                outDepth: W,
                outHeight: X,
                outWidth: F,
                outChannels: Z,
                padInfo: P,
                strideDepth: T,
                strideHeight: x,
                strideWidth: $,
                filterDepth: _,
                filterHeight: w,
                filterWidth: v,
                effectiveFilterDepth: A,
                effectiveFilterHeight: O,
                effectiveFilterWidth: S,
                dilationDepth: E,
                dilationHeight: k,
                dilationWidth: z,
                inShape: e,
                outShape: B,
                filterShape: t
            };
        }, "Pd"), Vc = o((e, t, r, i, a, n)=>{
            let s = n === "channelsLast";
            s ? e[0].dims[3] : e[0].dims[1];
            let l = [
                64,
                1,
                1
            ], d = {
                x: r.map((T, x)=>x)
            }, c = [
                Math.ceil(Cu(d.x.map((T)=>r[T])) / l[0]),
                1,
                1
            ];
            de("verbose", ()=>`[conv3d_naive_webgpu] dispatch = ${c}`);
            let m = 1, f = R.size(r), y = [
                {
                    type: 12,
                    data: f
                },
                {
                    type: 12,
                    data: i
                },
                {
                    type: 12,
                    data: a
                },
                {
                    type: 12,
                    data: t.strides
                },
                {
                    type: 12,
                    data: t.dilations
                }
            ];
            At(t, y), y.push(...Q(e[0].dims, e[1].dims));
            let _ = [
                "rank",
                "rank"
            ], w = e.length === 3;
            w && (y.push(...Q(e[2].dims)), _.push("rank")), y.push(...Q(r));
            let v = o((T)=>{
                let x = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "filter_dims",
                        type: "u32",
                        length: i.length
                    },
                    {
                        name: "pads",
                        type: "u32",
                        length: a.length
                    },
                    {
                        name: "strides",
                        type: "u32",
                        length: t.strides.length
                    },
                    {
                        name: "dilations",
                        type: "u32",
                        length: t.dilations.length
                    }
                ];
                Ot(t, x);
                let $ = 1, E = ke(e[0].dataType), k = M("x", e[0].dataType, e[0].dims.length, m), z = M("W", e[1].dataType, e[1].dims.length, $), A = [
                    k,
                    z
                ], O = j("result", e[0].dataType, r.length, $), S = "";
                if (w) {
                    let X = M("bias", e[2].dataType, e[2].dims.length, $);
                    A.push(X), S += `
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${E} {
          return bias[${s ? K("coords", 4, 5) : K("coords", 1, 5)}];
        }`;
                }
                let P = Ee(m, E), W = Ct(t, P, E);
                return `
            ${S}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${k.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${z.getByIndices("aIndices")};
            }
          ${T.registerUniforms(x).declareVariables(...A, O)}
          ${T.mainStart()}
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${O.offsetToIndices("global_idx")};
              let batch = ${K("coords", 0, k.rank)};
              let d2 = ${s ? K("coords", k.rank - 1, k.rank) : K("coords", 1, k.rank)};
              let xFRCCorner = vec3<u32>(${s ? K("coords", 1, k.rank) : K("coords", 2, k.rank)},
              ${s ? K("coords", 2, k.rank) : K("coords", 3, k.rank)},
              ${s ? K("coords", 3, k.rank) : K("coords", 4, k.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s ? K("uniforms.x_shape", 1, k.rank) : K("uniforms.x_shape", 2, k.rank)};
              let xShapeZ = ${s ? K("uniforms.x_shape", 2, k.rank) : K("uniforms.x_shape", 3, k.rank)};
              let xShapeW = ${s ? K("uniforms.x_shape", 3, k.rank) : K("uniforms.x_shape", 4, k.rank)};
              let xShapeU = ${s ? K("uniforms.x_shape", 4, k.rank) : K("uniforms.x_shape", 1, k.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s ? `let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            ` : `let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s ? `value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);` : `value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s ? `let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      ` : `let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s ? `let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      ` : `let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${w ? "value = value + getBiasByOutputCoords(coords)" : ""};
              ${W}
              result[global_idx] = f32(value);
          }`;
            }, "x");
            return {
                name: "Conv3DNaive",
                shaderCache: {
                    hint: `${t.cacheKey};${s};${m};${w}`,
                    inputDependencies: _
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: c[0],
                            y: c[1],
                            z: c[2]
                        },
                        programUniforms: y
                    }), "getRunData"),
                getShaderSource: v
            };
        }, "Od");
    }), Gc, Hc, py = q(()=>{
        ee(), ie(), ae(), Bt(), Gc = o((e, t, r, i)=>{
            let a = e.length > 2, n = a ? "value += b[output_channel];" : "", s = e[0].dims, l = e[1].dims, d = t.format === "NHWC", c = d ? r[3] : r[1], m = c / t.group, f = d && m >= 4 ? ve(c) : 1, y = R.size(r) / f, _ = [
                {
                    type: 12,
                    data: y
                },
                {
                    type: 12,
                    data: t.dilations
                },
                {
                    type: 12,
                    data: [
                        t.strides[0],
                        t.strides[1]
                    ]
                },
                {
                    type: 12,
                    data: [
                        t.pads[0],
                        t.pads[1]
                    ]
                },
                {
                    type: 12,
                    data: m
                }
            ];
            At(t, _), _.push(...Q(s, [
                l[0],
                l[1],
                l[2],
                l[3] / f
            ]));
            let w = a ? [
                "rank",
                "rank",
                "rank"
            ] : [
                "rank",
                "rank"
            ];
            _.push(...Q([
                r[0],
                r[1],
                r[2],
                r[3] / f
            ]));
            let v = o((T)=>{
                let x = j("output", e[0].dataType, r.length, f), $ = ke(x.type.tensor), E = Ct(t, x.type.value, $), k = M("x", e[0].dataType, s.length), z = M("w", e[1].dataType, l.length, f), A = [
                    k,
                    z
                ];
                a && A.push(M("b", e[2].dataType, e[2].dims, f));
                let O = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "dilations",
                        type: "u32",
                        length: t.dilations.length
                    },
                    {
                        name: "strides",
                        type: "u32",
                        length: 2
                    },
                    {
                        name: "pads",
                        type: "u32",
                        length: 2
                    },
                    {
                        name: "output_channels_per_group",
                        type: "u32"
                    }
                ];
                Ot(t, O);
                let S = d ? `
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${k.get("batch", "xHeight", "xWidth", "input_channel")};
            let wVal = ${z.get("wHeight", "wWidth", "wInChannel", "output_channel")};
            value += xVal * wVal;
          }
        }
      }
      ` : `
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${k.get("batch", "input_channel", "xHeight", "xWidth")};
            let wVal = ${z.get("output_channel", "wInChannel", "wHeight", "wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;
                return `
  ${T.registerUniforms(O).declareVariables(...A, x)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${x.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d ? 3 : 1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d ? 1 : 2}], outputIndices[${d ? 2 : 3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d ? 2 : 1}];

    var value: ${x.type.value} = ${x.type.value}(0);
    ${S}
    ${n}
    ${E}
    ${x.setByOffset("global_idx", "value")}
  }`;
            }, "w");
            return {
                name: "GroupedConv",
                shaderCache: {
                    hint: `${t.cacheKey}_${f}`,
                    inputDependencies: w
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: i ? i(r) : r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(y / 64)
                        },
                        programUniforms: _
                    }), "getRunData"),
                getShaderSource: v
            };
        }, "Dd"), Hc = o((e, t, r, i)=>{
            let a = e.length > 2, n = ve(r[3]), s = ve(r[2]), l = R.size(r) / n / s, d = [
                e[0].dims[0],
                e[0].dims[1],
                e[0].dims[2],
                e[0].dims[3] / n
            ], c = [
                e[1].dims[0],
                e[1].dims[1],
                e[1].dims[2],
                e[1].dims[3] / n
            ], m = [
                r[0],
                r[1],
                r[2],
                r[3] / n
            ], f = [
                {
                    type: 12,
                    data: l
                },
                {
                    type: 6,
                    data: [
                        t.strides[0],
                        t.strides[1]
                    ]
                },
                {
                    type: 6,
                    data: [
                        t.pads[0],
                        t.pads[1]
                    ]
                }
            ];
            At(t, f), f.push(...Q(d, c, m));
            let y = (s - 1) * t.strides[1] + c[1], _ = o((w)=>{
                let v = j("output", e[0].dataType, m.length, n), T = ke(v.type.tensor), x = Ct(t, v.type.value, T), $ = M("x", e[0].dataType, d.length, n), E = M("w", e[1].dataType, c.length, n), k = [
                    $,
                    E
                ];
                a && k.push(M("b", e[2].dataType, e[2].dims, n));
                let z = a ? "value += b[output_channel];" : "", A = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "strides",
                        type: "i32",
                        length: 2
                    },
                    {
                        name: "pads",
                        type: "i32",
                        length: 2
                    }
                ];
                return Ot(t, A), `
  ${w.registerUniforms(A).declareVariables(...k, v)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${$.type.value}, ${y}>;
    var values: array<${v.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${y}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${$.get("batch", "u32(x_height)", "u32(x_width)", "input_channel")};
          } else {
            x_vals[i] = ${$.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${E.get("w_height", "w_width", "0", "output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${z}
      ${x}
      ${v.set("batch", "row", "col + i", "output_channel", "value")};
    }
  }`;
            }, "b");
            return {
                name: "GroupedConv-Vectorize",
                shaderCache: {
                    hint: `${t.cacheKey};${n};${s};${y};${c[0]};${c[1]}`,
                    inputDependencies: a ? [
                        "rank",
                        "rank",
                        "type"
                    ] : [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: i ? i(r) : r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(l / 64)
                        },
                        programUniforms: f
                    }), "getRunData"),
                getShaderSource: _
            };
        }, "Bd");
    }), Ru, Ar, Bu, Or, Ia, Vi, Nu, Mu, Ea, cy = q(()=>{
        ie(), ly(), dy(), Ja(), py(), Bt(), Xa(), yt(), Ru = o((e, t, r, i, a, n)=>{
            let s = e[0], l = e.slice(n ? 1 : 2, n ? 3 : 4), d = l.length, c = t[0], m = t.slice(2).map((y, _)=>y + (y - 1) * (r[_] - 1)), f = l.map((y, _)=>y + i[_] + i[_ + d]).map((y, _)=>Math.floor((y - m[_] + a[_]) / a[_]));
            return f.splice(0, 0, s), f.splice(n ? 3 : 1, 0, c), f;
        }, "Kh"), Ar = [
            2,
            3,
            1,
            0
        ], Bu = o((e, t)=>{
            if (!e || e.length !== 2 && e.length !== 3) throw new Error("Conv requires 2 or 3 inputs");
            if (e[0].dims.length > 5) throw new Error("greater than 5D is not supported");
            if (e[0].dims.length !== e[1].dims.length) throw new Error("filter does not have same dimension as input");
            let r = e[0].dims[t.format === "NHWC" ? e[0].dims.length - 1 : 1], i = e[1].dims[1] * t.group;
            if (r !== i) throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");
            if (e.length === 3 && (e[2].dims.length !== 1 || e[1].dims[0] !== e[2].dims[0])) throw new Error("invalid bias");
            let a = e[0].dims.length - 2;
            if (t.dilations.length !== a) throw new Error(`dilations should be ${a}D`);
            if (t.strides.length !== a) throw new Error(`strides should be ${a}D`);
            if (t.pads.length !== a * 2) throw new Error(`pads should be ${a * 2}D`);
            if (t.kernelShape.length !== 0 && t.kernelShape.length !== e[1].dims.length - 2) throw new Error("invalid kernel shape");
        }, "jh"), Or = o((e, t)=>{
            let r = e.kernelShape.slice();
            r.length < t[1].dims.length - 2 && r.push(...Array(t[1].dims.length - 2 - r.length).fill(0));
            for(let n = 2; n < t[1].dims.length; ++n)r[n - 2] === 0 && (r[n - 2] = t[1].dims[n]);
            let i = e.pads.slice();
            Lr.adjustPadsBasedOnAutoPad(t[0].dims, e.strides, e.dilations, r, i, e.format === "NHWC", e.autoPad);
            let a = Object.assign({}, e);
            return Object.assign(a, {
                kernelShape: r,
                pads: i
            }), a;
        }, "So"), Ia = o((e)=>{
            let t = Qa(e), r = e.format, i = [
                "NOTSET",
                "VALID",
                "SAME_UPPER",
                "SAME_LOWER"
            ][e.auto_pad], a = e.dilations, n = e.group, s = e.kernel_shape, l = e.pads, d = e.strides, c = e.w_is_const();
            return {
                autoPad: i,
                format: r,
                dilations: a,
                group: n,
                kernelShape: s,
                pads: l,
                strides: d,
                wIsConst: c,
                ...t,
                cacheKey: `${e.format};${t.activation};`
            };
        }, "To"), Vi = o((e, t, r, i)=>{
            let a = r.format === "NHWC", n = Ru(t[0].dims, t[1].dims, r.dilations, r.pads, r.strides, a);
            if (r.group !== 1) {
                let A = [
                    t[0]
                ];
                if (a) {
                    let O = e.kernelCustomData.wT ?? e.compute(Me(t[1], Ar), {
                        inputs: [
                            1
                        ],
                        outputs: [
                            r.wIsConst ? -2 : -1
                        ]
                    })[0];
                    r.wIsConst && !e.kernelCustomData.wT && (e.kernelCustomData.wT = O), A.push(O);
                } else A.push(t[1]);
                t.length === 3 && A.push(t[2]), !e.adapterInfo.isArchitecture("ampere") && a && t[1].dims[0] === r.group && t[1].dims[1] === 1 && r.dilations[0] === 1 && r.dilations[1] === 1 ? e.compute(Hc(A, r, n, i), {
                    inputs: A
                }) : e.compute(Gc(A, r, n, i), {
                    inputs: A
                });
                return;
            }
            let s = t.length === 3, l = t[0].dims[a ? 1 : 2], d = t[0].dims[a ? 2 : 3], c = t[0].dims[a ? 3 : 1], m = t[1].dims[2], f = t[1].dims[3], y = n[a ? 1 : 2], _ = n[a ? 2 : 3], w = n[a ? 3 : 1], v = a && m === l && f === d && r.pads[0] === 0 && r.pads[1] === 0;
            if (v || m === 1 && f === 1 && r.dilations[0] === 1 && r.dilations[1] === 1 && r.strides[0] === 1 && r.strides[1] === 1 && r.pads[0] === 0 && r.pads[1] === 0) {
                let A = n[0], O, S, P, W = [];
                if (a) {
                    let Z = e.kernelCustomData.wT ?? e.compute(Me(t[1], Ar), {
                        inputs: [
                            1
                        ],
                        outputs: [
                            r.wIsConst ? -2 : -1
                        ]
                    })[0];
                    if (r.wIsConst && !e.kernelCustomData.wT && (e.kernelCustomData.wT = Z), v) {
                        let B = l * d * c;
                        O = t[0].reshape([
                            1,
                            A,
                            B
                        ]), S = Z.reshape([
                            1,
                            B,
                            w
                        ]), P = [
                            1,
                            A,
                            w
                        ];
                    } else O = t[0].reshape([
                        A,
                        l * d,
                        c
                    ]), S = Z.reshape([
                        1,
                        c,
                        w
                    ]), P = [
                        A,
                        y * _,
                        w
                    ];
                    W.push(O), W.push(S);
                } else O = t[0].reshape([
                    A,
                    c,
                    l * d
                ]), S = t[1].reshape([
                    1,
                    w,
                    c
                ]), P = [
                    A,
                    w,
                    y * _
                ], W.push(S), W.push(O);
                s && W.push(t[2]);
                let X = P[2], F = W[0].dims[W[0].dims.length - 1];
                X < 8 && F < 8 ? e.compute(Ya(W, r, n, P, a, i), {
                    inputs: W
                }) : e.compute(Gr(W, r, n, P, a, i), {
                    inputs: W
                });
                return;
            }
            let T = !0, x = e.kernelCustomData.wT ?? e.compute(Me(t[1], Ar), {
                inputs: [
                    1
                ],
                outputs: [
                    r.wIsConst ? -2 : -1
                ]
            })[0];
            r.wIsConst && !e.kernelCustomData.wT && (e.kernelCustomData.wT = x);
            let $ = [
                t[0],
                x
            ];
            s && $.push(t[2]);
            let E = a ? y * _ : w, k = a ? w : y * _, z = m * f * c;
            e.compute(Wc($, r, n, E, k, z, s, T, i), {
                inputs: $
            });
        }, "Rd"), Nu = o((e, t)=>{
            let r = t.format === "NHWC", i = [
                e.inputs[0].reshape(r ? [
                    e.inputs[0].dims[0],
                    1,
                    e.inputs[0].dims[1],
                    e.inputs[0].dims[2]
                ] : [
                    e.inputs[0].dims[0],
                    e.inputs[0].dims[1],
                    1,
                    e.inputs[0].dims[2]
                ]),
                e.inputs[1].reshape([
                    e.inputs[1].dims[0],
                    e.inputs[1].dims[1],
                    1,
                    e.inputs[1].dims[2]
                ])
            ];
            e.inputs.length === 3 && i.push(e.inputs[2]);
            let a = [
                0,
                t.pads[0],
                0,
                t.pads[1]
            ], n = [
                1
            ].concat(t.strides), s = [
                1
            ].concat(t.dilations), l = [
                1
            ].concat(t.kernelShape), d = Or({
                ...t,
                pads: a,
                strides: n,
                dilations: s,
                kernelShape: l
            }, i);
            Vi(e, i, d, (c)=>r ? [
                    c[0],
                    c[2],
                    c[3]
                ] : [
                    c[0],
                    c[1],
                    c[3]
                ]);
        }, "Zh"), Mu = o((e, t, r)=>{
            let i = r.format === "NHWC" ? "channelsLast" : "channelsFirst", a = Or(r, t), n = r.autoPad === "NOTSET" ? r.pads : r.autoPad, s = Lc(t[0].dims, t[1].dims, r.strides, r.dilations, n, !1, i);
            e.compute(Vc(t, a, s.outShape, [
                s.filterDepth,
                s.filterHeight,
                s.filterWidth
            ], [
                s.padInfo.front,
                s.padInfo.top,
                s.padInfo.left
            ], i));
        }, "Qh"), Ea = o((e, t)=>{
            if (Bu(e.inputs, t), e.inputs[0].dims.length === 3) Nu(e, t);
            else if (e.inputs[0].dims.length === 5) Mu(e, e.inputs, t);
            else {
                let r = Or(t, e.inputs);
                Vi(e, e.inputs, r);
            }
        }, "Io");
    }), Fc, hy = q(()=>{
        ee(), st(), ie(), ae(), Fc = o((e, t, r)=>{
            let i = e.length > 2, a = t.outputShape, n = t.format === "NHWC", s = t.group, l = e[1].dims, d = l[2] / s, c = l[3], m = n ? ve(d) : 1, f = n && c === 1 && d >= 4, y = f ? Math.floor(d / 4) * 4 : Math.floor(d / m) * m, _ = d - y, w = n ? ve(c) : 1, v = n ? c === 1 ? m : w : 1, T = R.size(a) / w, x = [
                Math.ceil(T / 64),
                1,
                1
            ];
            de("verbose", ()=>`[conv2d_backprop_webgpu] dispatch = ${x}`);
            let $ = [
                "rank",
                "rank"
            ], E = [
                t.strides[0],
                t.strides[1]
            ], k = [
                t.kernelShape[n ? 1 : 2],
                t.kernelShape[n ? 2 : 3]
            ], z = [
                t.dilations[0],
                t.dilations[1]
            ], A = [
                k[0] + (t.dilations[0] <= 1 ? 0 : (t.kernelShape[n ? 1 : 2] - 1) * (t.dilations[0] - 1)),
                k[1] + (t.dilations[1] <= 1 ? 0 : (t.kernelShape[n ? 2 : 3] - 1) * (t.dilations[1] - 1))
            ], O = [
                A[0] - 1 - Math.floor((t.pads[0] + t.pads[2]) / 2),
                A[1] - 1 - Math.floor((t.pads[1] + t.pads[3]) / 2)
            ], S = [
                {
                    type: 12,
                    data: T
                },
                {
                    type: 12,
                    data: E
                },
                {
                    type: 12,
                    data: k
                },
                {
                    type: 12,
                    data: z
                },
                {
                    type: 12,
                    data: A
                },
                {
                    type: 6,
                    data: O
                },
                {
                    type: 12,
                    data: y
                },
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: c
                },
                ...Q(e[0].dims, e[1].dims)
            ];
            i && (S.push(...Q(e[2].dims)), $.push("rank")), S.push(...Q(a));
            let P = o((W)=>{
                let X = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "strides",
                        type: "u32",
                        length: E.length
                    },
                    {
                        name: "filter_dims",
                        type: "u32",
                        length: k.length
                    },
                    {
                        name: "dilations",
                        type: "u32",
                        length: k.length
                    },
                    {
                        name: "effective_filter_dims",
                        type: "u32",
                        length: A.length
                    },
                    {
                        name: "pads",
                        type: "i32",
                        length: O.length
                    },
                    {
                        name: "input_channels_per_group_int",
                        type: "u32"
                    },
                    {
                        name: "input_channels_per_group",
                        type: "u32"
                    },
                    {
                        name: "output_channels_per_group",
                        type: "u32"
                    }
                ], F = ke(e[0].dataType), Z = n ? 1 : 2, B = n ? 2 : 3, U = n ? 3 : 1, H = M("W", e[1].dataType, e[1].dims.length, v), te = M("Dy", e[0].dataType, e[0].dims.length, m), Y = [
                    te,
                    H
                ];
                i && Y.push(M("bias", e[2].dataType, [
                    a[U]
                ].length, w));
                let J = j("result", e[0].dataType, a.length, w), pe = o(()=>{
                    let re = "";
                    if (f) m === 4 ? re += `
        let xValue = ${te.getByOffset("x_offset")};
        let wValue = ${H.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;` : m === 2 ? re += `
          dotProd = dotProd + dot(vec4<${F}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}), vec4<${F}>(${H.getByOffset("w_offset")}, ${H.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;` : m === 1 && (re += `
          dotProd = dotProd + dot(vec4<${F}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}, ${te.getByOffset("x_offset + 2u")}, ${te.getByOffset("x_offset + 3u")}), vec4<${F}>(${H.getByOffset("w_offset")}, ${H.getByOffset("w_offset + 1u")}, ${H.getByOffset("w_offset + 2u")}, ${H.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);
                    else if (re += `
                  let xValue = ${n ? te.getByOffset(`${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${m}`) : te.get("batch", "inputChannel", "idyR", "idyC")};
        `, m === 1) re += `
          let w_offset = ${H.indicesToOffset(`${H.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${H.getByOffset(`w_offset / ${v}`)};
          dotProd = dotProd + xValue * wValue;`;
                    else for(let ue = 0; ue < m; ue++)re += `
            let wValue${ue} = ${H.getByOffset(`${H.indicesToOffset(`${H.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${ue}, wOutChannel)`)} / ${v}`)};
            dotProd = dotProd + xValue[${ue}] * wValue${ue};`;
                    return re;
                }, "ie"), D = o(()=>{
                    if (_ === 0) return "";
                    if (!f) throw new Error(`packInputAs4 ${f} is not true.`);
                    let re = "";
                    if (m === 1) {
                        re += "dotProd = dotProd";
                        for(let ue = 0; ue < _; ue++)re += `
            + ${te.getByOffset(`x_offset + ${ue}`)} * ${H.getByOffset(`w_offset + ${ue}`)}`;
                        re += ";";
                    } else if (m === 2) {
                        if (_ !== 2) throw new Error(`Invalid inputChannelsRemainder ${_}.`);
                        re += `
          let xValue = ${te.getByOffset("x_offset")};
          let wValue = ${H.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`;
                    }
                    return re;
                }, "we"), V = `
            let outputIndices = ${J.offsetToIndices(`global_idx * ${w}`)};
            let batch = ${J.indicesGet("outputIndices", 0)};
            let d1 = ${J.indicesGet("outputIndices", U)};
            let r = ${J.indicesGet("outputIndices", Z)};
            let c = ${J.indicesGet("outputIndices", B)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${J.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${F}(dyRCorner) + ${F}(wR)) / ${F}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${F}(uniforms.Dy_shape[${Z}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${F}(dyCCorner) + ${F}(wC)) / ${F}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${F}(uniforms.Dy_shape[${B}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f ? `
                var x_offset = ${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${m};
                var w_offset = ${H.indicesToOffset(`${H.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${v};
                  ` : ""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f ? 4 : m}) {
                  ${pe()}
                  inputChannel = inputChannel + ${f ? 4 : m};
                }
                ${D()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i ? ` + bias[d1 / ${w}]` : ""};
            ${J.setByOffset("global_idx", "value")};
          `;
                return `
    ${W.registerUniforms(X).declareVariables(...Y, J)}
      ${W.mainStart()}
      ${W.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${V}}`;
            }, "M");
            return {
                name: "ConvTranspose2D",
                shaderCache: {
                    hint: `${t.cacheKey};${m}${v}${w}${f}${_}`,
                    inputDependencies: $
                },
                getRunData: o(()=>({
                        dispatchGroup: {
                            x: x[0],
                            y: x[1],
                            z: x[2]
                        },
                        outputs: [
                            {
                                dims: r ? r(a) : a,
                                dataType: e[0].dataType
                            }
                        ],
                        programUniforms: S
                    }), "getRunData"),
                getShaderSource: P
            };
        }, "Nd");
    }), Du, Uu, Pu, Gi, jc, qu, Hi, Wu, Kc, fy = q(()=>{
        hy(), Bt(), yt(), Du = o((e, t, r, i, a, n)=>(e - 1) * t + r + (i - 1) * a + 1 - n, "Yh"), Uu = o((e, t, r, i, a)=>{
            let n = Math.floor(e / 2);
            t === "SAME_UPPER" ? (r[i] = n, r[a] = e - n) : t === "SAME_LOWER" && (r[i] = e - n, r[a] = n);
        }, "Xh"), Pu = o((e, t, r, i, a, n, s, l, d, c)=>{
            let m = e.length - 2, f = c.length === 0;
            d.length < m && d.push(...Array(m - d.length).fill(0));
            let y = e[0], _ = t[l ? 3 : 1] * a;
            for(let w = 0, v = e.length - m - (l ? 1 : 0); w < m; ++w, ++v){
                let T = e[v], x = f ? T * s[w] : c[w], $ = Du(T, s[w], n[w], t[v], r[w], x);
                Uu($, i, n, w, w + m), f && c.push(s[w] * (T - 1) + d[w] + (t[v] - 1) * r[w] + 1 - n[w] - n[w + m]);
            }
            c.splice(0, 0, y), c.splice(l ? 3 : 1, 0, _);
        }, "Jh"), Gi = o((e, t)=>{
            let r = e.kernelShape.slice();
            if (e.kernelShape.length === 0 || e.kernelShape.reduce((f, y)=>f * y, 1) === 0) {
                r.length = 0;
                for(let f = 2; f < t[1].dims.length; ++f)r.push(t[1].dims[f]);
            }
            let i = e.format === "NHWC";
            r.splice(0, 0, t[1].dims[0]), r.splice(i ? 3 : 1, 0, t[1].dims[1]);
            let a = e.pads.slice(), n = e.outputShape.slice(), s = e.outputPadding.slice(), l = t[0].dims, d = e.dilations.slice();
            if (d.reduce((f, y)=>f + y, 0) === 0) {
                let f = t[0].dims.length - 2;
                d = new Array(f).fill(1);
            }
            let c = e.strides.slice();
            if (c.reduce((f, y)=>f + y, 0) === 0) {
                let f = t[0].dims.length - 2;
                c = new Array(f).fill(1);
            }
            Pu(l, r, d, e.autoPad, e.group, a, c, i, s, n);
            let m = Object.assign({}, e);
            return Object.assign(m, {
                kernelShape: r,
                pads: a,
                outputPadding: s,
                outputShape: n,
                dilations: d,
                strides: c
            }), m;
        }, "Ld"), jc = o((e)=>{
            let t = Qa(e), r = e.format, i = [
                "NOTSET",
                "VALID",
                "SAME_UPPER",
                "SAME_LOWER"
            ][typeof e.autoPad > "u" ? 0 : e.autoPad], a = e.dilations, n = e.group ?? 1, s = e.kernelShape, l = e.pads, d = e.strides, c = e.wIsConst(), m = e.outputPadding, f = e.outputShape;
            return {
                autoPad: i,
                format: r,
                dilations: a,
                group: n,
                kernelShape: s,
                outputPadding: m,
                outputShape: f,
                pads: l,
                strides: d,
                wIsConst: c,
                ...t,
                cacheKey: `${e.format};${t.activation};`
            };
        }, "Wd"), qu = o((e, t)=>{
            if (!e || e.length !== 2 && e.length !== 3) throw new Error("Conv requires 2 or 3 inputs");
            if (e[0].dims.length !== 4 && e[0].dims.length !== 3) throw new Error("currently only support 2-dimensional conv");
            if (e[0].dims.length !== e[1].dims.length) throw new Error("filter does not have same dimension as input");
            let r = e[0].dims[t.format === "NHWC" ? e[0].dims.length - 1 : 1], i = e[1].dims[0];
            if (r !== i) throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");
            let a = e[1].dims[1] * t.group;
            if (e.length === 3 && (e[2].dims.length !== 1 || e[2].dims[0] !== a)) throw new Error("invalid bias");
            let n = e[0].dims.length - 2;
            if (t.dilations.reduce((s, l)=>s + l, 0) > 0 && t.dilations.length !== n) throw new Error(`dilations should be ${n}D`);
            if (t.strides.reduce((s, l)=>s + l, 0) > 0 && t.strides.length !== n) throw new Error(`strides should be ${n}D`);
            if (t.pads.reduce((s, l)=>s + l, 0) > 0 && t.pads.length !== n * 2) throw new Error(`pads should be ${n * 2}D`);
            if (t.outputPadding.length !== n && t.outputPadding.length !== 0) throw new Error(`output_padding should be ${n}D`);
            if (t.kernelShape.reduce((s, l)=>s + l, 0) > 0 && t.kernelShape.length !== 0 && t.kernelShape.length !== e[1].dims.length - 2) throw new Error("invalid kernel shape");
            if (t.outputShape.length !== 0 && t.outputShape.length !== e[0].dims.length - 2) throw new Error("invalid output shape");
        }, "eg"), Hi = o((e, t, r, i)=>{
            let a = e.kernelCustomData.wT ?? e.compute(Me(t[1], [
                2,
                3,
                0,
                1
            ]), {
                inputs: [
                    1
                ],
                outputs: [
                    r.wIsConst ? -2 : -1
                ]
            })[0];
            r.wIsConst && !e.kernelCustomData.wT && (e.kernelCustomData.wT = a);
            let n = [
                t[0],
                a
            ];
            t.length === 3 && n.push(t[2]), e.compute(Fc(n, r, i), {
                inputs: n
            });
        }, "Gd"), Wu = o((e, t)=>{
            let r = t.format === "NHWC", i = [
                e.inputs[0].reshape(r ? [
                    e.inputs[0].dims[0],
                    1,
                    e.inputs[0].dims[1],
                    e.inputs[0].dims[2]
                ] : [
                    e.inputs[0].dims[0],
                    e.inputs[0].dims[1],
                    1,
                    e.inputs[0].dims[2]
                ]),
                e.inputs[1].reshape([
                    e.inputs[1].dims[0],
                    e.inputs[1].dims[1],
                    1,
                    e.inputs[1].dims[2]
                ])
            ];
            e.inputs.length === 3 && i.push(e.inputs[2]);
            let a = t.kernelShape;
            (a.length === 0 || a[0] === 0) && (a = [
                e.inputs[1].dims[2]
            ]);
            let n = t.dilations;
            (n.length === 0 || n[0] === 0) && (n = [
                1
            ]);
            let s = t.strides;
            (s.length === 0 || s[0] === 0) && (s = [
                1
            ]);
            let l = t.pads;
            l.length === 0 && (l = [
                0,
                0
            ]), l = [
                0,
                l[0],
                0,
                l[1]
            ], s = [
                1
            ].concat(s), n = [
                1
            ].concat(n), a = [
                1
            ].concat(a);
            let d = t.outputPadding;
            d = [
                0
            ].concat(d);
            let c = Gi({
                ...t,
                pads: l,
                strides: s,
                dilations: n,
                kernelShape: a,
                outputPadding: d
            }, i);
            Hi(e, i, c, (m)=>r ? [
                    m[0],
                    m[2],
                    m[3]
                ] : [
                    m[0],
                    m[1],
                    m[3]
                ]);
        }, "tg"), Kc = o((e, t)=>{
            if (qu(e.inputs, t), e.inputs[0].dims.length === 3) Wu(e, t);
            else {
                let r = Gi(t, e.inputs);
                Hi(e, e.inputs, r);
            }
        }, "Hd");
    }), Lu, Qc, Zc, my = q(()=>{
        ee(), ie(), xe(), ae(), Lu = o((e, t, r, i)=>{
            let a = R.size(t), n = t.length, s = M("input", e, n), l = j("output", e, n), d = r.dataType === 6 ? r.getInt32Array()[0] : Number(r.getBigInt64Array()[0]), c = R.normalizeAxis(d, n), m = o((f)=>{
                let y = ` i32(${s.indicesGet("inputIndices", "uniforms.axis")}) `, _ = K("uniforms.input_shape", "uniforms.axis", n), w = i.reverse ? y + (i.exclusive ? " + 1" : "") : "0", v = i.reverse ? _ : y + (i.exclusive ? "" : " + 1");
                return `
                ${f.registerUniform("outputSize", "u32").registerUniform("axis", "u32").declareVariables(s, l)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${l.offsetToIndices("global_idx")};
                  var sum = ${l.type.value}(0);
                  let first : i32 = ${w};
                  let last : i32 = ${v};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices", "uniforms.axis", "u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${l.setByOffset("global_idx", "sum")};
                }`;
            }, "p");
            return {
                name: "CumSum",
                shaderCache: {
                    hint: i.cacheKey,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: t,
                                dataType: e
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(a / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: a
                            },
                            {
                                type: 12,
                                data: c
                            },
                            ...Q(t, t)
                        ]
                    }), "getRunData"),
                getShaderSource: m
            };
        }, "rg"), Qc = o((e, t)=>{
            let r = e.inputs[0].dims, i = e.inputs[0].dataType, a = e.inputs[1];
            e.compute(Lu(i, r, a, t), {
                inputs: [
                    0
                ]
            });
        }, "qd"), Zc = o((e)=>{
            let t = e.exclusive === 1, r = e.reverse === 1;
            return fe({
                exclusive: t,
                reverse: r
            });
        }, "Kd");
    }), Vu, Gu, Hu, Yc, Xc, gy = q(()=>{
        ee(), ie(), xe(), ae(), Vu = o((e)=>{
            if (!e || e.length !== 1) throw new Error("DepthToSpace requires 1 input.");
            if (e[0].dims.length !== 4) throw new Error("DepthToSpace requires 4D input.");
        }, "ng"), Gu = o((e, t, r, i)=>{
            let a = [];
            a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);
            for(let n = 0; n < t; ++n)a.push(r.indicesSet("a", e[n], `i[${n}]`));
            return a.push("return a;}"), a.join(`
`);
        }, "og"), Hu = o((e, t)=>{
            let r, i, a, n, s, l, d = t.format === "NHWC", c = t.blocksize, m = t.mode === "DCR";
            d ? ([r, i, a, n] = e.dims, s = m ? [
                r,
                i,
                a,
                c,
                c,
                n / c ** 2
            ] : [
                r,
                i,
                a,
                n / c ** 2,
                c,
                c
            ], l = m ? [
                0,
                1,
                3,
                2,
                4,
                5
            ] : [
                0,
                1,
                4,
                2,
                5,
                3
            ]) : ([r, i, a, n] = [
                e.dims[0],
                e.dims[2],
                e.dims[3],
                e.dims[1]
            ], s = m ? [
                r,
                c,
                c,
                n / c ** 2,
                i,
                a
            ] : [
                r,
                n / c ** 2,
                c,
                c,
                i,
                a
            ], l = m ? [
                0,
                3,
                4,
                1,
                5,
                2
            ] : [
                0,
                1,
                4,
                2,
                5,
                3
            ]);
            let f = e.reshape(s), y = f.dims.length, _ = e.dataType, w = M("a", _, y), v = j("output", _, y), T = o((x)=>`
  ${x.registerUniform("output_size", "u32").declareVariables(w, v)}

  ${Gu(l, y, w, v)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${v.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${v.setByOffset("global_idx", w.getByIndices("aIndices"))}
  }`, "S");
            return {
                name: "DepthToSpace",
                shaderCache: {
                    hint: `${e.dims};${t.blocksize};${t.mode}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getRunData: o((x)=>{
                    let $ = d ? [
                        r,
                        i * c,
                        a * c,
                        n / c ** 2
                    ] : [
                        r,
                        n / c ** 2,
                        i * c,
                        a * c
                    ], E = R.size($), k = f.dims, z = R.sortBasedOnPerm(k, l);
                    return {
                        outputs: [
                            {
                                dims: $,
                                dataType: x[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(E / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: E
                            },
                            ...Q(k, z)
                        ]
                    };
                }, "getRunData"),
                getShaderSource: T
            };
        }, "ig"), Yc = o((e, t)=>{
            Vu(e.inputs), e.compute(Hu(e.inputs[0], t));
        }, "Zd"), Xc = o((e)=>fe({
                blocksize: e.blocksize,
                mode: e.mode,
                format: e.format
            }), "Qd");
    }), Rr, Jt, Fi, Fu, ju, Ku, Qu, ji, Zu, Jc, eh, yy = q(()=>{
        ee(), ie(), xe(), ae(), Rr = "[a-zA-Z]|\\.\\.\\.", Jt = "(" + Rr + ")+", Fi = "^" + Jt + "$", Fu = "(" + Jt + ",)*" + Jt, ju = "^" + Fu + "$", Ku = class {
            static{
                o(this, "Ao");
            }
            constructor(e = -1){
                this.symbolToIndices = new Map, this.inputIndex = e;
            }
            addSymbol(e, t) {
                let r = this.symbolToIndices.get(e);
                r === void 0 ? r = [
                    t
                ] : r.push(t), this.symbolToIndices.set(e, r);
            }
        }, Qu = class {
            static{
                o(this, "Eo");
            }
            constructor(e, t){
                this.equation = t, this.hasEllipsis = !1, this.symbolToInfo = new Map, this.lhs = new Array, this.outputDims = [];
                let [r, i] = t.includes("->") ? t.split("->", 2) : [
                    t,
                    ""
                ];
                if (!r.match(RegExp(ju))) throw new Error("Invalid LHS term");
                if (r.split(",").forEach((a, n)=>{
                    let s = e[n].dims.slice();
                    if (!a.match(RegExp(Fi))) throw new Error("Invalid LHS term");
                    let l = this.processTerm(a, !0, s, n);
                    this.lhs.push(l);
                }), i === "") i += [
                    ...this.symbolToInfo.entries()
                ].filter(([a, n])=>n.count === 1 || a === "...").map(([a])=>a).join("");
                else if (!i.match(RegExp(Jt))) throw new Error("Invalid RHS");
                i.match(RegExp(Rr, "g"))?.forEach((a)=>{
                    if (a === "...") this.outputDims = this.outputDims.concat(this.ellipsisDims);
                    else {
                        let n = this.symbolToInfo.get(a);
                        if (n === void 0) throw new Error("Invalid RHS symbol");
                        this.outputDims.push(n.dimValue);
                    }
                }), this.rhs = this.processTerm(i, !1, this.outputDims);
            }
            addSymbol(e, t, r) {
                let i = this.symbolToInfo.get(e);
                if (i !== void 0) {
                    if (i.dimValue !== t && i.count !== 1) throw new Error("Dimension mismatch");
                    i.count++, i.inputIndices.push(r);
                } else i = {
                    count: 1,
                    dimValue: t,
                    inputIndices: [
                        r
                    ]
                };
                this.symbolToInfo.set(e, i);
            }
            processTerm(e, t, r, i = -1) {
                let a = r.length, n = !1, s = [], l = 0;
                if (!e.match(RegExp(Fi)) && !t && e !== "") throw new Error("Invalid LHS term");
                let d = e.match(RegExp(Rr, "g")), c = new Ku(i);
                return d?.forEach((m, f)=>{
                    if (m === "...") {
                        if (n) throw new Error("Only one ellipsis is allowed per input term");
                        n = !0;
                        let y = a - d.length + 1;
                        if (y < 0) throw new Error("Ellipsis out of bounds");
                        if (s = r.slice(l, l + y), this.hasEllipsis) {
                            if (this.ellipsisDims.length !== s.length || this.ellipsisDims.toString() !== s.toString()) throw new Error("Ellipsis dimensions mismatch");
                        } else if (t) this.hasEllipsis = !0, this.ellipsisDims = s;
                        else throw new Error("Ellipsis must be specified in the LHS");
                        for(let _ = 0; _ < s.length; _++){
                            let w = String.fromCharCode(48 + _);
                            c.addSymbol(w, f + _), this.addSymbol(w, r[l++], i);
                        }
                    } else c.addSymbol(m, f + (this.hasEllipsis ? this.ellipsisDims.length - 1 : 0)), this.addSymbol(m, r[l++], i);
                }), c;
            }
        }, ji = o((e)=>e + "_max", "Jd"), Zu = o((e, t, r, i)=>{
            let a = e.map((c)=>c.length).map((c, m)=>M(`input${m}`, t, c)), n = R.size(i), s = j("output", t, i.length), l = [
                ...r.symbolToInfo.keys()
            ].filter((c)=>!r.rhs.symbolToIndices.has(c)), d = o((c)=>{
                let m = [], f = "var prod = 1.0;", y = "var sum = 0.0;", _ = "sum += prod;", w = [], v = [], T = [], x = [], $ = r.symbolToInfo.size === r.rhs.symbolToIndices.size;
                r.symbolToInfo.forEach((k, z)=>{
                    if (r.rhs.symbolToIndices.has(z)) {
                        let A = r.rhs.symbolToIndices.get(z)?.[0];
                        A !== void 0 && r.lhs.forEach((O, S)=>{
                            if (k.inputIndices.includes(S)) {
                                let P = O.symbolToIndices.get(z);
                                if (P === void 0) throw new Error("Invalid symbol error");
                                P.forEach((W)=>{
                                    m.push(`${a[S].indicesSet(`input${S}Indices`, W, s.indicesGet("outputIndices", A))}`);
                                });
                            }
                        });
                    } else r.lhs.forEach((A, O)=>{
                        if (k.inputIndices.includes(O)) {
                            let S = A.symbolToIndices.get(z);
                            if (S === void 0) throw new Error("Invalid symbol error");
                            S.forEach((P)=>{
                                w.push(`${a[O].indicesSet(`input${O}Indices`, P, `${z}`)}`);
                            }), x.push(`prod *= ${a[O].getByIndices(`input${O}Indices`)};`);
                        }
                    }), v.push(`for(var ${z}: u32 = 0; ${z} < uniforms.${ji(z)}; ${z}++) {`), T.push("}");
                });
                let E = $ ? [
                    ...m,
                    `let sum = ${a.map((k, z)=>k.getByIndices(`input${z}Indices`)).join(" * ")};`
                ] : [
                    ...m,
                    y,
                    ...v,
                    ...w,
                    f,
                    ...x,
                    _,
                    ...T
                ];
                return `
            ${c.registerUniforms(l.map((k)=>({
                        name: `${ji(k)}`,
                        type: "u32"
                    }))).registerUniform("outputSize", "u32").declareVariables(...a, s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${a.map((k, z)=>`var input${z}Indices: ${a[z].type.indices};`).join(`
`)}
            ${E.join(`
`)};
            ${s.setByOffset("global_idx", "sum")};
          }`;
            }, "c");
            return {
                name: "Einsum",
                shaderCache: {
                    hint: r.equation,
                    inputDependencies: e.map(()=>"rank")
                },
                getRunData: o(()=>{
                    let c = l.filter((f)=>r.symbolToInfo.has(f)).map((f)=>({
                            type: 12,
                            data: r.symbolToInfo.get(f)?.dimValue || 0
                        }));
                    c.push({
                        type: 12,
                        data: n
                    });
                    let m = e.map((f, y)=>[
                            ...Q(f)
                        ]).reduce((f, y)=>f.concat(y), c);
                    return m.push(...Q(i)), {
                        outputs: [
                            {
                                dims: i,
                                dataType: t
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(n / 64)
                        },
                        programUniforms: m
                    };
                }, "getRunData"),
                getShaderSource: d
            };
        }, "ug"), Jc = o((e, t)=>{
            let r = new Qu(e.inputs, t.equation), i = r.outputDims, a = e.inputs.map((n, s)=>n.dims);
            e.compute(Zu(a, e.inputs[0].dataType, r, i));
        }, "el"), eh = o((e)=>{
            let t = e.equation.replace(/\s+/g, "");
            return fe({
                equation: t
            });
        }, "tl");
    }), Yu, Ki, Xu, Ju, th, _y = q(()=>{
        ee(), ie(), ae(), Yu = o((e)=>{
            if (!e || e.length !== 2) throw new Error("Expand requires 2 input.");
            let t = e[0].dims, r = Array.from(e[1].getBigInt64Array(), Number), i = r.length < t.length ? 0 : r.length - t.length, a = t.length < r.length ? 0 : t.length - r.length;
            for(; i < r.length && a < t.length; ++i, ++a)if (r[i] !== t[a] && r[i] !== 1 && t[a] !== 1) throw new Error("Expand requires shape to be broadcastable to input");
        }, "dg"), Ki = o((e, t)=>{
            let r = e.length - t.length, i = [];
            for(let a = 0; a < r; ++a)i.push(e[a]);
            for(let a = 0; a < t.length; ++a)i.push(t[a] === 1 ? e[a + r] : t[a]);
            return i;
        }, "nl"), Xu = o((e, t)=>e.length > t.length ? Ki(e, t) : Ki(t, e), "lg"), Ju = o((e)=>{
            let t = e[0].dims, r = Array.from(e[1].getBigInt64Array(), Number), i = Xu(t, r), a = e[0].dataType, n = a === 9 || R.size(t) === 1, s = a === 9 || t.length > 0 && t[t.length - 1] % 4 === 0 ? 4 : 1, l = n || i.length > 0 && i[i.length - 1] % 4 === 0 ? 4 : 1, d = Math.ceil(R.size(i) / l), c = o((f)=>{
                let y = M("input", a, t.length, s), _ = j("output", a, i.length, l), w;
                if (a === 9) {
                    let v = o((T, x, $ = "")=>`
          let outputIndices${x} = ${_.offsetToIndices(`outputOffset + ${x}u`)};
          let offset${x} = ${y.broadcastedIndicesToOffset(`outputIndices${x}`, _)};
          let index${x} = offset${x} / 4u;
          let component${x} = offset${x} % 4u;
          ${T}[${x}] = ${$}(${y.getByOffset(`index${x}`)}[component${x}]);
        `, "w");
                    w = `
        let outputOffset = global_idx * ${l};
        var data = vec4<u32>(0);
        ${v("data", 0, "u32")}
        ${v("data", 1, "u32")}
        ${v("data", 2, "u32")}
        ${v("data", 3, "u32")}
        ${_.setByOffset("global_idx", "data")}
      }`;
                } else w = `
        let outputIndices = ${_.offsetToIndices(`global_idx * ${l}`)};
        let inputOffset = ${y.broadcastedIndicesToOffset("outputIndices", _)};
        let data = ${_.type.value}(${y.getByOffset(`inputOffset / ${s}`)});
        ${_.setByOffset("global_idx", "data")}
      }`;
                return `
    ${f.registerUniform("vec_size", "u32").declareVariables(y, _)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${w}`;
            }, "c"), m = [
                {
                    type: 12,
                    data: d
                },
                ...Q(t, i)
            ];
            return {
                name: "Expand",
                shaderCache: {
                    hint: `${i.length};${s}${l}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getShaderSource: c,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: i,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(d / 64)
                        },
                        programUniforms: m
                    }), "getRunData")
            };
        }, "cg"), th = o((e)=>{
            Yu(e.inputs), e.compute(Ju(e.inputs), {
                inputs: [
                    0
                ]
            });
        }, "ol");
    }), el, rh, wy = q(()=>{
        ee(), ie(), ae(), Ka(), el = o((e)=>{
            let t = e[0].dataType, r = R.size(e[0].dims), i = R.size(e[1].dims), a = i % 4 === 0, n = o((s)=>{
                let l = M("x", t, [
                    1
                ], 4), d = M("bias", t, [
                    1
                ], 4), c = j("y", t, [
                    1
                ], 4), m = [
                    {
                        name: "output_vec_size",
                        type: "u32"
                    },
                    {
                        name: "bias_size",
                        type: "u32"
                    }
                ], f = o((_)=>`
      let bias${_}_offset: u32 = (global_idx * 4 + ${_}) % uniforms.bias_size;
      let bias${_} = ${d.getByOffset(`bias${_}_offset / 4`)}[bias${_}_offset % 4];`, "m"), y = a ? `
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};` : `${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${l.type.value}(bias0, bias1, bias2, bias3);`;
                return `${s.registerUniforms(m).declareVariables(l, d, c)}

    ${xa(ze(t))}

    ${s.mainStart(Wt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${l.getByOffset("global_idx")};
      ${y}
      let x_in = x + bias;
      ${c.setByOffset("global_idx", Sa("x_in"))}
    }`;
            }, "i");
            return {
                name: "FastGeluWithBias",
                shaderCache: {
                    hint: `${a}`,
                    inputDependencies: [
                        "type",
                        "type"
                    ]
                },
                getShaderSource: n,
                getRunData: o((s)=>({
                        outputs: [
                            {
                                dims: s[0].dims,
                                dataType: s[0].dataType
                            }
                        ],
                        programUniforms: [
                            {
                                type: 12,
                                data: Math.ceil(r / 4)
                            },
                            {
                                type: 12,
                                data: i
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(r / Wt / 4)
                        }
                    }), "getRunData")
            };
        }, "pg"), rh = o((e)=>{
            e.inputs.length < 2 || R.size(e.inputs[1].dims) === 0 ? vc(e) : e.compute(el(e.inputs));
        }, "al");
    }), tl, rl, ih, ah, $y = q(()=>{
        ee(), ie(), xe(), ae(), tl = o((e)=>{
            if (!e || e.length !== 2) throw new Error("Gather requires 2 inputs.");
        }, "mg"), rl = o((e, t)=>{
            let r = e[0].dims, i = e[1].dims, a = r.length, n = R.normalizeAxis(t.axis, a), s = r.slice(0);
            s.splice(n, 1, ...i);
            let l = r[n], d = e[0].dataType === 9 ? 4 : 1, c = Math.ceil(R.size(s) / d), m = [
                {
                    type: 12,
                    data: c
                },
                {
                    type: 6,
                    data: l
                },
                {
                    type: 12,
                    data: n
                },
                ...Q(e[0].dims, e[1].dims, s)
            ], f = o((y)=>{
                let _ = M("data", e[0].dataType, e[0].dims.length, d), w = M("inputIndices", e[1].dataType, e[1].dims.length), v = j("output", e[0].dataType, s.length, d), T = o(($)=>{
                    let E = i.length, k = `var indicesIndices${$}  = ${w.type.indices}(0);`;
                    for(let z = 0; z < E; z++)k += `${E > 1 ? `indicesIndices${$}[${z}]` : `indicesIndices${$}`} = ${s.length > 1 ? `outputIndices${$}[uniforms.axis + ${z}]` : `outputIndices${$}`};`;
                    k += `
          var idx${$} = ${w.getByIndices(`indicesIndices${$}`)};
          if (idx${$} < 0) {
            idx${$} = idx${$} + uniforms.axisDimLimit;
          }
          var dataIndices${$} : ${_.type.indices};
        `;
                    for(let z = 0, A = 0; z < a; z++)z === n ? (k += `${a > 1 ? `dataIndices${$}[${z}]` : `dataIndices${$}`} = u32(idx${$});`, A += E) : (k += `${a > 1 ? `dataIndices${$}[${z}]` : `dataIndices${$}`} = ${s.length > 1 ? `outputIndices${$}[${A}]` : `outputIndices${$}`};`, A++);
                    return k;
                }, "S"), x;
                if (e[0].dataType === 9) {
                    let $ = o((E, k, z = "")=>`
          let outputIndices${k} = ${v.offsetToIndices(`outputOffset + ${k}u`)};
          ${T(k)};
          let offset${k} = ${_.indicesToOffset(`dataIndices${k}`)};
          let index${k} = offset${k} / 4u;
          let component${k} = offset${k} % 4u;
          ${E}[${k}] = ${z}(${_.getByOffset(`index${k}`)}[component${k}]);
        `, "$");
                    x = `
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${$("value", 0, "u32")}
        ${$("value", 1, "u32")}
        ${$("value", 2, "u32")}
        ${$("value", 3, "u32")}
        ${v.setByOffset("global_idx", "value")}
      `;
                } else x = `
      let outputIndices = ${v.offsetToIndices("global_idx")};
      ${T("")};
      let value = ${_.getByIndices("dataIndices")};
      ${v.setByOffset("global_idx", "value")};
      `;
                return `
      ${y.registerUniform("outputSize", "u32").registerUniform("axisDimLimit", "i32").registerUniform("axis", "u32").declareVariables(_, w, v)}
      ${y.mainStart()}
        ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${x}
      }`;
            }, "m");
            return {
                name: "Gather",
                shaderCache: {
                    hint: t.cacheKey,
                    inputDependencies: [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: s,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(c / 64)
                        },
                        programUniforms: m
                    }), "getRunData"),
                getShaderSource: f
            };
        }, "fg"), ih = o((e)=>fe({
                axis: e.axis
            }), "ul"), ah = o((e, t)=>{
            let r = e.inputs;
            tl(r), e.compute(rl(e.inputs, t));
        }, "dl");
    }), il, nh, sh, by = q(()=>{
        ee(), ie(), ae(), il = o((e, t, r, i, a, n, s, l, d)=>{
            let c = [
                {
                    type: 12,
                    data: n
                },
                {
                    type: 12,
                    data: i
                },
                {
                    type: 12,
                    data: a
                },
                {
                    type: 12,
                    data: r
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 12,
                    data: l
                },
                {
                    type: 12,
                    data: d
                }
            ], m = [
                n
            ];
            c.push(...Q(t.dims, m));
            let f = o((y)=>{
                let _ = M("indices_data", t.dataType, t.dims.length), w = j("input_slice_offsets_data", 12, 1, 1), v = [
                    _,
                    w
                ], T = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "batch_dims",
                        type: "u32"
                    },
                    {
                        name: "input_dims",
                        type: "u32",
                        length: a.length
                    },
                    {
                        name: "sizes_from_slice_dims_data",
                        type: "u32",
                        length: r.length
                    },
                    {
                        name: "num_slices_per_batch",
                        type: "u32"
                    },
                    {
                        name: "input_batch_stride",
                        type: "u32"
                    },
                    {
                        name: "num_slice_dims",
                        type: "u32"
                    }
                ];
                return `
  ${y.registerUniforms(T).declareVariables(...v)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${a.length === 1 ? "index += i32(uniforms.input_dims);" : "index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length === 1 ? "relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);" : "relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`;
            }, "m");
            return e.compute({
                name: "computeSliceOffsets",
                shaderCache: {
                    hint: `${a.length}_${r.length}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: m,
                                dataType: e.inputs[1].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(n / 64)
                        },
                        programUniforms: c
                    }), "getRunData"),
                getShaderSource: f
            }, {
                inputs: [
                    t
                ],
                outputs: [
                    -1
                ]
            })[0];
        }, "hg"), nh = o((e, t)=>{
            let r = e.inputs, i = r[0].dims, a = r[0].dataType, n = r[1].dims, s = n[n.length - 1], l = R.sizeToDimension(n, n.length - 1), d = R.sizeFromDimension(i, t.batchDims + s), c = R.sizeToDimension(i, t.batchDims), m = R.sizeFromDimension(i, t.batchDims), f = l / c, y = new Array(s), _ = d;
            for(let k = 0; k < s; ++k)y[s - 1 - k] = _, _ *= i[t.batchDims + s - 1 - k];
            let w = il(e, r[1], y, t.batchDims, i, l, f, m, s), v = t.batchDims + s;
            if (v > i.length) throw new Error("last dimension of indices must not be larger than rank of input tensor");
            let T = n.slice(0, -1).concat(i.slice(v)), x = R.size(T), $ = [
                {
                    type: 12,
                    data: x
                },
                {
                    type: 12,
                    data: d
                },
                ...Q(r[0].dims, w.dims, T)
            ], E = o((k)=>{
                let z = M("data", r[0].dataType, r[0].dims.length), A = M("slice_offsets", 12, w.dims.length), O = j("output", r[0].dataType, T.length);
                return `
          ${k.registerUniform("output_size", "u32").registerUniform("slice_size", "u32").declareVariables(z, A, O)}
            ${k.mainStart()}
            ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`;
            }, "T");
            e.compute({
                name: "GatherND",
                shaderCache: {
                    hint: t.cacheKey,
                    inputDependencies: [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: T,
                                dataType: a
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(x / 64)
                        },
                        programUniforms: $
                    }), "getRunData"),
                getShaderSource: E
            }, {
                inputs: [
                    r[0],
                    w
                ]
            });
        }, "cl"), sh = o((e)=>({
                batchDims: e.batch_dims,
                cacheKey: ""
            }), "pl");
    }), al, nl, oh, uh, vy = q(()=>{
        ee(), ie(), xe(), ae(), al = o((e, t)=>{
            if (e.length < 3 || e.length > 4) throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");
            let r = R.normalizeAxis(t.quantizeAxis, e[0].dims.length), i = t.blockSize, a = e[0], n = e[2], s = e.length === 4 ? e[3] : void 0;
            if (n.dims.length !== a.dims.length || !a.dims.map((l, d)=>d === r ? Math.ceil(l / i) === n.dims[d] : l === n.dims[d]).reduce((l, d)=>l && d, !0)) throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");
            if (s) {
                if (s.dataType !== a.dataType) throw new Error("Zero point must have the same data type as the input tensor.");
                if (s.dims.length !== n.dims.length || !s.dims.map((l, d)=>l === n.dims[d]).reduce((l, d)=>l && d, !0)) throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.");
            }
        }, "gg"), nl = o((e, t)=>{
            let r = e[0].dims, i = e[1].dims, a = r.length, n = R.normalizeAxis(t.gatherAxis, a), s = R.normalizeAxis(t.quantizeAxis, a), l = r.slice(0);
            l.splice(n, 1, ...i);
            let d = R.size(l), c = e[2].dataType, m = e[0].dataType === 22, f = [
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 12,
                    data: n
                },
                {
                    type: 12,
                    data: t.blockSize
                },
                ...Q(...e.map((_, w)=>_.dims), l)
            ], y = o((_)=>{
                let w = M("data", e[0].dataType, e[0].dims.length), v = M("inputIndices", e[1].dataType, e[1].dims.length), T = M("scales", e[2].dataType, e[2].dims.length), x = e.length > 3 ? M("zeroPoint", e[3].dataType, e[3].dims.length) : void 0, $ = j("output", c, l.length), E = [
                    w,
                    v,
                    T
                ];
                x && E.push(x);
                let k = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "quantize_axis",
                        type: "u32"
                    },
                    {
                        name: "gather_axis",
                        type: "u32"
                    },
                    {
                        name: "block_size",
                        type: "u32"
                    }
                ];
                return `
        ${_.registerUniforms(k).declareVariables(...E, $)}
        ${_.mainStart()}
        let output_indices = ${$.offsetToIndices("global_idx")};
        var indices_indices = ${v.type.indices}(0);
        ${i.length > 1 ? `
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${$.indicesGet("output_indices", "uniforms.gather_axis + i")};
            ${v.indicesSet("indices_indices", "i", "index")};
          }` : `indices_indices = ${$.indicesGet("output_indices", "uniforms.gather_axis")};`};
        var data_indices = ${w.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${$.indicesGet("output_indices", "i")};
          ${w.indicesSet("data_indices", "i", "index")};
        }
        var index_from_indices = ${v.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
        }
        ${w.indicesSet("data_indices", "uniforms.gather_axis", "u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${l.length}; i++) {
          let index = ${$.indicesGet("output_indices", `i + ${i.length} - 1`)};
          ${w.indicesSet("data_indices", "i", "index")};
        }
        let data_offset = ${w.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${w.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${m ? "unpack4xI8" : "unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${T.indicesGet("data_indices", "uniforms.quantize_axis")} / uniforms.block_size;
        ${T.indicesSet("scale_indices", "uniforms.quantize_axis", "quantize_axis_index")};
        var scale = ${T.getByIndices("scale_indices")};
        ${x ? `
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${x.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${x.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${m ? "unpack4xI8" : "unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];` : "var zero_point = 0"};
        let dequantized_data = ${ze(c)}(quantized_data - zero_point) * scale;
        ${$.setByOffset("global_idx", "dequantized_data")};
    }`;
            }, "b");
            return {
                name: "GatherBlockQuantized",
                shaderCache: {
                    hint: `${t.cacheKey};${e.filter((_, w)=>w !== 1).map((_)=>_.dims.join("_")).join(";")}`,
                    inputDependencies: Array.from({
                        length: e.length
                    }, (_, w)=>"rank")
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: l,
                                dataType: c
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(d / 64)
                        },
                        programUniforms: f
                    }), "getRunData"),
                getShaderSource: y
            };
        }, "yg"), oh = o((e, t)=>{
            let r = e.inputs;
            al(r, t), e.compute(nl(e.inputs, t));
        }, "fl"), uh = o((e)=>fe({
                blockSize: e.blockSize,
                gatherAxis: e.gatherAxis,
                quantizeAxis: e.quantizeAxis
            }), "hl");
    }), sl, ol, lh, dh, xy = q(()=>{
        ee(), ie(), xe(), ae(), sl = o((e)=>{
            if (!e || e.length !== 2) throw new Error("GatherElements requires 2 inputs.");
            if (e[0].dims.length < 1) throw new Error("GatherElements requires that the data input be rank >= 1.");
            if (e[0].dims.length !== e[1].dims.length) throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`);
        }, "bg"), ol = o((e, t)=>{
            let r = e[0].dims, i = e[0].dataType, a = r.length, n = e[1].dims, s = e[1].dataType, l = R.normalizeAxis(t.axis, a), d = r[l], c = n.slice(0), m = R.size(c), f = M("input", i, a), y = M("indicesInput", s, n.length), _ = j("output", i, c.length), w = [
                {
                    type: 12,
                    data: m
                },
                {
                    type: 6,
                    data: d
                },
                {
                    type: 12,
                    data: l
                }
            ];
            return w.push(...Q(r, n, c)), {
                name: "GatherElements",
                shaderCache: {
                    inputDependencies: [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: c,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(m / 64)
                        },
                        programUniforms: w
                    }), "getRunData"),
                getShaderSource: o((v)=>`
      ${v.registerUniform("outputSize", "u32").registerUniform("axisDimLimit", "i32").registerUniform("axis", "u32").declareVariables(f, y, _)}
      ${v.mainStart()}
      ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${_.offsetToIndices("global_idx")};

      var idx = ${y.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices", "uniforms.axis", "u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${_.setByOffset("global_idx", "value")};
  }`, "getShaderSource")
            };
        }, "wg"), lh = o((e)=>fe({
                axis: e.axis
            }), "yl"), dh = o((e, t)=>{
            let r = e.inputs;
            sl(r), e.compute(ol(e.inputs, t));
        }, "bl");
    }), ul, ll, ph, ch, Sy = q(()=>{
        ee(), ie(), ae(), ul = o((e)=>{
            if (!e) throw new Error("Input is missing");
            if (e.length < 2 || e.length > 3) throw new Error("Invaid input number.");
            if (e.length === 3 && e[2].dims.length > 2) throw new Error("Invalid input shape of C");
            if (e[0].dataType !== e[1].dataType || e.length === 3 && e[0].dataType !== e[2].dataType) throw new Error("Input types are mismatched");
        }, "_g"), ll = o((e, t)=>{
            let r = e[0].dims.slice(), i = e[1].dims.slice(), [a, n, s] = lp.getShapeOfGemmResult(r, t.transA, i, t.transB, e.length === 3 ? e[2].dims : void 0), l = [
                a,
                n
            ];
            if (!l) throw new Error("Can't use gemm on the given tensors");
            let d = 16, c = Math.ceil(n / d), m = Math.ceil(a / d), f = !0, y = R.size(l), _ = [
                {
                    type: 12,
                    data: f ? c : y
                },
                {
                    type: 12,
                    data: a
                },
                {
                    type: 12,
                    data: n
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 1,
                    data: t.alpha
                },
                {
                    type: 1,
                    data: t.beta
                }
            ], w = [
                "type",
                "type"
            ];
            e.length === 3 && (_.push(...Q(e[2].dims)), w.push("rank")), _.push(...Q(l));
            let v = o((x)=>{
                let $ = "";
                t.transA && t.transB ? $ = "value += a[k * uniforms.M + m] * b[n * uniforms.K + k];" : t.transA && !t.transB ? $ = "value += a[k * uniforms.M + m] * b[k * uniforms.N + n];" : !t.transA && t.transB ? $ = "value += a[m * uniforms.K + k] * b[n * uniforms.K + k];" : !t.transA && !t.transB && ($ = "value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");
                let E = t.alpha === 1 ? "" : "value *= uniforms.alpha;", k = M("a", e[0].dataType, e[0].dims), z = M("b", e[1].dataType, e[1].dims), A = k.type.value, O = null, S = [
                    k,
                    z
                ];
                e.length === 3 && (O = M("c", e[2].dataType, e[2].dims.length), S.push(O));
                let P = j("output", e[0].dataType, l.length);
                S.push(P);
                let W = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    },
                    {
                        name: "alpha",
                        type: "f32"
                    },
                    {
                        name: "beta",
                        type: "f32"
                    }
                ];
                return `
  ${x.registerUniforms(W).declareVariables(...S)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${A}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${E}
    ${O != null ? `let cOffset = ${O.broadcastedIndicesToOffset("vec2(m, n)", P)}; value += ${A}(uniforms.beta) * ${O.getByOffset("cOffset")};` : ""}
    output[global_idx] = value;
  }`;
            }, "w"), T = o((x)=>{
                let $ = M("a", e[0].dataType, e[0].dims), E = M("b", e[1].dataType, e[1].dims), k = null, z = [
                    $,
                    E
                ];
                e.length === 3 && (k = M("c", e[2].dataType, e[2].dims.length), z.push(k));
                let A = j("output", e[0].dataType, l.length);
                z.push(A);
                let O = [
                    {
                        name: "num_tile_n",
                        type: "u32"
                    },
                    {
                        name: "M",
                        type: "u32"
                    },
                    {
                        name: "N",
                        type: "u32"
                    },
                    {
                        name: "K",
                        type: "u32"
                    },
                    {
                        name: "alpha",
                        type: "f32"
                    },
                    {
                        name: "beta",
                        type: "f32"
                    }
                ], S = "", P = "";
                t.transA && t.transB ? (P = `
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${E.type.value}(0);
      }
      `, S = "value += tile_a[k][local_id.y] * tile_b[local_id.x][k];") : t.transA && !t.transB ? (P = `
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${E.type.value}(0);
      }
      `, S = "value += tile_a[k][local_id.y] * tile_b[k][local_id.x];") : !t.transA && t.transB ? (P = `
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${E.type.value}(0);
      }
      `, S = "value += tile_a[local_id.y][k] * tile_b[local_id.x][k];") : !t.transA && !t.transB && (P = `
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${$.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${E.type.value}(0);
      }
      `, S = "value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");
                let W = t.alpha === 1 ? "" : "value *= uniforms.alpha;";
                return `
  ${x.registerUniforms(O).declareVariables(...z)}
  var<workgroup> tile_a: array<array<${$.type.storage}, ${d}>, ${d}>;
  var<workgroup> tile_b: array<array<${E.type.storage}, ${d}>, ${d}>;
  ${x.mainStart([
                    d,
                    d,
                    1
                ])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${d};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${d};
    let num_tiles = (uniforms.K - 1) / ${d} + 1;
    var k_start = 0u;
    var value = ${A.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${P}
      k_start = k_start + ${d};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${d}; k++) {
        ${S}
      }
      workgroupBarrier();
    }

    ${W}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${k != null ? `let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)", A)}; value += ${A.type.value}(uniforms.beta) * ${k.getByOffset("cOffset")};` : ""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`;
            }, "S");
            return f ? {
                name: "GemmShared",
                shaderCache: {
                    hint: `${t.cacheKey}`,
                    inputDependencies: w
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: l,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: c * m
                        },
                        programUniforms: _
                    }), "getRunData"),
                getShaderSource: T
            } : {
                name: "Gemm",
                shaderCache: {
                    hint: `${t.cacheKey}`,
                    inputDependencies: w
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: l,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(y / 64)
                        },
                        programUniforms: _
                    }), "getRunData"),
                getShaderSource: v
            };
        }, "vg"), ph = o((e)=>{
            let t = e.transA, r = e.transB, i = e.alpha, a = e.beta;
            return {
                transA: t,
                transB: r,
                alpha: i,
                beta: a,
                cacheKey: `${e.transA};${e.transB};${e.alpha === 1}`
            };
        }, "_l"), ch = o((e, t)=>{
            ul(e.inputs), e.compute(ll(e.inputs, t));
        }, "vl");
    }), et, at, bt, vt, dl, pl, cl, hl, fl, ml, gl, yl, hh, fh, Ty = q(()=>{
        ee(), ie(), xe(), ae(), [et, at, bt, vt] = [
            0,
            1,
            2,
            3
        ], dl = o((e)=>{
            if (e[0].dims.length !== 4) throw new Error("only 4-D tensor is supported.");
            if (e[0].dims.length !== e[1].dims.length) throw new Error("input dimensions must be equal to grid dimensions");
            if (e[0].dims.length - 2 !== e[1].dims[e[1].dims.length - 1]) throw new Error(`last dimension of grid must be equal to ${e[0].dims.length - 2}`);
            if (e[0].dims[0] !== e[1].dims[0]) throw new Error("grid batch size must match input batch size");
        }, "$g"), pl = `
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`, cl = o((e)=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`, "Sg"), hl = o((e)=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners === 0 ? `
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    ` : `
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`, "Tg"), fl = o((e)=>`
  ${e.paddingMode === "reflection" ? `
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }` : ""}
`, "Ig"), ml = o((e, t, r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${et}] = batch;
     indices[${at}] = channel;` + (()=>{
                switch(r.paddingMode){
                    case "zeros":
                        return `
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${bt}] = u32(r);
            indices[${vt}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;
                    case "border":
                        return `
          indices[${bt}] = u32(clamp(r, 0, H - 1));
          indices[${vt}] = u32(clamp(c, 0, W - 1));
        `;
                    case "reflection":
                        return `
          indices[${bt}] = gs_reflect(r, border[1], border[3]);
          indices[${vt}] = gs_reflect(c, border[0], border[2]);
        `;
                    default:
                        throw new Error(`padding mode ${r.paddingMode} is not supported`);
                }
            })() + `
    return ${e.getByIndices("indices")};
  }
`, "Cg"), gl = o((e, t, r)=>(()=>{
                switch(r.mode){
                    case "nearest":
                        return `
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${et}], indices[${at}], border);
        `;
                    case "bilinear":
                        return `
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${et}], indices[${at}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${et}], indices[${at}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${et}], indices[${at}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${et}], indices[${at}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;
                    case "bicubic":
                        return `
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${et}], indices[${at}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;
                    default:
                        throw new Error(`mode ${r.mode} is not supported`);
                }
            })() + `${e.setByOffset("global_idx", "result")}`, "Ag"), yl = o((e, t)=>{
            let r = M("x", e[0].dataType, e[0].dims.length), i = [
                e[1].dims[0],
                e[1].dims[1],
                e[1].dims[2]
            ], a = M("grid", e[1].dataType, i.length, 2), n = [
                e[0].dims[0],
                e[0].dims[1],
                e[1].dims[1],
                e[1].dims[2]
            ];
            t.format === "NHWC" && (n = [
                e[0].dims[0],
                e[1].dims[1],
                e[1].dims[2],
                e[0].dims[3]
            ], [et, at, bt, vt] = [
                0,
                3,
                1,
                2
            ]);
            let s = j("output", e[0].dataType, n.length), l = r.type.value, d = R.size(n), c = [
                {
                    type: 12,
                    data: d
                },
                ...Q(e[0].dims, i, n)
            ], m = o((f)=>`
  ${f.registerUniform("output_size", "u32").declareVariables(r, a, s)}
  ${pl}
  ${cl(l)}
  ${hl(t)}
  ${fl(t)}
  ${ml(r, l, t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${bt}]);
      let W_in = i32(uniforms.x_shape[${vt}]);

      ${t.alignCorners === 0 ? `
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      ` : `
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${et}], indices[${bt}], indices[${vt}]);
      let nxy = ${a.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${gl(s, l, t)}
  }`, "p");
            return {
                name: "GridSample",
                shaderCache: {
                    hint: `${t.cacheKey}`,
                    inputDependencies: [
                        "type",
                        "type"
                    ]
                },
                getRunData: o((f)=>{
                    let y = R.size(n);
                    return {
                        outputs: [
                            {
                                dims: n,
                                dataType: f[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(y / 64)
                        },
                        programUniforms: c
                    };
                }, "getRunData"),
                getShaderSource: m
            };
        }, "Eg"), hh = o((e, t)=>{
            dl(e.inputs), e.compute(yl(e.inputs, t));
        }, "xl"), fh = o((e)=>fe({
                alignCorners: e.align_corners,
                mode: e.mode,
                paddingMode: e.padding_mode,
                format: e.format
            }), "Sl");
    }), Ae, _l, mh, Qi, wl, or, gh, yh = q(()=>{
        ee(), ie(), xe(), Ga(), ja(), ae(), yt(), Ae = o((e, t)=>e.length > t && e[t].dims.length > 0 ? e[t] : void 0, "Re"), _l = o((e, t)=>{
            let r = e[0], i = Ae(e, 1), a = Ae(e, 2), n = Ae(e, 3), s = Ae(e, 4), l = Ae(e, 5), d = Ae(e, 6), c = Ae(e, 7);
            if (r.dims.length !== 3 && r.dims.length !== 5) throw new Error("Input query is expected to have 3 or 5 dimensions");
            let m = r.dims[0], f = r.dims[1], y = r.dims.length === 3 ? r.dims[2] : t.numHeads * r.dims[4], _ = f, w = 0, v = 0, T = Math.floor(y / t.numHeads);
            if (d && c && R.size(d.dims) && R.size(c.dims)) {
                if (d.dims.length !== 4) throw new Error('Input "past_key" is expected to have 4 dimensions');
                if (d.dims[0] !== m || d.dims[1] !== t.numHeads || d.dims[3] !== T) throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');
                if (c.dims[0] !== m || c.dims[1] !== t.numHeads || c.dims[3] !== T) throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');
                if (d.dims[2] !== c.dims[2]) throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');
                if (c.dims.length !== 4) throw new Error('Input "past_value" is expected to have 4 dimensions');
                w = d.dims[2], v = d.dims[2];
            } else if (d && R.size(d.dims) || c && R.size(c.dims)) throw new Error('Input "past_key" and "past_value" shall be both present or both absent');
            let x;
            if (i && R.size(i.dims) > 0) {
                if (r.dims.length !== 3) throw new Error('Input "query" is expected to have 3 dimensions when key is given');
                if (i.dims.length < 3 || i.dims.length > 5) throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');
                if (r.dims[0] !== i.dims[0]) throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');
                if (i.dims.length === 3) {
                    if (i.dims[2] !== r.dims[2]) throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');
                    x = 2, _ = i.dims[1];
                } else if (i.dims.length === 5) {
                    if (i.dims[2] !== t.numHeads || i.dims[3] !== 2 || i.dims[4] !== T) throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');
                    if (a) throw new Error('Expect "value" be none when "key" has packed kv format.');
                    x = 5, _ = i.dims[1];
                } else {
                    if (i.dims[1] !== t.numHeads || i.dims[3] !== T) throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');
                    x = 0, _ = i.dims[2];
                }
            } else {
                if (r.dims.length !== 5) throw new Error('Input "query" is expected to have 5 dimensions when key is empty');
                if (r.dims[2] !== t.numHeads || r.dims[3] !== 3) throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');
                x = 3;
            }
            if (n && R.size(n.dims) > 0) {
                if (n.dims.length !== 1) throw new Error('Input "bias" is expected to have 1 dimension');
                if (i && i.dims.length === 5 && i.dims[3] === 2) throw new Error("bias is not allowed for packed kv.");
            }
            let $ = w + _, E = 0;
            if (s && R.size(s.dims) > 0) {
                E = 8;
                let O = s.dims;
                throw O.length === 1 ? O[0] === m ? E = 1 : O[0] === 3 * m + 2 && (E = 3) : O.length === 2 && O[0] === m && O[1] === $ && (E = 5), E === 8 ? new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)') : new Error("Mask not supported");
            }
            let k = !1, z = y;
            if (a && R.size(a.dims) > 0) {
                if (a.dims.length !== 3 && a.dims.length !== 4) throw new Error('Input "value" is expected to have 3 or 4 dimensions');
                if (r.dims[0] !== a.dims[0]) throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');
                if (a.dims.length === 3) {
                    if (_ !== a.dims[1]) throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');
                    z = a.dims[2];
                } else {
                    if (_ !== a.dims[2]) throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');
                    z = a.dims[1] * a.dims[3], k = !0;
                }
            }
            let A = !1;
            if (s && R.size(s.dims) > 0) throw new Error("Key padding mask is not supported");
            if (l && R.size(l.dims) > 0) {
                if (l.dims.length !== 4) throw new Error('Input "attention_bias" is expected to have 4 dimensions');
                if (l.dims[0] !== m || l.dims[1] !== t.numHeads || l.dims[2] !== f || l.dims[3] !== $) throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)');
            }
            return {
                batchSize: m,
                sequenceLength: f,
                pastSequenceLength: w,
                kvSequenceLength: _,
                totalSequenceLength: $,
                maxSequenceLength: v,
                inputHiddenSize: 0,
                hiddenSize: y,
                vHiddenSize: z,
                headSize: T,
                vHeadSize: Math.floor(z / t.numHeads),
                numHeads: t.numHeads,
                isUnidirectional: !1,
                pastPresentShareBuffer: !1,
                maskFilterValue: t.maskFilterValue,
                maskType: E,
                scale: t.scale,
                broadcastResPosBias: A,
                passPastInKv: k,
                qkvFormat: x
            };
        }, "Og"), mh = o((e)=>fe({
                ...e
            }), "Cl"), Qi = fe({
            perm: [
                0,
                2,
                1,
                3
            ]
        }), wl = o((e, t, r, i, a, n, s)=>{
            let l = [
                i,
                a,
                n
            ], d = R.size(l), c = [
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 12,
                    data: n
                }
            ], m = o((f)=>{
                let y = j("qkv_with_bias", t.dataType, l), _ = M("qkv", t.dataType, l), w = M("bias", r.dataType, l), v = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "bias_offset",
                        type: "u32"
                    },
                    {
                        name: "hidden_size",
                        type: "u32"
                    }
                ];
                return `
  ${f.registerUniforms(v).declareVariables(_, w, y)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`;
            }, "p");
            return e.compute({
                name: "MultiHeadAttentionAddBias",
                shaderCache: {
                    inputDependencies: [
                        "type",
                        "type"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: l,
                                dataType: t.dataType,
                                gpuDataType: 0
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(d / 64)
                        },
                        programUniforms: c
                    }), "getRunData"),
                getShaderSource: m
            }, {
                inputs: [
                    t,
                    r
                ],
                outputs: [
                    -1
                ]
            })[0];
        }, "zg"), or = o((e, t, r, i, a, n, s, l)=>{
            let d = n;
            if (s && R.size(s.dims) > 0) {
                if (i === 1) throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");
                return d = wl(e, n, s, t, i, r * a, l), d = d.reshape([
                    t,
                    i,
                    r,
                    a
                ]), r === 1 || i === 1 ? d : e.compute(Me(d, Qi.perm), {
                    inputs: [
                        d
                    ],
                    outputs: [
                        -1
                    ]
                })[0];
            } else return n.dims.length === 3 && (d = n.reshape([
                t,
                i,
                r,
                a
            ])), r === 1 || i === 1 ? d : e.compute(Me(d, Qi.perm), {
                inputs: [
                    d
                ],
                outputs: [
                    -1
                ]
            })[0];
        }, "ar"), gh = o((e, t)=>{
            let r = _l(e.inputs, t), i = e.inputs[0], a = Ae(e.inputs, 1), n = Ae(e.inputs, 2), s = Ae(e.inputs, 3), l = Ae(e.inputs, 4), d = Ae(e.inputs, 5), c = Ae(e.inputs, 6), m = Ae(e.inputs, 7);
            if (i.dims.length === 5) throw new Error("Packed QKV is not implemented");
            if (a?.dims.length === 5) throw new Error("Packed KV is not implemented");
            let f = a && n && a.dims.length === 4 && n.dims.length === 4, y = or(e, r.batchSize, r.numHeads, r.sequenceLength, r.headSize, i, s, 0);
            if (f) return dr(e, y, a, n, l, void 0, c, m, d, r);
            if (!a || !n) throw new Error("key and value must be provided");
            let _ = or(e, r.batchSize, r.numHeads, r.kvSequenceLength, r.headSize, a, s, r.hiddenSize), w = or(e, r.batchSize, r.numHeads, r.kvSequenceLength, r.vHeadSize, n, s, 2 * r.hiddenSize);
            dr(e, y, _, w, l, void 0, c, m, d, r);
        }, "Al");
    }), $l, bl, vl, xl, za, _h, wh, $h = q(()=>{
        ee(), ie(), xe(), ae(), $l = o((e)=>{
            if (!e || e.length < 1) throw new Error("too few inputs");
        }, "Dg"), bl = o((e, t)=>{
            let r = [], i = t.numOutputs;
            return e[1].dims[0] > 0 && (e[1].getBigInt64Array().forEach((a)=>r.push(Number(a))), i = r.length), fe({
                numOutputs: i,
                axis: t.axis,
                splitSizes: r
            });
        }, "Bg"), vl = o((e)=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${K("uniforms.size_in_split_axis", "i", e)}) {
        return i;
    }
    }
    return ${e}u;
}`, "Mg"), xl = o((e)=>{
            let t = e.length, r = [];
            for(let i = 0; i < t; ++i){
                let a = e[i].setByIndices("indices", "input[global_idx]");
                t === 1 ? r.push(a) : i === 0 ? r.push(`if (output_number == ${i}u) { ${a} }`) : i === t - 1 ? r.push(`else { ${a} }`) : r.push(`else if (output_number == ${i}) { ${a} }`);
            }
            return `
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`;
        }, "Rg"), za = o((e, t)=>{
            let r = e[0].dims, i = R.size(r), a = e[0].dataType, n = R.normalizeAxis(t.axis, r.length), s = new Array(t.numOutputs), l = M("input", a, r.length), d = new Array(t.numOutputs), c = [], m = [], f = 0, y = [
                {
                    type: 12,
                    data: i
                }
            ];
            for(let w = 0; w < t.numOutputs; w++){
                f += t.splitSizes[w], d[w] = f;
                let v = r.slice();
                v[n] = t.splitSizes[w], m.push(v), s[w] = j(`output${w}`, a, v.length), c.push({
                    dims: m[w],
                    dataType: e[0].dataType
                });
            }
            y.push({
                type: 12,
                data: d
            }, ...Q(r, ...m));
            let _ = o((w)=>`
  ${w.registerUniform("input_size", "u32").registerUniform("size_in_split_axis", "u32", d.length).declareVariables(l, ...s)}
  ${vl(d.length)}
  ${xl(s)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${l.offsetToIndices("global_idx")};
    var index = ${l.indicesGet("indices", n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${K("uniforms.size_in_split_axis", "output_number - 1u", d.length)};
      ${l.indicesSet("indices", n, "index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`, "b");
            return {
                name: "Split",
                shaderCache: {
                    hint: t.cacheKey,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getShaderSource: _,
                getRunData: o(()=>({
                        outputs: c,
                        dispatchGroup: {
                            x: Math.ceil(i / 64)
                        },
                        programUniforms: y
                    }), "getRunData")
            };
        }, "Po"), _h = o((e, t)=>{
            $l(e.inputs);
            let r = e.inputs.length === 1 ? t : bl(e.inputs, t);
            e.compute(za(e.inputs, r), {
                inputs: [
                    0
                ]
            });
        }, "El"), wh = o((e)=>{
            let t = e.axis, r = e.splitSizes, i = e.numOutputs < 0 ? r.length : e.numOutputs;
            if (i !== r.length) throw new Error("numOutputs and splitSizes length must be equal");
            return fe({
                axis: t,
                numOutputs: i,
                splitSizes: r
            });
        }, "kl");
    }), Sl, Hr, bh, vh = q(()=>{
        ee(), ie(), xe(), ae(), Sl = o((e, t)=>{
            let [r, i, a, n] = e, { numHeads: s, rotaryEmbeddingDim: l } = t;
            if (r.dims.length !== 3 && r.dims.length !== 4) throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);
            if (!R.areEqual(i.dims, []) && !R.areEqual(i.dims, [
                1
            ]) && i.dims.length !== 2) throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);
            if (a.dims.length !== 2) throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);
            if (n.dims.length !== 2) throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);
            if (!R.areEqual(a.dims, n.dims)) throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");
            if (l > 0 && s === 0) throw new Error("num_heads must be provided if rotary_embedding_dim is specified");
            let d = r.dims[0], c = r.dims[r.dims.length - 2], m = a.dims[0], f = R.sizeFromDimension(r.dims, 1) / c, y = l === 0 ? a.dims[1] * 2 : f / s;
            if (l > y) throw new Error("rotary_embedding_dim must be less than or equal to head_size");
            if (i.dims.length === 2) {
                if (d !== i.dims[0]) throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);
                if (c !== i.dims[1]) throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`);
            }
            if (y / 2 !== a.dims[1] && l / 2 !== a.dims[1]) throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);
            if (c > m) throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");
        }, "Ug"), Hr = o((e, t)=>{
            let { interleaved: r, numHeads: i, rotaryEmbeddingDim: a, scale: n } = t, s = e[0].dims[0], l = R.sizeFromDimension(e[0].dims, 1), d = e[0].dims[e[0].dims.length - 2], c = l / d, m = e[2].dims[1], f = a === 0 ? m * 2 : c / i, y = new Array(s, d, c / f, f - m), _ = R.computeStrides(y), w = [
                {
                    type: 1,
                    data: n
                },
                {
                    type: 12,
                    data: y
                },
                {
                    type: 12,
                    data: _
                },
                ...e[0].dims.length === 3 ? new Array({
                    type: 12,
                    data: [
                        l,
                        c,
                        f,
                        1
                    ]
                }) : [],
                ...e[0].dims.length === 4 ? new Array({
                    type: 12,
                    data: [
                        l,
                        f,
                        d * f,
                        1
                    ]
                }) : [],
                ...Q(e[0].dims, e[1].dims, e[2].dims, e[3].dims, e[0].dims)
            ], v = o((T)=>{
                let x = M("input", e[0].dataType, e[0].dims.length), $ = M("position_ids", e[1].dataType, e[1].dims.length), E = M("cos_cache", e[2].dataType, e[2].dims.length), k = M("sin_cache", e[3].dataType, e[3].dims.length), z = j("output", e[0].dataType, e[0].dims.length);
                return T.registerUniforms([
                    {
                        name: "scale",
                        type: "f32"
                    },
                    {
                        name: "global_shape",
                        type: "u32",
                        length: y.length
                    },
                    {
                        name: "global_strides",
                        type: "u32",
                        length: _.length
                    },
                    {
                        name: "input_output_strides",
                        type: "u32",
                        length: _.length
                    }
                ]), `
        ${T.declareVariables(x, $, E, k, z)}

        ${T.mainStart(Wt)}
          let half_rotary_emb_dim = uniforms.${E.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${$.broadcastedIndicesToOffset("bsnh.xy", j("", $.type.tensor, 2))};
            let position_id =
                u32(${$.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${x.getByOffset("i")} * ${E.get("position_id", "bsnh[3]")} -
                ${x.getByOffset("j")} * ${k.get("position_id", "bsnh[3]")};
            ${z.setByOffset("i", "re")}
            let im = ${x.getByOffset("i")} * ${k.get("position_id", "bsnh[3]")} +
                ${x.getByOffset("j")} * ${E.get("position_id", "bsnh[3]")};
            ${z.setByOffset("j", "im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${z.setByOffset("k", x.getByOffset("k"))}
          }
        }`;
            }, "w");
            return {
                name: "RotaryEmbedding",
                shaderCache: {
                    hint: fe({
                        interleaved: r
                    }).cacheKey,
                    inputDependencies: [
                        "rank",
                        "rank",
                        "rank",
                        "rank"
                    ]
                },
                getShaderSource: v,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: e[0].dims,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(R.size(y) / Wt)
                        },
                        programUniforms: w
                    }), "getRunData")
            };
        }, "ln"), bh = o((e, t)=>{
            Sl(e.inputs, t), e.compute(Hr(e.inputs, t));
        }, "Pl");
    }), Tl, kl, Zi, Il, xh, ky = q(()=>{
        xe(), ee(), ja(), yh(), $h(), yt(), vh(), ae(), Tl = o((e, t)=>{
            if (t.doRotary && e.length <= 7) throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");
            let r = e[0], i = e[1], a = e[2], n = e[3], s = e[4];
            if (t.doRotary !== 0 && e.length <= 7) throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");
            if (t.localWindowSize !== -1) throw new Error("Local attention is not supported");
            if (t.softcap !== 0) throw new Error("Softcap is not supported");
            if (t.rotaryInterleaved !== 0) throw new Error("Rotary interleaved is not supported");
            if (t.smoothSoftmax) throw new Error("Smooth softmax is not supported");
            if (r.dims.length !== 3 && r.dims.length !== 5) throw new Error("Input query is expected to have 3 or 5 dimensions");
            let l = !1, d = r.dims[0], c = r.dims[1], m = r.dims.length === 3 ? l ? r.dims[2] / 3 : r.dims[2] : t.numHeads * r.dims[4], f = c, y = 0, _ = !i || i.dims.length === 0, w = Math.floor(_ ? m / (t.numHeads + 2 * t.kvNumHeads) : m / t.numHeads);
            _ && (m = w * t.numHeads);
            let v = n && n.dims.length !== 0, T = s && s.dims.length !== 0;
            if (v && n.dims.length === 4 && n.dims[0] === d && n.dims[1] !== t.kvNumHeads && n.dims[2] === t.kvNumHeads && n.dims[3] === w) throw new Error("BSNH pastKey/pastValue is not supported");
            if (v && T) {
                if (n.dims.length !== 4) throw new Error('Input "past_key" is expected to have 4 dimensions');
                if (s.dims.length !== 4) throw new Error('Input "past_value" is expected to have 4 dimensions');
                y = n.dims[2];
            } else if (v || T) throw new Error('Input "past_key" and "past_value" shall be both present or both absent');
            let x = 1;
            if (i && i.dims.length > 0) {
                if (r.dims.length !== 3) throw new Error('Input "query" is expected to have 3 dimensions when key is given');
                if (i.dims.length < 3 || i.dims.length > 5) throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');
                if (r.dims[0] !== i.dims[0]) throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');
                if (i.dims.length === 3) {
                    if (r.dims[2] % i.dims[2] !== 0) throw new Error('Dimension 2 of "query" should be a multiple of "key"');
                    f = i.dims[1];
                } else if (i.dims.length === 5) {
                    if (i.dims[2] !== t.numHeads || i.dims[3] !== 2 || i.dims[4] !== w) throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');
                    if (a) throw new Error('Expect "value" be none when "key" has packed kv format.');
                    f = i.dims[1];
                } else {
                    if (i.dims[1] !== t.numHeads || i.dims[3] !== w) throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');
                    f = i.dims[2];
                }
            } else {
                if (r.dims.length !== 3 && r.dims.length !== 5) throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');
                if (r.dims.length === 5 && (r.dims[2] !== t.numHeads || r.dims[3] !== 3)) throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');
                x = 3;
            }
            let $ = 0, E = !1, k = t.kvNumHeads ? w * t.kvNumHeads : m;
            if (a && a.dims.length > 0) {
                if (a.dims.length !== 3 && a.dims.length !== 4) throw new Error('Input "value" is expected to have 3 or 4 dimensions');
                if (r.dims[0] !== a.dims[0]) throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');
                if (a.dims.length === 3) {
                    if (f !== a.dims[1]) throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');
                    k = a.dims[2];
                } else {
                    if (f !== a.dims[2]) throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');
                    k = a.dims[1] * a.dims[3], E = !0;
                }
            }
            let z = e.length > 4 ? e[5] : void 0;
            if (z && z.dims.length !== 1 && z.dims[0] !== d) throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');
            return {
                batchSize: d,
                sequenceLength: c,
                pastSequenceLength: y,
                kvSequenceLength: f,
                totalSequenceLength: -1,
                maxSequenceLength: -1,
                inputHiddenSize: 0,
                hiddenSize: m,
                vHiddenSize: k,
                headSize: w,
                vHeadSize: Math.floor(k / t.kvNumHeads),
                numHeads: t.numHeads,
                kvNumHeads: t.kvNumHeads,
                nReps: t.numHeads / t.kvNumHeads,
                pastPresentShareBuffer: !1,
                maskType: $,
                scale: t.scale,
                broadcastResPosBias: !1,
                passPastInKv: E,
                qkvFormat: x
            };
        }, "Ng"), kl = fe({
            perm: [
                0,
                2,
                1,
                3
            ]
        }), Zi = o((e, t, r)=>{
            let i = t, a = r.kvNumHeads;
            return t.dims.length === 3 && r.kvSequenceLength !== 0 && (i = t.reshape([
                r.batchSize,
                r.kvSequenceLength,
                a,
                r.headSize
            ]), i = e.compute(Me(i, kl.perm), {
                inputs: [
                    i
                ],
                outputs: [
                    -1
                ]
            })[0]), i;
        }, "Ol"), Il = o((e, t, r, i)=>{
            let a = 7, n = [
                "type",
                "type"
            ], s = [
                e * t
            ], l = e * t, d = [
                {
                    type: 12,
                    data: l
                },
                {
                    type: 12,
                    data: t
                },
                {
                    type: 12,
                    data: e
                }
            ], c = o((m)=>{
                let f = M("seq_lens", r.dataType, r.dims), y = M("total_seq_lens", i.dataType, i.dims), _ = j("pos_ids", a, s), w = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "sequence_length",
                        type: "u32"
                    },
                    {
                        name: "batch_size",
                        type: "u32"
                    }
                ];
                return `
  ${m.registerUniforms(w).declareVariables(f, y, _)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${y.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx", "pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${_.setByOffset("global_idx", "pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${_.setByOffset("global_idx", "seqlen")}
    };
  }
  `;
            }, "c");
            return {
                name: "GeneratePositionIds",
                shaderCache: {
                    hint: `${e};${t}`,
                    inputDependencies: n
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: s,
                                dataType: a
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(l / 64)
                        },
                        programUniforms: d
                    }), "getRunData"),
                getShaderSource: c
            };
        }, "Lg"), xh = o((e, t)=>{
            let r = Tl(e.inputs, t);
            if (e.inputs[0].dims.length === 5) throw new Error("Packed QKV is not implemented");
            if (e.inputs[1]?.dims.length === 5) throw new Error("Packed KV is not implemented");
            let i = e.inputs[0], a = e.inputs[1] && e.inputs[1].dims.length > 0 ? e.inputs[1] : void 0, n = e.inputs[2] && e.inputs[2].dims.length > 0 ? e.inputs[2] : void 0, s = e.inputs[3] && e.inputs[3].dims.length !== 0 ? e.inputs[3] : void 0, l = e.inputs[4] && e.inputs[4].dims.length !== 0 ? e.inputs[4] : void 0, d = e.inputs.length > 4 ? e.inputs[5] : void 0, c = e.inputs.length > 5 ? e.inputs[6] : void 0, m = r.kvNumHeads ? r.kvNumHeads : r.numHeads, f = fe({
                axis: 2,
                numOutputs: 3,
                splitSizes: [
                    r.numHeads * r.headSize,
                    m * r.headSize,
                    m * r.headSize
                ]
            }), [y, _, w] = !a && !n ? e.compute(za([
                i
            ], f), {
                inputs: [
                    i
                ],
                outputs: [
                    -1,
                    -1,
                    -1
                ]
            }) : [
                i,
                a,
                n
            ], v, T;
            if (t.doRotary) {
                let k = e.compute(Il(r.batchSize, r.sequenceLength, d, c), {
                    inputs: [
                        d,
                        c
                    ],
                    outputs: [
                        -1
                    ]
                })[0], z = e.inputs[7], A = e.inputs[8], O = fe({
                    interleaved: t.rotaryInterleaved !== 0,
                    numHeads: r.numHeads,
                    rotaryEmbeddingDim: 0,
                    scale: t.scale
                }), S = [
                    y,
                    k,
                    z,
                    A
                ], P = [
                    -1
                ];
                v = e.compute(Hr(S, O), {
                    inputs: S,
                    outputs: P
                })[0], S.splice(0, 1, _);
                let W = fe({
                    interleaved: t.rotaryInterleaved !== 0,
                    numHeads: r.kvNumHeads,
                    rotaryEmbeddingDim: 0,
                    scale: t.scale
                });
                T = e.compute(Hr(S, W), {
                    inputs: S,
                    outputs: P
                })[0];
            }
            let x = or(e, r.batchSize, r.numHeads, r.sequenceLength, r.headSize, t.doRotary ? v : y, void 0, 0), $ = Zi(e, t.doRotary ? T : _, r), E = Zi(e, w, r);
            dr(e, x, $, E, void 0, void 0, s, l, void 0, r, d, c);
        }, "zl");
    }), Yi, El, zl, Sh, Iy = q(()=>{
        ee(), ie(), yt(), ae(), Yi = o((e, t, r, i, a, n, s, l)=>{
            let d = ve(n), c = d === 1 ? "f32" : `vec${d}f`, m = d === 1 ? "vec2f" : `mat2x${d}f`, f = a * s, y = 64;
            f === 1 && (y = 256);
            let _ = [
                a,
                s,
                n / d
            ], w = [
                a,
                s,
                2
            ], v = [
                "rank",
                "type",
                "type"
            ], T = [];
            T.push(...Q(_, w));
            let x = o(($)=>{
                let E = M("x", t.dataType, 3, d), k = M("scale", r.dataType, r.dims), z = M("bias", i.dataType, i.dims), A = j("output", 1, 3, 2), O = [
                    E,
                    k,
                    z,
                    A
                ];
                return `
  var<workgroup> workgroup_shared : array<${m}, ${y}>;
  const workgroup_size = ${y}u;
  ${$.declareVariables(...O)}
  ${$.mainStart(y)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${E.get("batch", "channel", "h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${m}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${gt("workgroup_shared[0][0]", d)} / f32(hight * ${d});
      let squared_sum_final = ${gt("workgroup_shared[0][1]", d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${l}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`;
            }, "x");
            return e.compute({
                name: "InstanceNormComputeChannelScaleShift",
                shaderCache: {
                    hint: `${d};${l};${y}`,
                    inputDependencies: v
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: w,
                                dataType: 1
                            }
                        ],
                        dispatchGroup: {
                            x: f
                        },
                        programUniforms: T
                    }), "getRunData"),
                getShaderSource: x
            }, {
                inputs: [
                    t,
                    r,
                    i
                ],
                outputs: [
                    -1
                ]
            })[0];
        }, "Bl"), El = o((e, t, r)=>{
            let i = t[0].dims, a = i, n = 2, s = i[0], l = i[1], d = R.sizeFromDimension(i, n), c = ve(d), m = R.size(a) / c, f = Yi(e, t[0], t[1], t[2], s, d, l, r.epsilon), y = [
                s,
                l,
                d / c
            ], _ = [
                s,
                l
            ], w = [
                "type",
                "none"
            ], v = o((T)=>{
                let x = M("x", t[0].dataType, y.length, c), $ = M("scale_shift", 1, _.length, 2), E = j("output", t[0].dataType, y.length, c), k = [
                    x,
                    $,
                    E
                ];
                return `
  ${T.registerUniform("output_size", "u32").declareVariables(...k)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${E.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${$.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${x.getByOffset("global_idx")} * ${E.type.value}(scale_shift.x) + ${E.type.value}(scale_shift.y);
      ${E.setByOffset("global_idx", "value")};
  }`;
            }, "w");
            e.compute({
                name: "InstanceNormalization",
                shaderCache: {
                    hint: `${c}`,
                    inputDependencies: w
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: a,
                                dataType: t[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(m / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: m
                            },
                            ...Q(y, _, y)
                        ]
                    }), "getRunData"),
                getShaderSource: v
            }, {
                inputs: [
                    t[0],
                    f
                ]
            });
        }, "Wg"), zl = o((e, t, r)=>{
            let i = t[0].dims, a = i, n = i[0], s = i[i.length - 1], l = R.sizeFromDimension(i, 1) / s, d = ve(s), c = R.size(a) / d, m = [
                {
                    type: 12,
                    data: l
                },
                {
                    type: 12,
                    data: Math.floor(s / d)
                }
            ], f = [
                "type",
                "type"
            ], y = !1, _ = [
                0,
                i.length - 1
            ];
            for(let x = 0; x < i.length - 2; x++)y = y || i[x + 1] !== 1, _.push(x + 1);
            y = y && i[i.length - 1] !== 1;
            let w = y ? e.compute(Me(e.inputs[0], _), {
                inputs: [
                    e.inputs[0]
                ],
                outputs: [
                    -1
                ]
            })[0] : e.inputs[0].reshape(Array.from({
                length: i.length
            }, (x, $)=>i[_[$]])), v = Yi(e, w, t[1], t[2], n, l, s, r.epsilon), T = o((x)=>{
                let $ = ke(t[0].dataType), E = d === 1 ? "vec2f" : `mat${d}x2f`, k = o((O)=>{
                    let S = O === 0 ? "x" : "y", P = d === 1 ? "f32" : `vec${d}f`;
                    switch(d){
                        case 1:
                            return `${$}(${P}(scale.${S}))`;
                        case 2:
                            return `vec2<${$}>(${P}(scale[0].${S}, scale[1].${S}))`;
                        case 4:
                            return `vec4<${$}>(${P}(scale[0].${S}, scale[1].${S}, scale[2].${S}, scale[3].${S}))`;
                        default:
                            throw new Error(`Not supported compoents ${d}`);
                    }
                }, "I"), z = M("input", t[0].dataType, t[0].dims, d), A = j("output", t[0].dataType, a, d);
                return `
  @group(0) @binding(0) var<storage, read> input : array<${z.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${E}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${A.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${x.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${k(0)}, ${k(1)});
  }`;
            }, "S");
            e.compute({
                name: "InstanceNormalizationNHWC",
                shaderCache: {
                    hint: `${d}`,
                    inputDependencies: f
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: a,
                                dataType: t[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(c / 64)
                        },
                        programUniforms: m
                    }), "getRunData"),
                getShaderSource: T
            }, {
                inputs: [
                    t[0],
                    v
                ]
            });
        }, "Gg"), Sh = o((e, t)=>{
            t.format === "NHWC" ? zl(e, e.inputs, t) : El(e, e.inputs, t);
        }, "Ml");
    }), Cl, Al, Th, Ey = q(()=>{
        ee(), ie(), ae(), Cl = o((e)=>{
            if (!e || e.length < 2) throw new Error("layerNorm requires at least 2 inputs.");
        }, "Hg"), Al = o((e, t, r)=>{
            let i = t.simplified, a = e[0].dims, n = e[1], s = !i && e[2], l = a, d = R.normalizeAxis(t.axis, a.length), c = R.sizeToDimension(a, d), m = R.sizeFromDimension(a, d), f = R.size(n.dims), y = s ? R.size(s.dims) : 0;
            if (f !== m || s && y !== m) throw new Error(`Size of X.shape()[axis:] == ${m}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${y}`);
            let _ = [];
            for(let z = 0; z < a.length; ++z)z < d ? _.push(a[z]) : _.push(1);
            let w = ve(m), v = [
                "type",
                "type"
            ], T = [
                {
                    type: 12,
                    data: c
                },
                {
                    type: 1,
                    data: m
                },
                {
                    type: 12,
                    data: Math.floor(m / w)
                },
                {
                    type: 1,
                    data: t.epsilon
                }
            ];
            s && v.push("type");
            let x = r > 1, $ = r > 2, E = o((z)=>{
                let A = ke(e[0].dataType), O = [
                    M("x", e[0].dataType, e[0].dims, w),
                    M("scale", n.dataType, n.dims, w)
                ];
                s && O.push(M("bias", s.dataType, s.dims, w)), O.push(j("output", e[0].dataType, l, w)), x && O.push(j("mean_data_output", 1, _)), $ && O.push(j("inv_std_output", 1, _));
                let S = [
                    {
                        name: "norm_count",
                        type: "u32"
                    },
                    {
                        name: "norm_size",
                        type: "f32"
                    },
                    {
                        name: "norm_size_vectorized",
                        type: "u32"
                    },
                    {
                        name: "epsilon",
                        type: "f32"
                    }
                ];
                return `
  ${z.registerUniforms(S).declareVariables(...O)}
  ${z.mainStart()}
    ${z.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${$a("f32", w)};
    var mean_square_vector = ${$a("f32", w)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Pt(A, w, "x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${gt("mean_vector", w)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${gt("mean_square_vector", w)} / uniforms.norm_size ${i ? "" : "- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Pt(A, w, "x[j + offset]")};
      let f32scale = ${Pt(A, w, "scale[j]")};
      output[j + offset] = ${O[0].type.value}((f32input ${i ? "" : "- mean"}) * inv_std_dev * f32scale
        ${s ? `+ ${Pt(A, w, "bias[j]")}` : ""}
      );
    }

    ${x ? "mean_data_output[global_idx] = mean" : ""};
    ${$ ? "inv_std_output[global_idx] = inv_std_dev" : ""};
  }`;
            }, "T"), k = [
                {
                    dims: l,
                    dataType: e[0].dataType
                }
            ];
            return x && k.push({
                dims: _,
                dataType: 1
            }), $ && k.push({
                dims: _,
                dataType: 1
            }), {
                name: "LayerNormalization",
                shaderCache: {
                    hint: `${w};${r};${i}`,
                    inputDependencies: v
                },
                getRunData: o(()=>({
                        outputs: k,
                        dispatchGroup: {
                            x: Math.ceil(c / 64)
                        },
                        programUniforms: T
                    }), "getRunData"),
                getShaderSource: E
            };
        }, "Fg"), Th = o((e, t)=>{
            Cl(e.inputs), e.compute(Al(e.inputs, t, e.outputCount));
        }, "Ul");
    }), Ol, kh, zy = q(()=>{
        ie(), Xa(), Ja(), Ol = o((e)=>{
            if (!e || e.length !== 2) throw new Error("MatMul requires 2 inputs.");
            if (e[0].dims[e[0].dims.length - 1] !== e[1].dims[e[1].dims.length - 2]) throw new Error("shared dimension does not match.");
        }, "qg"), kh = o((e)=>{
            Ol(e.inputs);
            let t = qt.calcShape(e.inputs[0].dims, e.inputs[1].dims, !0);
            if (!t) throw new Error("Can't use matmul on the given tensors");
            let r = t[t.length - 1], i = e.inputs[0].dims[e.inputs[0].dims.length - 1];
            if (r < 8 && i < 8) e.compute(Ya(e.inputs, {
                activation: ""
            }, t));
            else {
                let a = t[t.length - 2], n = R.size(e.inputs[0].dims.slice(0, -2)), s = R.size(e.inputs[1].dims.slice(0, -2));
                if (n !== 1 && a === 1 && s === 1) {
                    let l = e.inputs[0].reshape([
                        1,
                        n,
                        i
                    ]), d = e.inputs[1].reshape([
                        1,
                        i,
                        r
                    ]), c = [
                        1,
                        n,
                        r
                    ], m = [
                        l,
                        d
                    ];
                    e.compute(Gr(m, {
                        activation: ""
                    }, t, c), {
                        inputs: m
                    });
                } else e.compute(Gr(e.inputs, {
                    activation: ""
                }, t));
            }
        }, "Vl");
    }), Rl, Bl, Nl, Ih, Eh, Cy = q(()=>{
        ee(), ie(), xe(), ae(), Rl = o((e, t)=>{
            if (e.length < 3 || e.length > 4) throw new Error("MatMulNBits requires 3 or 4 inputs");
            let r = e[0], i = r.dims.length;
            if (r.dims[i - 1] !== t.k) throw new Error("The last dim of input shape does not match the k value");
            let a = Math.floor((t.k + t.blockSize - 1) / t.blockSize), n = t.blockSize / 8 * t.bits, s = e[1];
            if (!R.areEqual(s.dims, [
                t.n,
                a,
                n
            ])) throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");
            let l = e[2].dims;
            if (R.size(l) !== t.n * a) throw new Error("scales input size error.");
            if (e.length === 4) {
                let d = e[3].dims, c = t.n * (t.bits === 8 ? a : Math.floor((a * t.bits + 7) / 8));
                if (R.size(d) !== c) throw new Error("zeroPoints input size error.");
            }
        }, "Kg"), Bl = o((e, t)=>{
            let r = e[0].dims, i = r.length, a = r[i - 2], n = t.k, s = t.n, l = r.slice(0, i - 2), d = R.size(l), c = e[1].dims[2] / 4, m = e[0].dataType, f = ve(t.k), y = ve(c), _ = ve(s), w = l.concat([
                a,
                s
            ]), v = a > 1 && s / _ % 2 === 0 ? 2 : 1, T = R.size(w) / _ / v, x = 64, $ = [], E = [
                d,
                a,
                n / f
            ], k = R.convertShape(e[1].dims).slice();
            k.splice(-1, 1, c / y), $.push(...Q(E)), $.push(...Q(k)), $.push(...Q(e[2].dims)), e.length === 4 && $.push(...Q(R.convertShape(e[3].dims)));
            let z = [
                d,
                a,
                s / _
            ];
            $.push(...Q(z));
            let A = o((O)=>{
                let S = E.length, P = M("a", e[0].dataType, S, f), W = M("b", 12, k.length, y), X = M("scales", e[2].dataType, e[2].dims.length), F = [
                    P,
                    W,
                    X
                ], Z = e.length === 4 ? M("zero_points", 12, e[3].dims.length) : void 0;
                Z && F.push(Z);
                let B = z.length, U = j("output", e[0].dataType, B, _), H = ke(e[0].dataType), te = (()=>{
                    switch(f){
                        case 1:
                            return `array<${H}, 8>`;
                        case 2:
                            return `mat4x2<${H}>`;
                        case 4:
                            return `mat2x4<${H}>`;
                        default:
                            throw new Error(`${f}-component is not supported.`);
                    }
                })(), Y = o(()=>{
                    let D = `
          // reuse a data
            var input_offset = ${P.indicesToOffset(`${P.type.indices}(batch, row, word_offset)`)};
            var a_data: ${te};
            for (var j: u32 = 0; j < ${8 / f}; j++) {
              a_data[j] = ${P.getByOffset("input_offset")};
              input_offset++;
            }
          `;
                    for(let V = 0; V < _ * v; V++)D += `
            b_value = ${y === 1 ? `b${V}_data` : `b${V}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${te}(${Array.from({
                        length: 4
                    }, (re, ue)=>`${H}(b_value_lower[${ue}]), ${H}(b_value_upper[${ue}])`).join(", ")});
            b_dequantized_values = ${f === 1 ? `${te}(${Array.from({
                        length: 8
                    }, (re, ue)=>`(b_quantized_values[${ue}] - ${Z ? `zero_point${V}` : "zero_point"}) * scale${V}`).join(", ")});` : `(b_quantized_values - ${te}(${Array(8).fill(`${Z ? `zero_point${V}` : "zero_point"}`).join(",")})) * scale${V};`};
            workgroup_shared[local_id.x * ${v} + ${Math.floor(V / _)}]${_ > 1 ? `[${V % _}]` : ""} += ${Array.from({
                        length: 8 / f
                    }, (re, ue)=>`${f === 1 ? `a_data[${ue}] * b_dequantized_values[${ue}]` : `dot(a_data[${ue}], b_dequantized_values[${ue}])`}`).join(" + ")};
          `;
                    return D;
                }, "te"), J = o(()=>{
                    let D = `
            var col_index = col * ${_};
            ${Z ? `
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;` : `
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${H}(8);`}
            `;
                    for(let V = 0; V < _ * v; V++)D += `
            let scale${V} = ${X.getByOffset("col_index * nBlocksPerCol + block")};
            ${Z ? `
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${Z.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${V} = ${H}((zero_point_word) & 0xFu);` : ""}
            col_index += 1;`;
                    return D;
                }, "ie"), pe = o(()=>{
                    let D = `col_index = col * ${_};`;
                    for(let V = 0; V < _ * v; V++)D += `
            let b${V}_data = ${W.getByIndices(`${W.type.indices}(col_index, block, word)`)};
            col_index += 1;`;
                    return D += `
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${te};
            var b_dequantized_values: ${te};`, D;
                }, "we");
                return `
        var<workgroup> workgroup_shared: array<${U.type.value}, ${v * x}>;
        ${O.declareVariables(...F, U)}
        ${O.mainStart([
                    x,
                    1,
                    1
                ])}
          let output_indices = ${U.offsetToIndices(`(global_idx / ${x}) * ${v}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${x}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize / f};
            ${J()}
            for (var word: u32 = 0; word < ${c}; word += ${y}) {
              ${pe()}
              for (var i: u32 = 0; i < ${y}; i++) {
                ${Y()}
                word_offset += ${8 / f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${v}) {
            var output_value: ${U.type.value} = ${U.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${x}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${v};
            }
            ${U.setByIndices(`${U.type.indices}(batch, row, col + local_id.x)`, "output_value")};
          }
        }`;
            }, "z");
            return {
                name: "MatMulNBits",
                shaderCache: {
                    hint: `${t.blockSize};${t.bits};${f};${y};${_};${v};${x}`,
                    inputDependencies: Array(e.length).fill("rank")
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: w,
                                dataType: m
                            }
                        ],
                        dispatchGroup: {
                            x: T
                        },
                        programUniforms: $
                    }), "getRunData"),
                getShaderSource: A
            };
        }, "jg"), Nl = o((e, t)=>{
            let r = e[0].dims, i = r.length, a = r[i - 2], n = t.k, s = t.n, l = r.slice(0, i - 2), d = R.size(l), c = e[1].dims[2] / 4, m = e[0].dataType, f = ve(t.k), y = ve(c), _ = l.concat([
                a,
                s
            ]), w = 128, v = s % 8 === 0 ? 8 : s % 4 === 0 ? 4 : 1, T = w / v, x = T * y * 8, $ = x / f, E = x / t.blockSize, k = R.size(_) / v, z = [], A = [
                d,
                a,
                n / f
            ], O = R.convertShape(e[1].dims).slice();
            O.splice(-1, 1, c / y), z.push(...Q(A)), z.push(...Q(O)), z.push(...Q(e[2].dims)), e.length === 4 && z.push(...Q(R.convertShape(e[3].dims)));
            let S = [
                d,
                a,
                s
            ];
            z.push(...Q(S));
            let P = o((W)=>{
                let X = A.length, F = M("a", e[0].dataType, X, f), Z = M("b", 12, O.length, y), B = M("scales", e[2].dataType, e[2].dims.length), U = [
                    F,
                    Z,
                    B
                ], H = e.length === 4 ? M("zero_points", 12, e[3].dims.length) : void 0;
                H && U.push(H);
                let te = S.length, Y = j("output", e[0].dataType, te), J = ke(e[0].dataType), pe = o(()=>{
                    switch(f){
                        case 1:
                            return `
          let a_data0 = vec4<${J}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${J}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;
                        case 2:
                            return `
          let a_data0 = vec4<${J}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${J}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;
                        case 4:
                            return `
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;
                        default:
                            throw new Error(`${f}-component is not supported.`);
                    }
                }, "we");
                return `
        var<workgroup> sub_a: array<${F.type.value}, ${$}>;
        var<workgroup> inter_results: array<array<${Y.type.value}, ${T}>, ${v}>;
        ${W.declareVariables(...U, Y)}
        ${W.mainStart([
                    T,
                    v,
                    1
                ])}
          let output_indices = ${Y.offsetToIndices(`workgroup_index * ${v}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${E} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${$};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${$}; a_offset += ${w})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${F.getByIndices(`${F.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${F.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${E} + local_id.x;
            ${H ? `
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${H.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${J}((zero_point_word) & 0xFu);` : `
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${J}(8);`}
            let scale = ${B.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${Z.getByIndices(`${Z.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize / f};
            for (var i: u32 = 0; i < ${y}; i++) {
              ${pe()}
              let b_value = ${y === 1 ? "b_data" : "b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${J}>(${Array.from({
                    length: 4
                }, (D, V)=>`${J}(b_value_lower[${V}]), ${J}(b_value_upper[${V}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${J}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({
                    length: 2
                }, (D, V)=>`${`dot(a_data${V}, b_dequantized_values[${V}])`}`).join(" + ")};
              word_offset += ${8 / f};
            }
            workgroupBarrier();
          }

          if (local_idx < ${v}) {
            var output_value: ${Y.type.value} = ${Y.type.value}(0);
            for (var b = 0u; b < ${T}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${Y.setByIndices(`${Y.type.indices}(batch, row, col + local_idx)`, "output_value")}
            }
          }
        }`;
            }, "N");
            return {
                name: "BlockwiseMatMulNBits32",
                shaderCache: {
                    hint: `${t.blockSize};${f};${y};${T};${v}`,
                    inputDependencies: Array(e.length).fill("rank")
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: _,
                                dataType: m
                            }
                        ],
                        dispatchGroup: {
                            x: k
                        },
                        programUniforms: z
                    }), "getRunData"),
                getShaderSource: P
            };
        }, "Zg"), Ih = o((e, t)=>{
            Rl(e.inputs, t), t.blockSize === 32 && e.adapterInfo.isVendor("intel") && e.adapterInfo.isArchitecture("gen-12lp") ? e.compute(Nl(e.inputs, t)) : e.compute(Bl(e.inputs, t));
        }, "Wl"), Eh = o((e)=>fe(e), "Gl");
    }), Ml, Dl, Ul, Pl, ql, Wl, Ll, Vl, zh, Ay = q(()=>{
        ee(), ie(), ae(), Ml = o((e)=>{
            if (!e || e.length < 1) throw new Error("Too few inputs");
            if (e[0].dataType !== 1 && e[0].dataType !== 10) throw new Error("Input type must be float or float16.");
            if (e.length >= 2) {
                let t = e[0].dims.length * 2 === e[1].dims[0];
                if (e.length === 4 && (t = e[3].dims[0] * 2 === e[1].dims[0]), !t) throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].");
            }
        }, "Qg"), Dl = o((e, t, r)=>{
            let i = "";
            for(let a = t - 1; a >= 0; --a)i += `
            k = i32(${e.indicesGet("indices", a)}) - ${K("uniforms.pads", a, r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${K("uniforms.x_shape", a, t)})) {
              break;
            }
            offset += k * i32(${K("uniforms.x_strides", a, t)});
        `;
            return `
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `;
        }, "Yg"), Ul = o((e, t, r)=>{
            let i = "";
            for(let a = t - 1; a >= 0; --a)i += `
                k = i32(${e.indicesGet("indices", a)}) - ${K("uniforms.pads", a, r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${K("uniforms.x_shape", a, t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${K("uniforms.x_shape", a, t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${K("uniforms.x_strides", a, t)});
            `;
            return `
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `;
        }, "Xg"), Pl = o((e, t, r)=>{
            let i = "";
            for(let a = t - 1; a >= 0; --a)i += `
                k = i32(${e.indicesGet("indices", a)}) - ${K("uniforms.pads", a, r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${K("uniforms.x_shape", a, t)})) {
                  k = i32(${K("uniforms.x_shape", a, t)}) - 1;
                }
                offset += k * i32(${K("uniforms.x_strides", a, t)});
            `;
            return `
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `;
        }, "Jg"), ql = o((e, t, r)=>{
            let i = "";
            for(let a = t - 1; a >= 0; --a)i += `
                k = i32(${e.indicesGet("indices", a)}) - ${K("uniforms.pads", a, r)};
                if (k < 0)  {
                  k += i32(${K("uniforms.x_shape", a, t)}]);
                }
                if (k >= i32(${K("uniforms.x_shape", a, t)})) {
                  k -= i32(${K("uniforms.x_shape", a, t)});
                }
                offset += k * i32(${K("uniforms.x_strides", a, t)});
            `;
            return `
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `;
        }, "ey"), Wl = o((e, t, r)=>{
            switch(r.mode){
                case 0:
                    return Dl(e, t, r.pads.length);
                case 1:
                    return Ul(e, t, r.pads.length);
                case 2:
                    return Pl(e, t, r.pads.length);
                case 3:
                    return ql(e, t, r.pads.length);
                default:
                    throw new Error("Invalid mode");
            }
        }, "ty"), Ll = o((e, t)=>{
            let r = R.padShape(e[0].dims.slice(), t.pads), i = e[0].dims, a = R.size(r), n = [
                {
                    type: 12,
                    data: a
                },
                {
                    type: 6,
                    data: t.pads
                }
            ], s = e.length >= 3 && e[2].data;
            t.mode === 0 && n.push({
                type: s ? e[2].dataType : 1,
                data: t.value
            }), n.push(...Q(e[0].dims, r));
            let l = [
                "rank"
            ], d = o((c)=>{
                let m = j("output", e[0].dataType, r.length), f = M("x", e[0].dataType, i.length), y = f.type.value, _ = Wl(m, i.length, t), w = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "pads",
                        type: "i32",
                        length: t.pads.length
                    }
                ];
                return t.mode === 0 && w.push({
                    name: "constant_value",
                    type: s ? y : "f32"
                }), `
            ${c.registerUniforms(w).declareVariables(f, m)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${m.offsetToIndices("global_idx")};

            var value = ${y}(0);
            ${_}
            output[global_idx] = value;
        }`;
            }, "d");
            return {
                name: "Pad",
                shaderCache: {
                    hint: `${t.mode}${s}`,
                    inputDependencies: l
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: r,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(R.size(r) / 64)
                        },
                        programUniforms: n
                    }), "getRunData"),
                getShaderSource: d
            };
        }, "ry"), Vl = o((e, t)=>{
            if (e.length > 1) {
                let r = e[1].getBigInt64Array(), i = e.length >= 3 && e[2].data ? e[2].dataType === 10 ? e[2].getUint16Array()[0] : e[2].getFloat32Array()[0] : 0, a = e[0].dims.length, n = new Int32Array(2 * a).fill(0);
                if (e.length >= 4) {
                    let l = e[3].getBigInt64Array();
                    for(let d = 0; d < l.length; d++)n[Number(l[d])] = Number(r[d]), n[Number(l[d]) + a] = Number(r[d + l.length]);
                } else r.forEach((l, d)=>n[Number(d)] = Number(l));
                let s = [];
                return n.forEach((l)=>s.push(l)), {
                    mode: t.mode,
                    value: i,
                    pads: s
                };
            } else return t;
        }, "ny"), zh = o((e, t)=>{
            Ml(e.inputs);
            let r = Vl(e.inputs, t);
            e.compute(Ll(e.inputs, r), {
                inputs: [
                    0
                ]
            });
        }, "Fl");
    }), er, Xi, Ji, ea, ta, Gl, Hl, ra, ia, Ch, Ah, aa, Oh, Rh, na, Bh, Nh, Mh, Dh, Oy = q(()=>{
        qe(), ee(), ie(), ae(), er = o((e)=>{
            if (ye.webgpu.validateInputContent && (!e || e.length !== 1)) throw new Error("Pool ops requires 1 input.");
        }, "cn"), Xi = o((e, t, r)=>{
            let i = t.format === "NHWC", a = e.dims.slice();
            i && a.splice(1, 0, a.pop());
            let n = Object.hasOwnProperty.call(t, "dilations"), s = t.kernelShape.slice(), l = t.strides.slice(), d = n ? t.dilations.slice() : [], c = t.pads.slice();
            Lr.adjustPoolAttributes(r, a, s, l, d, c);
            let m = Lr.computePoolOutputShape(r, a, l, d, s, c, t.autoPad), f = Object.assign({}, t);
            n ? Object.assign(f, {
                kernelShape: s,
                strides: l,
                pads: c,
                dilations: d,
                cacheKey: t.cacheKey
            }) : Object.assign(f, {
                kernelShape: s,
                strides: l,
                pads: c,
                cacheKey: t.cacheKey
            });
            let y = m.slice();
            return y.push(y.splice(1, 1)[0]), [
                f,
                i ? y : m
            ];
        }, "Kl"), Ji = o((e, t)=>{
            let r = t.format === "NHWC", i = R.size(e), a = R.size(t.kernelShape), n = [
                {
                    type: 12,
                    data: i
                },
                {
                    type: 12,
                    data: a
                }
            ], s = [
                {
                    name: "outputSize",
                    type: "u32"
                },
                {
                    name: "kernelSize",
                    type: "u32"
                }
            ];
            if (t.kernelShape.length <= 2) {
                let l = t.kernelShape[t.kernelShape.length - 1], d = t.strides[t.strides.length - 1], c = t.pads[t.pads.length / 2 - 1], m = t.pads[t.pads.length - 1], f = !!(c + m);
                n.push({
                    type: 12,
                    data: l
                }, {
                    type: 12,
                    data: d
                }, {
                    type: 12,
                    data: c
                }, {
                    type: 12,
                    data: m
                }), s.push({
                    name: "kw",
                    type: "u32"
                }, {
                    name: "sw",
                    type: "u32"
                }, {
                    name: "pwStart",
                    type: "u32"
                }, {
                    name: "pwEnd",
                    type: "u32"
                });
                let y = !1;
                if (t.kernelShape.length === 2) {
                    let _ = t.kernelShape[t.kernelShape.length - 2], w = t.strides[t.strides.length - 2], v = t.pads[t.pads.length / 2 - 2], T = t.pads[t.pads.length - 2];
                    y = !!(v + T), n.push({
                        type: 12,
                        data: _
                    }, {
                        type: 12,
                        data: w
                    }, {
                        type: 12,
                        data: v
                    }, {
                        type: 12,
                        data: T
                    }), s.push({
                        name: "kh",
                        type: "u32"
                    }, {
                        name: "sh",
                        type: "u32"
                    }, {
                        name: "phStart",
                        type: "u32"
                    }, {
                        name: "phEnd",
                        type: "u32"
                    });
                }
                return [
                    n,
                    s,
                    !0,
                    f,
                    y
                ];
            } else {
                if (r) throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");
                let l = R.computeStrides(t.kernelShape);
                n.push({
                    type: 12,
                    data: l
                }, {
                    type: 12,
                    data: t.pads
                }, {
                    type: 12,
                    data: t.strides
                }), s.push({
                    name: "kernelStrides",
                    type: "u32",
                    length: l.length
                }, {
                    name: "pads",
                    type: "u32",
                    length: t.pads.length
                }, {
                    name: "strides",
                    type: "u32",
                    length: t.strides.length
                });
                let d = t.pads.reduce((c, m)=>c + m);
                return [
                    n,
                    s,
                    !!d,
                    !1,
                    !1
                ];
            }
        }, "jl"), ea = o((e, t, r, i, a, n, s, l, d, c, m, f)=>{
            let y = a.format === "NHWC", _ = t.type.value, w = j("output", t.type.tensor, i);
            if (a.kernelShape.length <= 2) {
                let v = "", T = "", x = "", $ = r - (y ? 2 : 1);
                if (m ? v = `
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${$}] < 0 || xIndices[${$}]
                      >= uniforms.x_shape[${$}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }` : v = `
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${$}] = indices[${$}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`, a.kernelShape.length === 2) {
                    let E = r - (y ? 3 : 2);
                    f ? T = `
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${E}] = indices[${E}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${E}] < 0 || xIndices[${E}] >= uniforms.x_shape[${E}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              ` : T = `
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${E}] = indices[${E}] * uniforms.sh - uniforms.phStart + j;
                `, x = `
              }
            `;
                }
                return `
            ${e.registerUniforms(d).declareVariables(t, w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var value = ${_}(${l});
              var pad = 0;
              ${T}
              ${v}
              ${x}
              ${s}

              output[global_idx] = value;
            }`;
            } else {
                if (y) throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");
                let v = a.kernelShape.length, T = a.pads.length, x = "";
                return c ? x = `
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }` : x = `
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `, `
            ${e.registerUniforms(d).declareVariables(t, w)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${w.offsetToIndices("global_idx")};
              var xIndices = ${w.offsetToIndices("global_idx")};

              var offsets: array<u32, ${v}>;

              var value = ${_}(${l});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${v - 1}u; j++) {
                  offsets[j] = offset / ${K("uniforms.kernelStrides", "j", v)};
                  offset -= offsets[j] * ${K("uniforms.kernelStrides", "j", v)};
                }
                offsets[${v - 1}] = offset;

                isPad = false;
                for (var j = ${r - v}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${K("uniforms.strides", `j - ${r - v}u`, v)}
                    + offsets[j - ${r - v}u] - ${K("uniforms.pads", "j - 2u", T)};
                  ${x}
              }
              ${s}

              output[global_idx] = value;
            }`;
            }
        }, "Zl"), ta = o((e)=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`, "Ql"), Gl = o((e)=>`${ta(e)};${e.countIncludePad}`, "oy"), Hl = o((e)=>`${ta(e)};${e.storageOrder};${e.dilations}`, "iy"), ra = o((e)=>({
                format: e.format,
                autoPad: [
                    "NOTSET",
                    "VALID",
                    "SAME_UPPER",
                    "SAME_LOWER"
                ][e.auto_pad],
                ceilMode: e.ceil_mode,
                kernelShape: e.kernel_shape,
                strides: e.strides,
                pads: e.pads
            }), "Yl"), ia = o((e, t, r, i)=>{
            let [a, n] = Xi(t, i, r), s = M("x", t.dataType, t.dims.length), l = s.type.value, d = "value += x_val;", c = "";
            a.countIncludePad ? c += `value /= ${l}(uniforms.kernelSize);` : c += `value /= ${l}(i32(uniforms.kernelSize) - pad);`;
            let [m, f, y, _, w] = Ji(n, a);
            m.push(...Q(t.dims, n));
            let v = [
                "rank"
            ];
            return {
                name: e,
                shaderCache: {
                    hint: `${i.cacheKey};${y};${_};${w}`,
                    inputDependencies: v
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n,
                                dataType: t.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(R.size(n) / 64)
                        },
                        programUniforms: m
                    }), "getRunData"),
                getShaderSource: o((T)=>ea(T, s, t.dims.length, n.length, a, d, c, 0, f, y, _, w), "getShaderSource")
            };
        }, "Xl"), Ch = o((e)=>{
            let t = e.count_include_pad !== 0, r = ra(e);
            if (r.ceilMode !== 0) throw new Error("using ceil() in shape computation is not yet supported for AveragePool");
            let i = {
                countIncludePad: t,
                ...r,
                cacheKey: ""
            };
            return {
                ...i,
                cacheKey: Gl(i)
            };
        }, "Jl"), Ah = o((e, t)=>{
            er(e.inputs), e.compute(ia("AveragePool", e.inputs[0], !1, t));
        }, "ec"), aa = {
            autoPad: "",
            ceilMode: 0,
            countIncludePad: !1,
            kernelShape: [],
            strides: [],
            pads: [],
            storageOrder: 0,
            dilations: []
        }, Oh = o((e)=>{
            let t = e.format;
            return {
                format: t,
                ...aa,
                cacheKey: t
            };
        }, "rc"), Rh = o((e, t)=>{
            er(e.inputs), e.compute(ia("GlobalAveragePool", e.inputs[0], !0, t));
        }, "nc"), na = o((e, t, r, i)=>{
            let [a, n] = Xi(t, i, r), s = `
      value = max(x_val, value);
    `, l = "", d = M("x", t.dataType, t.dims.length), c = [
                "rank"
            ], [m, f, y, _, w] = Ji(n, a);
            return m.push(...Q(t.dims, n)), {
                name: e,
                shaderCache: {
                    hint: `${i.cacheKey};${y};${_};${w}`,
                    inputDependencies: c
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n,
                                dataType: t.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(R.size(n) / 64)
                        },
                        programUniforms: m
                    }), "getRunData"),
                getShaderSource: o((v)=>ea(v, d, t.dims.length, n.length, a, s, l, t.dataType === 10 ? -65504 : -1e5, f, y, _, w), "getShaderSource")
            };
        }, "oc"), Bh = o((e, t)=>{
            er(e.inputs), e.compute(na("MaxPool", e.inputs[0], !1, t));
        }, "ic"), Nh = o((e)=>{
            let t = e.storage_order, r = e.dilations, i = ra(e);
            if (t !== 0) throw new Error("column major storage order is not yet supported for MaxPool");
            if (i.ceilMode !== 0) throw new Error("using ceil() in shape computation is not yet supported for MaxPool");
            let a = {
                storageOrder: t,
                dilations: r,
                ...i,
                cacheKey: ""
            };
            return {
                ...a,
                cacheKey: Hl(a)
            };
        }, "ac"), Mh = o((e)=>{
            let t = e.format;
            return {
                format: t,
                ...aa,
                cacheKey: t
            };
        }, "sc"), Dh = o((e, t)=>{
            er(e.inputs), e.compute(na("GlobalMaxPool", e.inputs[0], !0, t));
        }, "uc");
    }), Fl, jl, Uh, Ph, Ry = q(()=>{
        ee(), ie(), xe(), ae(), Fl = o((e, t)=>{
            if (e.length < 2 || e.length > 3) throw new Error("DequantizeLinear requires 2 or 3 inputs.");
            if (e.length === 3 && e[1].dims === e[2].dims) throw new Error("x-scale and x-zero-point must have the same shape.");
            if (e.length === 3 && e[0].dataType !== e[2].dataType) throw new Error("x and x-zero-point must have the same data type.");
            if (e[0].dataType === 6 && e.length > 2) throw new Error("In the case of dequantizing int32 there is no zero point.");
            if (e[1].dims.length !== 0 && e[1].dims.length !== 1 && e[1].dims.length !== e[0].dims.length) throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");
            if (e.length > 2) {
                if (e[0].dataType !== e[2].dataType) throw new Error("x and x-zero-point must have the same data type.");
                if (e[1].dims.length !== e[2].dims.length) throw new Error("scale and zero-point inputs must have the same rank.");
                if (!e[1].dims.map((r, i)=>r === e[2].dims[i]).reduce((r, i)=>r && i, !0)) throw new Error("scale and zero-point inputs must have the same shape.");
            }
            if (t.blockSize > 0) {
                if (e[1].dims.length === 0 || e[1].dims.length === 1 && e[1].dims[0] === 1) throw new Error("blockSize must be set only for block quantization.");
                if (!e[1].dims.map((a, n)=>n === t.axis || a === e[0].dims[n]).reduce((a, n)=>a && n, !0)) throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");
                if (e[1].dims.length !== e[0].dims.length) throw new Error("For block qunatization the scale input rank must be the same as the x rank.");
                let r = e[0].dims[t.axis], i = e[1].dims[t.axis];
                if (t.blockSize < Math.ceil(r / i) || t.blockSize > Math.ceil(r / (i - 1) - 1)) throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].");
            }
        }, "sy"), jl = o((e, t)=>{
            let r = R.normalizeAxis(t.axis, e[0].dims.length), i = e[0].dataType, a = i === 3, n = e[0].dims, s = e[1].dataType, l = R.size(n), d = i === 3 || i === 2, c = d ? [
                Math.ceil(R.size(e[0].dims) / 4)
            ] : e[0].dims, m = e[1].dims, f = e.length > 2 ? e[2] : void 0, y = f ? d ? [
                Math.ceil(R.size(f.dims) / 4)
            ] : f.dims : void 0, _ = m.length === 0 || m.length === 1 && m[0] === 1, w = _ === !1 && m.length === 1, v = ve(l), T = _ && (!d || v === 4), x = T ? v : 1, $ = T && !d ? v : 1, E = M("input", d ? 12 : i, c.length, $), k = M("scale", s, m.length), z = f ? M("zero_point", d ? 12 : i, y.length) : void 0, A = j("output", s, n.length, x), O = [
                E,
                k
            ];
            z && O.push(z);
            let S = [
                c,
                m
            ];
            f && S.push(y);
            let P = [
                {
                    type: 12,
                    data: l / x
                },
                {
                    type: 12,
                    data: r
                },
                {
                    type: 12,
                    data: t.blockSize
                },
                ...Q(...S, n)
            ], W = o((X)=>{
                let F = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "axis",
                        type: "u32"
                    },
                    {
                        name: "block_size",
                        type: "u32"
                    }
                ];
                return `
      ${X.registerUniforms(F).declareVariables(...O, A)}
      ${X.mainStart()}
          ${X.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${A.offsetToIndices("global_idx")};

          // Set input x
          ${d ? `
            let input = ${E.getByOffset("global_idx / 4")};
            let x_vec = ${a ? "unpack4xI8(input)" : "unpack4xU8(input)"};
            let x_value = ${x === 1 ? "x_vec[global_idx % 4]" : "x_vec"};` : `let x_value = ${E.getByOffset("global_idx")};`};

          // Set scale input
          ${_ ? `let scale_value= ${k.getByOffset("0")}` : w ? `
            let scale_index = ${A.indicesGet("output_indices", "uniforms.axis")};
            let scale_value= ${k.getByOffset("scale_index")};` : `
            var scale_indices: ${k.type.indices} = output_indices;
            let index = ${k.indicesGet("scale_indices", "uniforms.axis")} / uniforms.block_size;
            ${k.indicesSet("scale_indices", "uniforms.axis", "index")};
            let scale_value= ${k.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${z ? _ ? d ? `
                let zero_point_input = ${z.getByOffset("0")};
                let zero_point_vec =  ${a ? "unpack4xI8(zero_point_input)" : "unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]` : `let zero_point_value = ${z.getByOffset("0")}` : w ? d ? `
                let zero_point_index = ${A.indicesGet("output_indices", "uniforms.axis")};
                let zero_point_input = ${z.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a ? "unpack4xI8(zero_point_input)" : "unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]` : `
                let zero_point_index = ${A.indicesGet("output_indices", "uniforms.axis")};
                let zero_point_value = ${z.getByOffset("zero_point_index")};` : d ? `
                let zero_point_offset = ${k.indicesToOffset("scale_indices")};
                let zero_point_input = ${z.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a ? "unpack4xI8(zero_point_input)" : "unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];` : `let zero_point_value = ${z.getByIndices("scale_indices")};` : `let zero_point_value = ${d ? a ? "i32" : "u32" : E.type.value}(0);`};
      // Compute and write output
      ${A.setByOffset("global_idx", `${A.type.value}(x_value - zero_point_value) * scale_value`)};
      }`;
            }, "N");
            return {
                name: "DequantizeLinear",
                shaderCache: {
                    hint: t.cacheKey,
                    inputDependencies: z ? [
                        "rank",
                        "rank",
                        "rank"
                    ] : [
                        "rank",
                        "rank"
                    ]
                },
                getShaderSource: W,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n,
                                dataType: s
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(l / x / 64),
                            y: 1,
                            z: 1
                        },
                        programUniforms: P
                    }), "getRunData")
            };
        }, "uy"), Uh = o((e, t)=>{
            Fl(e.inputs, t), e.compute(jl(e.inputs, t));
        }, "lc"), Ph = o((e)=>fe({
                axis: e.axis,
                blockSize: e.blockSize
            }), "cc");
    }), Kl, Ql, qh, By = q(()=>{
        qe(), ee(), ae(), Kl = o((e, t, r)=>{
            let i = e === t, a = e < t && r < 0, n = e > t && r > 0;
            if (i || a || n) throw new Error("Range these inputs' contents are invalid.");
        }, "dy"), Ql = o((e, t, r, i)=>{
            let a = Math.abs(Math.ceil((t - e) / r)), n = [
                a
            ], s = a, l = [
                {
                    type: 12,
                    data: s
                },
                {
                    type: i,
                    data: e
                },
                {
                    type: i,
                    data: r
                },
                ...Q(n)
            ], d = o((c)=>{
                let m = j("output", i, n.length), f = m.type.value, y = [
                    {
                        name: "outputSize",
                        type: "u32"
                    },
                    {
                        name: "start",
                        type: f
                    },
                    {
                        name: "delta",
                        type: f
                    }
                ];
                return `
        ${c.registerUniforms(y).declareVariables(m)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`;
            }, "d");
            return {
                name: "Range",
                shaderCache: {
                    hint: `${i}`
                },
                getShaderSource: d,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: n,
                                dataType: i
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(s / 64)
                        },
                        programUniforms: l
                    }), "getRunData")
            };
        }, "ly"), qh = o((e)=>{
            let t = 0, r = 0, i = 0;
            e.inputs[0].dataType === 6 ? (t = e.inputs[0].getInt32Array()[0], r = e.inputs[1].getInt32Array()[0], i = e.inputs[2].getInt32Array()[0]) : e.inputs[0].dataType === 1 && (t = e.inputs[0].getFloat32Array()[0], r = e.inputs[1].getFloat32Array()[0], i = e.inputs[2].getFloat32Array()[0]), ye.webgpu.validateInputContent && Kl(t, r, i), e.compute(Ql(t, r, i, e.inputs[0].dataType), {
                inputs: []
            });
        }, "mc");
    }), Zl, Yl, Wh, Lh, Ny = q(()=>{
        ee(), ie(), xe(), ae(), Zl = o((e, t, r, i)=>{
            if (e !== "none" && i !== "i32" && i !== "u32" && i !== "f32") throw new Error(`Input ${i} is not supported with reduction ${e}.`);
            let a = `{
                var oldValue = 0;
                loop {
                  let newValueF32 =`, n = `;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;
            switch(e){
                case "none":
                    return `${t}=${r};`;
                case "add":
                    return i === "i32" || i === "u32" ? `atomicAdd(&${t}, bitcast<${i}>(${r}));` : `
              ${a}bitcast<${i}>(oldValue) + (${r})${n}`;
                case "max":
                    return i === "i32" || i === "u32" ? `atomicMax(&${t}, bitcast<${i}>(${r}));` : `
                ${a}max(bitcast<f32>(oldValue), (${r}))${n}`;
                case "min":
                    return i === "i32" || i === "u32" ? `atomicMin(&${t}, bitcast<${i}>(${r}));` : `${a}min(bitcast<${i}>(oldValue), (${r}))${n}`;
                case "mul":
                    return `${a}(bitcast<${i}>(oldValue) * (${r}))${n}`;
                default:
                    throw new Error(`Reduction ${e} is not supported.`);
            }
        }, "cy"), Yl = o((e, t)=>{
            let r = e[0].dims, i = e[1].dims, a = r, n = 1, s = Math.ceil(R.sizeToDimension(i, i.length - 1) / n), l = i[i.length - 1], d = R.sizeFromDimension(r, l), c = [
                {
                    type: 12,
                    data: s
                },
                {
                    type: 12,
                    data: l
                },
                {
                    type: 12,
                    data: d
                },
                ...Q(e[1].dims, e[2].dims, a)
            ], m = o((f)=>{
                let y = M("indices", e[1].dataType, e[1].dims.length), _ = M("updates", e[2].dataType, e[2].dims.length, n), w = t.reduction !== "none" && t.reduction !== "" ? gp("output", e[0].dataType, a.length) : j("output", e[0].dataType, a.length, n);
                return `
      ${f.registerUniform("output_size", "u32").registerUniform("last_index_dimension", "u32").registerUniform("num_updates_elements", "u32").declareVariables(y, _, w)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length === 1 ? `
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;` : `
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Zl(t.reduction, "output[data_offset + i]", "value", w.type.value)}
  }

      }`;
            }, "p");
            return {
                name: "ScatterND",
                shaderCache: {
                    hint: `${t.cacheKey}_${t.reduction}`,
                    inputDependencies: [
                        "rank",
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: a,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(s / 64)
                        },
                        programUniforms: c
                    }), "getRunData"),
                getShaderSource: m
            };
        }, "py"), Wh = o((e)=>fe({
                reduction: e.reduction
            }), "hc"), Lh = o((e, t)=>{
            e.compute(Yl(e.inputs, t), {
                inputs: [
                    e.inputs[1],
                    e.inputs[2]
                ],
                outputs: []
            });
        }, "gc");
    }), Xl, Jl, ed, sa, td, rd, id, ad, nd, sd, od, ud, oa, ld, dd, pd, cd, hd, Vh, Gh, My = q(()=>{
        ee(), ie(), xe(), ae(), Xl = o((e, t)=>{
            if (e.every((r)=>r > 0 || (()=>{
                    throw new Error("Resize requires scales input values to be positive");
                })), e.length > 0) {
                if (t.mode === "linear") {
                    if (!(e.length === 2 || e.length === 3 || e.length === 4 && e[0] === 1 && e[1] === 1 || e.length === 4 && e[0] === 1 && e[3] === 1 || e.length === 5 && e[0] === 1 && e[1] === 1)) throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`);
                } else if (t.mode === "cubic" && !(e.length === 2 || e.length === 4 && e[0] === 1 && e[1] === 1 || e.length === 4 && e[0] === 1 && e[3] === 1)) throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode");
            }
        }, "my"), Jl = o((e, t, r)=>{
            t.every((a)=>a >= 0 && a < r || (()=>{
                    throw new Error("Resize requires axes input values to be positive and less than rank");
                }));
            let i = new Array(r).fill(1);
            return t.forEach((a, n)=>i[a] = e[n]), i;
        }, "fy"), ed = o((e, t, r, i, a, n)=>{
            let [s, l, d] = r > 10 ? [
                1,
                2,
                3
            ] : [
                -1,
                e.length > 1 ? 1 : -1,
                -1
            ], c = e[0].dims.length;
            if (s > 0 && e.length > s && e[s].dims.length > 0) e[s].getFloat32Array().forEach((m)=>n.push(m));
            else if (t.coordinateTransformMode === "tf_crop_and_resize") throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");
            if (l > 0 && e.length > l && e[l].dims.length === 1 && e[l].dims[0] > 0) {
                if (e[l].getFloat32Array().forEach((m)=>i.push(m)), i.length !== 0 && i.length !== c && r >= 18 && i.length !== t.axes.length) throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");
                Xl(i, t), t.axes.length > 0 && Jl(i, t.axes, c).forEach((m, f)=>i[f] = m);
            }
            if (d > 0 && e.length > d && e[d].dims.length === 1 && e[d].dims[0] > 0 && (e[d].getBigInt64Array().forEach((m)=>a.push(Number(m))), a.length !== 0 && a.length !== c && r >= 18 && a.length !== t.axes.length)) throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");
            if (t.axes.length > 0) {
                if (i.length !== 0 && i.length !== t.axes.length) throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');
                if (a.length !== 0 && a.length !== t.axes.length) throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified');
            }
            if (typeof i < "u" && typeof a < "u" && i.length > 0 && a.length > c) throw new Error("Resize requires only of scales or sizes to be specified");
        }, "hy"), sa = o((e, t, r, i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${r}));
  let fract = ${i}(big % (${r})) / ${i}(${r});
  return whole + fract;
`, "bc"), td = o((e, t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { ` + (()=>{
                switch(e){
                    case "asymmetric":
                        return `
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${sa("xResized", "lengthOriginal", "lengthResized", t)}
          }
        `;
                    case "pytorch_half_pixel":
                        return `if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;
                    case "tf_half_pixel_for_nn":
                        return `return (${t}(xResized) + 0.5) / ${t}(xScale);`;
                    case "align_corners":
                        return `if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${sa("xResized", "lengthOriginal - 1", "lengthResized - 1", t)}
                  }`;
                    case "tf_crop_and_resize":
                        return `if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;
                    case "half_pixel_symmetric":
                        return `const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;
                    case "half_pixel":
                        return `return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;
                    default:
                        throw new Error(`Coordinate transform mode ${e} is not supported`);
                }
            })() + "}", "gy"), rd = o((e, t, r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {` + (()=>{
                switch(e){
                    case "round_prefer_ceil":
                        return "if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";
                    case "floor":
                        return "return floor(xOriginal);";
                    case "ceil":
                        return "return ceil(xOriginal);";
                    case "round_prefer_floor":
                        return "if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";
                    default:
                        if (t < 11) return "if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";
                        throw new Error(`Nearest mode ${e} is not supported`);
                }
            })() + "}", "yy"), id = o((e, t, r)=>{
            let i = new Array(r).fill(0).concat(new Array(r).fill(1)), a = e.length === 0 ? i : e.slice();
            return t.length > 0 ? (t.forEach((n, s)=>{
                i[n] = a[s], i[s + r] = a[t.length + s];
            }), i) : a;
        }, "by"), ad = o((e, t, r, i)=>{
            let a = [];
            if (r.length > 0) if (i.length > 0) {
                if (e.forEach((n)=>a.push(n)), Math.max(...i) > e.length) throw new Error("axes is out of bound");
                i.forEach((n, s)=>a[n] = r[s]);
            } else r.forEach((n)=>a.push(n));
            else {
                if (t.length === 0) throw new Error("Resize requires either scales or sizes.");
                a = e.map((n, s)=>Math.round(n * t[s]));
            }
            return a;
        }, "wy"), nd = o((e, t, r)=>{
            let i = (()=>{
                switch(r.keepAspectRatioPolicy){
                    case "not_larger":
                        return r.axes.length > 0 ? Math.min(...r.axes.map((n)=>t[n]), Number.MAX_VALUE) : Math.min(...t, Number.MAX_VALUE);
                    case "not_smaller":
                        return r.axes.length > 0 ? Math.max(...r.axes.map((n)=>t[n]), Number.MIN_VALUE) : Math.max(...t, Number.MIN_VALUE);
                    default:
                        throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`);
                }
            })();
            t.fill(1, 0, t.length);
            let a = e.slice();
            return r.axes.length > 0 ? (r.axes.forEach((n)=>t[n] = i), r.axes.forEach((n)=>a[n] = Math.round(e[n] * t[n]))) : (t.fill(i, 0, t.length), a.forEach((n, s)=>a[s] = Math.round(n * t[s]))), a;
        }, "_y"), sd = o((e, t, r, i, a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices", "i")};
        var scale = ${K("uniforms.scales", "i", i)};
        var roi_low = ${K("uniforms.roi", "i", a)};
        var roi_hi = ${K("uniforms.roi", `i + ${t.length}`, a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${K("uniforms.input_shape", "i", t.length)};
          var output_shape_i = ${K("uniforms.output_shape", "i", r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`, "vy"), od = o((e, t, r, i, a, n, s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices", "i")};
        var input_index: u32;
        var scale = ${K("uniforms.scales", "i", a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${K("uniforms.roi", "i", n)};
          var roi_hi = ${K("uniforms.roi", `i + ${r.length}`, n)};
          var input_shape_i = ${K("uniforms.input_shape", "i", r.length)};
          var output_shape_i = ${K("uniforms.output_shape", "i", i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices", "i", "input_index")}
      }
      return input_indices;
    }`, "$y"), ud = o((e, t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices", "i")};
        if (input_index < 0 || input_index >= ${K("uniforms.input_shape", "i", t.length)}) {
          return false;
        }
      }
      return true;
    }`, "xy"), oa = o((e, t, r, i)=>e.rank > i ? `
    ${e.indicesSet("input_indices", t, "channel")};
    ${e.indicesSet("input_indices", r, "batch")};
` : "", "wc"), ld = o((e, t, r, i, a)=>{
            let [n, s, l, d] = r.length === 2 ? [
                -1,
                0,
                1,
                -1
            ] : [
                0,
                2,
                3,
                1
            ], c = e.type.value;
            return `
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices", s, `max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices", l, `max(0, min(col, ${r[l]} - 1))`)};
      ${oa(e, d, n, 2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${l}];
      ${i ? `if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[l]} - 1)) {
        return ${a};
      }` : ""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[l]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length > 2 ? `u32(originalIndices[${d}])` : "0"};
      var batch: u32 =  ${r.length > 2 ? `u32(originalIndices[${n}])` : "0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`;
        }, "Sy"), dd = o((e, t, r, i, a, n, s, l, d, c)=>{
            let m = r.length === 2, [f, y] = m ? [
                0,
                1
            ] : [
                2,
                3
            ], _ = e.type.value, w = o((v)=>{
                let T = v === f ? "row" : "col";
                return `
      fn ${T}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices", v)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[v]},
        ${i[v]}, ${r[v]}, ${n[v]}, ${n[v]} + ${r.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${l} && (originalIdx < 0 || originalIdx > (${r[v]} - 1))) {
          return ${d};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${T}: ${_} = originalIdx + ${_}(i);
          if (${T} < 0 || ${T} >= ${r[v]}) {
            ${c ? `coefs[i + 1] = 0.0;
                        continue;` : l ? `return ${d};` : `${T} = max(0, min(${T}, ${r[v]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy", v, `u32(${T})`)};
          data[i + 1] = ${v === f ? e.getByIndices("input_indices_copy") : "rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`;
            }, "w");
            return `
    ${w(f)};
    ${w(y)};
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `;
        }, "Ty"), pd = o((e, t, r, i, a)=>{
            let [n, s, l, d, c] = r.length === 3 ? [
                -1,
                0,
                1,
                2,
                -1
            ] : [
                0,
                2,
                3,
                4,
                1
            ], m = e.type.value;
            return `
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${m} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices", s, `max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices", l, `max(0, min(height, ${r[l]} - 1))`)};
      ${e.indicesSet("input_indices", d, `max(0, min(width, ${r[d]} - 1))`)};
      ${oa(e, c, n, 3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${m} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${m} = originalIndices[${s}];
      var height:${m} = originalIndices[${l}];
      var width:${m} = originalIndices[${d}];
      ${i ? `if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[l]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${a};
        }` : ""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[l]} - 1));
      width = max(0, min(width, ${r[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length > 3 ? `u32(originalIndices[${c}])` : "0"};
      var batch: u32 =  ${r.length > 3 ? `u32(originalIndices[${n}])` : "0"};

      var x111: ${m} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${m} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${m} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${m} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${m} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${m} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${m} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${m} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${m} = abs(depth - ${m}(depth1));
      var dx2: ${m} = abs(${m}(depth2) - depth);
      var dy1: ${m} = abs(height - ${m}(height1));
      var dy2: ${m} = abs(${m}(height2) - height);
      var dz1: ${m} = abs(width - ${m}(width1));
      var dz2: ${m} = abs(${m}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`;
        }, "Iy"), cd = o((e, t, r, i, a, n)=>{
            let s = e.dims, l = id(n, t.axes, s.length), d = ad(s, i, a, t.axes), c = i.slice();
            i.length === 0 && (c = s.map(($, E)=>$ === 0 ? 1 : d[E] / $), t.keepAspectRatioPolicy !== "stretch" && (d = nd(s, c, t)));
            let m = j("output", e.dataType, d.length), f = M("input", e.dataType, s.length), y = R.size(d), _ = s.length === d.length && s.every(($, E)=>$ === d[E]), w = t.coordinateTransformMode === "tf_crop_and_resize", v = t.extrapolationValue, T = f.type.value, x = o(($)=>`
      ${_ ? "" : `
      ${td(t.coordinateTransformMode, T)};
      ${(()=>{
                    switch(t.mode){
                        case "nearest":
                            return `
              ${ud(f, s)};
              ${rd(t.nearestMode, r, T)};
              ${od(f, m, s, d, c.length, l.length, w)};
              `;
                        case "linear":
                            return `
              ${sd(m, s, d, c.length, l.length)};
              ${(()=>{
                                if (s.length === 2 || s.length === 4) return `${ld(f, m, s, w, v)}`;
                                if (s.length === 3 || s.length === 5) return `${pd(f, m, s, w, v)}`;
                                throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.");
                            })()};
            `;
                        case "cubic":
                            return `
            ${(()=>{
                                if (s.length === 2 || s.length === 4) return `${dd(f, m, s, d, c, l, t.cubicCoeffA, w, t.extrapolationValue, t.excludeOutside)}`;
                                throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.");
                            })()};
            `;
                        default:
                            throw Error("Invalid resize mode");
                    }
                })()};
      `}
      ${$.registerUniform("output_size", "u32").registerUniform("scales", "f32", c.length).registerUniform("roi", "f32", l.length).declareVariables(f, m)}
      ${$.mainStart()}
        ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${_ ? "output[global_idx] = input[global_idx];" : `
        let output_indices = ${m.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{
                    switch(t.mode){
                        case "nearest":
                            return `input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;
                        case "linear":
                            return `output[global_idx] = ${s.length === 2 || s.length === 4 ? "bilinearInterpolation" : "trilinearInterpolation"}(output_indices);`;
                        case "cubic":
                            return "output[global_idx] = bicubicInterpolation(output_indices);";
                        default:
                            throw Error(`Unsupported resize mode: ${t.mode}`);
                    }
                })()};
`}
      }`, "x");
            return {
                name: "Resize",
                shaderCache: {
                    hint: `${t.cacheKey}|${r}|${c.length > 0 ? t.mode === "cubic" ? c : c.length : ""}|${a.length > 0 ? a : ""}|${l.length > 0 ? l : ""}|${_}|${t.mode === "nearest" ? s.length : s}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getShaderSource: x,
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: d,
                                dataType: e.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(y / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: y
                            },
                            {
                                type: 1,
                                data: c
                            },
                            {
                                type: 1,
                                data: l
                            },
                            ...Q(s, d)
                        ]
                    }), "getRunData")
            };
        }, "Cy"), hd = o((e)=>{
            let t = e.customDataBuffer;
            return new Uint32Array(t, t.byteOffset, 1)[0];
        }, "Ay"), Vh = o((e, t)=>{
            let r = [], i = [], a = [], n = hd(e);
            if (t.antialias !== 0) throw Error("Only default value (0) for Antialias attribute is supported");
            ed(e.inputs, t, n, r, i, a), e.compute(cd(e.inputs[0], t, n, r, i, a), {
                inputs: [
                    0
                ]
            });
        }, "_c"), Gh = o((e)=>{
            let t = e.antialias, r = e.axes, i = e.coordinateTransformMode, a = e.cubicCoeffA, n = e.excludeOutside !== 0, s = e.extrapolationValue, l = e.keepAspectRatioPolicy, d = e.mode, c = e.nearestMode === "" ? "simple" : e.nearestMode;
            return fe({
                antialias: t,
                axes: r,
                coordinateTransformMode: i,
                cubicCoeffA: a,
                excludeOutside: n,
                extrapolationValue: s,
                keepAspectRatioPolicy: l,
                mode: d,
                nearestMode: c
            });
        }, "vc");
    }), fd, md, Hh, Dy = q(()=>{
        ee(), ie(), ae(), fd = o((e)=>{
            if (!e || e.length < 3) throw new Error("layerNorm requires at least 3 inputs.");
            let t = e[0], r = e[1], i = e[2];
            if (t.dataType !== r.dataType || t.dataType !== i.dataType) throw new Error("All inputs must have the same data type");
            if (t.dims.length !== 3 && t.dims.length !== 2) throw new Error("Input must be 2D or 3D");
            if (r.dims.length !== 3 && r.dims.length !== 2) throw new Error("Skip must be 2D or 3D");
            let a = t.dims[t.dims.length - 1], n = t.dims[t.dims.length - 2];
            if (r.dims[r.dims.length - 1] !== a) throw new Error("Skip must have the same hidden size as input");
            if (r.dims[r.dims.length - 2] !== n) throw new Error("Skip must have the same sequence length as input");
            if (i.dims.length !== 1) throw new Error("Gamma must be 1D");
            if (i.dims[i.dims.length - 1] !== a) throw new Error("Gamma must have the same hidden size as input");
            if (e.length > 3) {
                let s = e[3];
                if (s.dims.length !== 1) throw new Error("Beta must be 1D");
                if (s.dims[s.dims.length - 1] !== a) throw new Error("Beta must have the same hidden size as input");
            }
            if (e.length > 4) {
                let s = e[4];
                if (s.dims.length !== 1) throw new Error("Bias must be 1D");
                if (s.dims[s.dims.length - 1] !== a) throw new Error("Bias must have the same hidden size as input");
            }
        }, "Ey"), md = o((e, t, r, i)=>{
            let a = t.simplified, n = e[0].dims, s = R.size(n), l = n, d = s, c = n.slice(-1)[0], m = i ? n.slice(0, -1).concat(1) : [], f = !a && e.length > 3, y = e.length > 4, _ = i && r > 1, w = i && r > 2, v = r > 3, T = 64, x = ve(c), $ = [
                {
                    type: 12,
                    data: d
                },
                {
                    type: 12,
                    data: x
                },
                {
                    type: 12,
                    data: c
                },
                {
                    type: 1,
                    data: t.epsilon
                }
            ], E = o((z)=>{
                let A = [
                    {
                        name: "output_size",
                        type: "u32"
                    },
                    {
                        name: "components",
                        type: "u32"
                    },
                    {
                        name: "hidden_size",
                        type: "u32"
                    },
                    {
                        name: "epsilon",
                        type: "f32"
                    }
                ], O = [
                    M("x", e[0].dataType, e[0].dims, x),
                    M("skip", e[1].dataType, e[1].dims, x),
                    M("gamma", e[2].dataType, e[2].dims, x)
                ];
                f && O.push(M("beta", e[3].dataType, e[3].dims, x)), y && O.push(M("bias", e[4].dataType, e[4].dims, x)), O.push(j("output", e[0].dataType, l, x)), _ && O.push(j("mean_output", 1, m)), w && O.push(j("inv_std_output", 1, m)), v && O.push(j("input_skip_bias_sum", e[0].dataType, l, x));
                let S = ke(e[0].dataType), P = ke(1, x);
                return `

      ${z.registerUniforms(A).declareVariables(...O)}
      var<workgroup> sum_shared : array<${P}, ${T}>;
      var<workgroup> sum_squared_shared : array<${P}, ${T}>;

      ${z.mainStart([
                    T,
                    1,
                    1
                ])}
        let ix = local_id.x;
        let iy = global_id.x / ${T};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${T};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${T - 1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${y ? "bias[offset1d + i]" : S + "(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${v ? "input_skip_bias_sum[offset + i] = value;" : ""}
          output[offset + i] = value;
          let f32_value = ${Pt(S, x, "value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${T};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${gt("sum", x)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${gt("square_sum", x)} / f32(uniforms.hidden_size) ${a ? "" : "- mean * mean"} + uniforms.epsilon);
        ${_ ? "mean_output[global_idx] = mean;" : ""}
        ${w ? "inv_std_output[global_idx] = inv_std_dev;" : ""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a ? "" : `- ${S}(mean)`}) *
            ${S}(inv_std_dev) * gamma[offset1d + i]
            ${f ? "+ beta[offset1d + i]" : ""};
        }
      }`;
            }, "T"), k = [
                {
                    dims: l,
                    dataType: e[0].dataType
                }
            ];
            return r > 1 && k.push({
                dims: m,
                dataType: 1
            }), r > 2 && k.push({
                dims: m,
                dataType: 1
            }), r > 3 && k.push({
                dims: n,
                dataType: e[0].dataType
            }), {
                name: "SkipLayerNormalization",
                shaderCache: {
                    hint: `${x};${_};${w};${v}`,
                    inputDependencies: e.map((z, A)=>"type")
                },
                getShaderSource: E,
                getRunData: o(()=>({
                        outputs: k,
                        dispatchGroup: {
                            x: Math.ceil(d / c)
                        },
                        programUniforms: $
                    }), "getRunData")
            };
        }, "ky"), Hh = o((e, t)=>{
            fd(e.inputs);
            let r = [
                0
            ];
            e.outputCount > 1 && r.push(-3), e.outputCount > 2 && r.push(-3), e.outputCount > 3 && r.push(3), e.compute(md(e.inputs, t, e.outputCount, !1), {
                outputs: r
            });
        }, "xc");
    }), gd, tr, yd, ua, _d, wd, Fh, jh, Uy = q(()=>{
        ee(), ie(), xe(), ae(), gd = o((e, t)=>{
            if (!e || e.length < 1) throw new Error("too few inputs");
            if (t.axes.length !== 0) {
                if (t.axes.length !== t.starts.length || t.axes.length !== t.ends.length) throw new Error("axes, starts and ends must have the same length");
            } else if (t.starts.length !== t.ends.length) throw new Error("starts and ends must have the same length");
            e.slice(1).forEach((r, i)=>{
                if (e[i + 1].dataType !== 6 && e[i + 1].dataType !== 7) throw new Error(`Input ${i} must be an array of int32 or int64`);
            });
        }, "Py"), tr = o((e, t)=>{
            let r = [];
            if (e.length > t) if (e[t].dataType === 7) e[t].getBigInt64Array().forEach((i)=>r.push(Number(i)));
            else if (e[t].dataType === 6) e[t].getInt32Array().forEach((i)=>r.push(Number(i)));
            else throw new Error(`Input ${t} must be an array of int32 or int64`);
            return r;
        }, "pn"), yd = o((e, t)=>{
            if (e.length > 1) {
                let r = tr(e, 1), i = tr(e, 2), a = tr(e, 3);
                return a.length === 0 && (a = [
                    ...Array(e[0].dims.length).keys()
                ]), fe({
                    starts: r,
                    ends: i,
                    axes: a
                });
            } else return t;
        }, "Oy"), ua = o((e, t, r, i, a)=>{
            let n = e;
            return e < 0 && (n += r[i[t]]), a[t] < 0 ? Math.max(0, Math.min(n, r[i[t]] - 1)) : Math.max(0, Math.min(n, r[i[t]]));
        }, "Tc"), _d = o((e, t, r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length - 1}; i >= 0; i--) {
            let input_shape_i = ${K("uniforms.input_shape", "i", r.length)};
            let steps_i = ${K("uniforms.steps", "i", r.length)};
            let signs_i = ${K("uniforms.signs", "i", r.length)};
            let starts_i = ${K("uniforms.starts", "i", r.length)};
            var output_index = ${t.indicesGet("output_indices", "i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices", "i", "input_index")};
          }
          return input_indices;
      }`, "zy"), wd = o((e, t)=>{
            let r = e[0].dims, i = R.size(r), a = t.axes.length > 0 ? R.normalizeAxes(t.axes, r.length) : [
                ...Array(r.length).keys()
            ], n = tr(e, 4);
            n.forEach((x)=>x !== 0 || (()=>{
                    throw new Error("step cannot be 0");
                })), n.length === 0 && (n = Array(a.length).fill(1));
            let s = t.starts.map((x, $)=>ua(x, $, r, a, n)), l = t.ends.map((x, $)=>ua(x, $, r, a, n));
            if (a.length !== s.length || a.length !== l.length) throw new Error("start, ends and axes should have the same number of elements");
            if (a.length !== r.length) for(let x = 0; x < r.length; ++x)a.includes(x) || (s.splice(x, 0, 0), l.splice(x, 0, r[x]), n.splice(x, 0, 1));
            let d = n.map((x)=>Math.sign(x));
            n.forEach((x, $, E)=>{
                if (x < 0) {
                    let k = (l[$] - s[$]) / x, z = s[$], A = z + k * n[$];
                    s[$] = A, l[$] = z, E[$] = -x;
                }
            });
            let c = r.slice(0);
            a.forEach((x, $)=>{
                c[x] = Math.ceil((l[x] - s[x]) / n[x]);
            });
            let m = {
                dims: c,
                dataType: e[0].dataType
            }, f = j("output", e[0].dataType, c.length), y = M("input", e[0].dataType, e[0].dims.length), _ = R.size(c), w = [
                {
                    name: "outputSize",
                    type: "u32"
                },
                {
                    name: "starts",
                    type: "u32",
                    length: s.length
                },
                {
                    name: "signs",
                    type: "i32",
                    length: d.length
                },
                {
                    name: "steps",
                    type: "u32",
                    length: n.length
                }
            ], v = [
                {
                    type: 12,
                    data: _
                },
                {
                    type: 12,
                    data: s
                },
                {
                    type: 6,
                    data: d
                },
                {
                    type: 12,
                    data: n
                },
                ...Q(e[0].dims, c)
            ], T = o((x)=>`
      ${x.registerUniforms(w).declareVariables(y, f)}
        ${_d(y, f, r)}
        ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx", y.getByIndices("input_indices"))}
      }`, "S");
            return {
                name: "Slice",
                shaderCache: {
                    hint: `${d.length}_${s.length}_${n.length}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getShaderSource: T,
                getRunData: o(()=>({
                        outputs: [
                            m
                        ],
                        dispatchGroup: {
                            x: Math.ceil(i / 64)
                        },
                        programUniforms: v
                    }), "getRunData")
            };
        }, "Dy"), Fh = o((e, t)=>{
            gd(e.inputs, t);
            let r = yd(e.inputs, t);
            e.compute(wd(e.inputs, r), {
                inputs: [
                    0
                ]
            });
        }, "Ic"), jh = o((e)=>{
            let t = e.starts, r = e.ends, i = e.axes;
            return fe({
                starts: t,
                ends: r,
                axes: i
            });
        }, "Cc");
    }), $d, bd, Kh, Qh, Py = q(()=>{
        ee(), ie(), xe(), yt(), ae(), $d = o((e)=>{
            if (!e || e.length !== 1) throw new Error("Softmax op requires 1 input.");
        }, "By"), bd = o((e, t)=>{
            let r = e.inputs[0], i = r.dims, a = R.size(i), n = i.length, s = R.normalizeAxis(t.axis, n), l = s < i.length - 1, d, c = [];
            l ? (c = Array.from({
                length: n
            }, (O, S)=>S), c[s] = n - 1, c[n - 1] = s, d = e.compute(Me(r, c), {
                inputs: [
                    r
                ],
                outputs: [
                    -1
                ]
            })[0]) : d = r;
            let m = d.dims, f = m[n - 1], y = a / f, _ = ve(f), w = f / _, v = 64;
            y === 1 && (v = 256);
            let T = o((O, S)=>S === 4 ? `max(max(${O}.x, ${O}.y), max(${O}.z, ${O}.w))` : S === 2 ? `max(${O}.x, ${O}.y)` : S === 3 ? `max(max(${O}.x, ${O}.y), ${O}.z)` : O, "S"), x = M("x", d.dataType, d.dims, _), $ = j("result", d.dataType, d.dims, _), E = x.type.value, k = ke(d.dataType) === "f32" ? `var threadMax = ${E}(-3.4028234663852886e+38f);` : `var threadMax = ${E}(-65504.0h);`, z = o((O)=>`
      var<workgroup> rowMaxShared : ${E};
      var<workgroup> rowSumShared : ${E};
      var<workgroup> threadShared : array<${E}, ${v}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${E} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${E}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${O.registerUniform("packedCols", "i32").declareVariables(x, $)}
      ${O.mainStart(v)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${v};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${k}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${E}(${T("threadShared[0]", _)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${E}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${E}(${gt("threadShared[0]", _)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${E}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`, "E"), A = e.compute({
                name: "Softmax",
                shaderCache: {
                    hint: `${_};${v}`,
                    inputDependencies: [
                        "type"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: m,
                                dataType: d.dataType
                            }
                        ],
                        dispatchGroup: {
                            x: y
                        },
                        programUniforms: [
                            {
                                type: 6,
                                data: w
                            }
                        ]
                    }), "getRunData"),
                getShaderSource: z
            }, {
                inputs: [
                    d
                ],
                outputs: [
                    l ? -1 : 0
                ]
            })[0];
            l && e.compute(Me(A, c), {
                inputs: [
                    A
                ]
            });
        }, "My"), Kh = o((e, t)=>{
            $d(e.inputs), bd(e, t);
        }, "Ec"), Qh = o((e)=>fe({
                axis: e.axis
            }), "kc");
    }), la, vd, xd, Sd, Zh, qy = q(()=>{
        ee(), ie(), ae(), la = o((e)=>Array.from(e.getBigInt64Array(), Number), "Oc"), vd = o((e)=>{
            if (!e || e.length !== 2) throw new Error("Tile requires 2 inputs.");
            if (e[0].dataType !== 1 && e[0].dataType !== 10 && e[0].dataType !== 6 && e[0].dataType !== 12) throw new Error("Tile only support float, float16, int32, and uint32 data types");
            if (e[1].dataType !== 7) throw new Error("Tile `repeats` input should be of int64 data type");
            if (e[1].dims.length !== 1) throw new Error("Tile `repeats` input should be 1-D");
            if (la(e[1]).length !== e[0].dims.length) throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor");
        }, "Ry"), xd = o((e, t)=>{
            let r = [];
            for(let i = 0; i < e.length; ++i)r.push(e[i] * t[i]);
            return r;
        }, "Uy"), Sd = o((e, t)=>{
            let r = e[0].dims, i = t ?? la(e[1]), a = xd(r, i), n = R.size(a), s = e[0].dataType, l = M("input", s, r.length), d = j("output", s, a.length), c = o((m)=>`
      const inputShape = ${l.indices(...r)};
      ${m.registerUniform("output_size", "u32").declareVariables(l, d)}
      ${m.mainStart()}
      ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${l.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${l.indicesGet("uniforms.input_shape", "i")};
        let input_dim_value = ${d.indicesGet("output_indices", "i")}  % input_dim_i;

        ${l.indicesSet("input_indices", "i", "input_dim_value")}
      }
      ${d.setByOffset("global_idx", l.getByIndices("input_indices"))}
    }`, "c");
            return {
                name: "Tile",
                shaderCache: {
                    hint: `${i}`,
                    inputDependencies: [
                        "rank"
                    ]
                },
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: a,
                                dataType: e[0].dataType
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(n / 64)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: n
                            },
                            ...Q(e[0].dims, a)
                        ]
                    }), "getRunData"),
                getShaderSource: c
            };
        }, "Ny"), Zh = o((e)=>{
            vd(e.inputs), e.compute(Sd(e.inputs), {
                inputs: [
                    0
                ]
            });
        }, "zc");
    }), Td, kd, Yh, Wy = q(()=>{
        ee(), ie(), ae(), Td = o((e, t, r, i, a)=>{
            let n = j("output_data", a, r.length, 4), s = M("a_data", t[1].dataType, t[1].dims.length, 4), l = M("b_data", t[2].dataType, t[2].dims.length, 4), d = M("c_data", t[0].dataType, t[0].dims.length, 4), c, m = o((f, y, _)=>`select(${y}, ${f}, ${_})`, "p");
            if (!i) c = n.setByOffset("global_idx", m(s.getByOffset("global_idx"), l.getByOffset("global_idx"), d.getByOffset("global_idx")));
            else {
                let f = o((y, _, w = "")=>{
                    let v = `a_data[index_a${_}][component_a${_}]`, T = `b_data[index_b${_}][component_b${_}]`, x = `bool(c_data[index_c${_}] & (0xffu << (component_c${_} * 8)))`;
                    return `
            let output_indices${_} = ${n.offsetToIndices(`global_idx * 4u + ${_}u`)};
            let offset_a${_} = ${s.broadcastedIndicesToOffset(`output_indices${_}`, n)};
            let offset_b${_} = ${l.broadcastedIndicesToOffset(`output_indices${_}`, n)};
            let offset_c${_} = ${d.broadcastedIndicesToOffset(`output_indices${_}`, n)};
            let index_a${_} = offset_a${_} / 4u;
            let index_b${_} = offset_b${_} / 4u;
            let index_c${_} = offset_c${_} / 4u;
            let component_a${_} = offset_a${_} % 4u;
            let component_b${_} = offset_b${_} % 4u;
            let component_c${_} = offset_c${_} % 4u;
            ${y}[${_}] = ${w}(${m(v, T, x)});
          `;
                }, "m");
                a === 9 ? c = `
            var data = vec4<u32>(0);
            ${f("data", 0, "u32")}
            ${f("data", 1, "u32")}
            ${f("data", 2, "u32")}
            ${f("data", 3, "u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));` : c = `
            ${f("output_data[global_idx]", 0)}
            ${f("output_data[global_idx]", 1)}
            ${f("output_data[global_idx]", 2)}
            ${f("output_data[global_idx]", 3)}
          `;
            }
            return `
        ${e.registerUniform("vec_size", "u32").declareVariables(d, s, l, n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`;
        }, "Vy"), kd = o((e)=>{
            let t = e[1].dims, r = e[2].dims, i = e[0].dims, a = e[1].dataType, n = !(R.areEqual(t, r) && R.areEqual(r, i)), s = t, l = R.size(t);
            if (n) {
                let c = qt.calcShape(qt.calcShape(t, r, !1), i, !1);
                if (!c) throw new Error("Can't perform where op on the given tensors");
                s = c, l = R.size(s);
            }
            let d = Math.ceil(l / 4);
            return {
                name: "Where",
                shaderCache: {
                    inputDependencies: [
                        "rank",
                        "rank",
                        "rank"
                    ]
                },
                getShaderSource: o((c)=>Td(c, e, s, n, a), "getShaderSource"),
                getRunData: o(()=>({
                        outputs: [
                            {
                                dims: s,
                                dataType: a
                            }
                        ],
                        dispatchGroup: {
                            x: Math.ceil(l / 64 / 4)
                        },
                        programUniforms: [
                            {
                                type: 12,
                                data: d
                            },
                            ...Q(i, t, r, s)
                        ]
                    }), "getRunData")
            };
        }, "Ly"), Yh = o((e)=>{
            e.compute(kd(e.inputs));
        }, "Bc");
    }), Xh, Ly = q(()=>{
        ry(), ja(), iy(), ay(), ny(), sy(), oy(), cy(), fy(), my(), gy(), yy(), _y(), wy(), $y(), by(), vy(), xy(), Sy(), Ty(), ky(), Iy(), Ey(), zy(), Cy(), yh(), Ay(), Oy(), Ry(), By(), Ny(), Fa(), My(), vh(), Dy(), Uy(), Py(), $h(), qy(), yt(), Ka(), Wy(), Xh = new Map([
            [
                "Abs",
                [
                    Hp
                ]
            ],
            [
                "Acos",
                [
                    Fp
                ]
            ],
            [
                "Acosh",
                [
                    jp
                ]
            ],
            [
                "Add",
                [
                    Ic
                ]
            ],
            [
                "ArgMax",
                [
                    Wp,
                    va
                ]
            ],
            [
                "ArgMin",
                [
                    qp,
                    va
                ]
            ],
            [
                "Asin",
                [
                    Kp
                ]
            ],
            [
                "Asinh",
                [
                    Qp
                ]
            ],
            [
                "Atan",
                [
                    Zp
                ]
            ],
            [
                "Atanh",
                [
                    Yp
                ]
            ],
            [
                "Attention",
                [
                    Lp
                ]
            ],
            [
                "AveragePool",
                [
                    Ah,
                    Ch
                ]
            ],
            [
                "BatchNormalization",
                [
                    Vp
                ]
            ],
            [
                "BiasAdd",
                [
                    Gp
                ]
            ],
            [
                "BiasSplitGelu",
                [
                    kc
                ]
            ],
            [
                "Cast",
                [
                    Jp,
                    Xp
                ]
            ],
            [
                "Ceil",
                [
                    tc
                ]
            ],
            [
                "Clip",
                [
                    ec
                ]
            ],
            [
                "Concat",
                [
                    Dc,
                    Uc
                ]
            ],
            [
                "Conv",
                [
                    Ea,
                    Ia
                ]
            ],
            [
                "ConvTranspose",
                [
                    Kc,
                    jc
                ]
            ],
            [
                "Cos",
                [
                    rc
                ]
            ],
            [
                "Cosh",
                [
                    ic
                ]
            ],
            [
                "CumSum",
                [
                    Qc,
                    Zc
                ]
            ],
            [
                "DepthToSpace",
                [
                    Yc,
                    Xc
                ]
            ],
            [
                "DequantizeLinear",
                [
                    Uh,
                    Ph
                ]
            ],
            [
                "Div",
                [
                    Ec
                ]
            ],
            [
                "Einsum",
                [
                    Jc,
                    eh
                ]
            ],
            [
                "Elu",
                [
                    ac,
                    sr
                ]
            ],
            [
                "Equal",
                [
                    zc
                ]
            ],
            [
                "Erf",
                [
                    nc
                ]
            ],
            [
                "Exp",
                [
                    sc
                ]
            ],
            [
                "Expand",
                [
                    th
                ]
            ],
            [
                "FastGelu",
                [
                    rh
                ]
            ],
            [
                "Floor",
                [
                    oc
                ]
            ],
            [
                "FusedConv",
                [
                    Ea,
                    Ia
                ]
            ],
            [
                "Gather",
                [
                    ah,
                    ih
                ]
            ],
            [
                "GatherElements",
                [
                    dh,
                    lh
                ]
            ],
            [
                "GatherBlockQuantized",
                [
                    oh,
                    uh
                ]
            ],
            [
                "GatherND",
                [
                    nh,
                    sh
                ]
            ],
            [
                "Gelu",
                [
                    uc
                ]
            ],
            [
                "Gemm",
                [
                    ch,
                    ph
                ]
            ],
            [
                "GlobalAveragePool",
                [
                    Rh,
                    Oh
                ]
            ],
            [
                "GlobalMaxPool",
                [
                    Dh,
                    Mh
                ]
            ],
            [
                "Greater",
                [
                    Rc
                ]
            ],
            [
                "GreaterOrEqual",
                [
                    Nc
                ]
            ],
            [
                "GridSample",
                [
                    hh,
                    fh
                ]
            ],
            [
                "GroupQueryAttention",
                [
                    xh
                ]
            ],
            [
                "HardSigmoid",
                [
                    gc,
                    mc
                ]
            ],
            [
                "InstanceNormalization",
                [
                    Sh
                ]
            ],
            [
                "LayerNormalization",
                [
                    Th
                ]
            ],
            [
                "LeakyRelu",
                [
                    lc,
                    sr
                ]
            ],
            [
                "Less",
                [
                    Bc
                ]
            ],
            [
                "LessOrEqual",
                [
                    Mc
                ]
            ],
            [
                "Log",
                [
                    Sc
                ]
            ],
            [
                "MatMul",
                [
                    kh
                ]
            ],
            [
                "MatMulNBits",
                [
                    Ih,
                    Eh
                ]
            ],
            [
                "MaxPool",
                [
                    Bh,
                    Nh
                ]
            ],
            [
                "Mul",
                [
                    Cc
                ]
            ],
            [
                "MultiHeadAttention",
                [
                    gh,
                    mh
                ]
            ],
            [
                "Neg",
                [
                    pc
                ]
            ],
            [
                "Not",
                [
                    dc
                ]
            ],
            [
                "Pad",
                [
                    zh
                ]
            ],
            [
                "Pow",
                [
                    Ac
                ]
            ],
            [
                "QuickGelu",
                [
                    Tc,
                    sr
                ]
            ],
            [
                "Range",
                [
                    qh
                ]
            ],
            [
                "Reciprocal",
                [
                    cc
                ]
            ],
            [
                "ReduceMin",
                [
                    Np
                ]
            ],
            [
                "ReduceMean",
                [
                    Cp
                ]
            ],
            [
                "ReduceMax",
                [
                    Bp
                ]
            ],
            [
                "ReduceSum",
                [
                    Dp
                ]
            ],
            [
                "ReduceProd",
                [
                    Mp
                ]
            ],
            [
                "ReduceL1",
                [
                    Ap
                ]
            ],
            [
                "ReduceL2",
                [
                    Op
                ]
            ],
            [
                "ReduceLogSum",
                [
                    Pp
                ]
            ],
            [
                "ReduceLogSumExp",
                [
                    Rp
                ]
            ],
            [
                "ReduceSumSquare",
                [
                    Up
                ]
            ],
            [
                "Relu",
                [
                    hc
                ]
            ],
            [
                "Resize",
                [
                    Vh,
                    Gh
                ]
            ],
            [
                "RotaryEmbedding",
                [
                    bh
                ]
            ],
            [
                "ScatterND",
                [
                    Lh,
                    Wh
                ]
            ],
            [
                "Sigmoid",
                [
                    fc
                ]
            ],
            [
                "Sin",
                [
                    yc
                ]
            ],
            [
                "Sinh",
                [
                    _c
                ]
            ],
            [
                "Slice",
                [
                    Fh,
                    jh
                ]
            ],
            [
                "SkipLayerNormalization",
                [
                    Hh
                ]
            ],
            [
                "Split",
                [
                    _h,
                    wh
                ]
            ],
            [
                "Sqrt",
                [
                    wc
                ]
            ],
            [
                "Softmax",
                [
                    Kh,
                    Qh
                ]
            ],
            [
                "Sub",
                [
                    Oc
                ]
            ],
            [
                "Tan",
                [
                    $c
                ]
            ],
            [
                "Tanh",
                [
                    bc
                ]
            ],
            [
                "ThresholdedRelu",
                [
                    xc,
                    sr
                ]
            ],
            [
                "Tile",
                [
                    Zh
                ]
            ],
            [
                "Transpose",
                [
                    _p,
                    wp
                ]
            ],
            [
                "Where",
                [
                    Yh
                ]
            ]
        ]);
    }), Jh, Vy = q(()=>{
        qe(), st(), ae(), Jh = class {
            static{
                o(this, "mn");
            }
            constructor(e){
                this.backend = e, this.repo = new Map, this.attributesBound = !1;
            }
            getArtifact(e) {
                return this.repo.get(e);
            }
            setArtifact(e, t) {
                this.repo.set(e, t);
            }
            run(e, t, r, i, a) {
                tt(e.programInfo.name);
                let n = this.backend.device, s = this.backend.getComputePassEncoder();
                this.backend.writeTimestamp(this.backend.pendingDispatchNumber * 2);
                let l = [];
                for (let c of t)l.push({
                    binding: l.length,
                    resource: {
                        buffer: c.buffer
                    }
                });
                for (let c of r)l.push({
                    binding: l.length,
                    resource: {
                        buffer: c.buffer
                    }
                });
                a && l.push({
                    binding: l.length,
                    resource: a
                });
                let d = n.createBindGroup({
                    layout: e.computePipeline.getBindGroupLayout(0),
                    entries: l,
                    label: e.programInfo.name
                });
                if (this.backend.sessionStatus === "capturing") {
                    let c = {
                        kernelId: this.backend.currentKernelId,
                        computePipeline: e.computePipeline,
                        bindGroup: d,
                        dispatchGroup: i
                    };
                    this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c);
                }
                s.setPipeline(e.computePipeline), s.setBindGroup(0, d), s.dispatchWorkgroups(...i), this.backend.writeTimestamp(this.backend.pendingDispatchNumber * 2 + 1), this.backend.pendingDispatchNumber++, (this.backend.pendingDispatchNumber >= this.backend.maxDispatchNumber || this.backend.queryType === "at-passes") && this.backend.endComputePass(), this.backend.pendingDispatchNumber >= this.backend.maxDispatchNumber && this.backend.flush(), Qe(e.programInfo.name);
            }
            dispose() {}
            build(e, t) {
                tt(e.name);
                let r = this.backend.device, i = [];
                [
                    {
                        feature: "shader-f16",
                        extension: "f16"
                    },
                    {
                        feature: "subgroups",
                        extension: "subgroups"
                    }
                ].forEach((c)=>{
                    r.features.has(c.feature) && i.push(`enable ${c.extension};`);
                });
                let a = yp(t, this.backend.device.limits), n = e.getShaderSource(a), s = `${i.join(`
`)}
${a.additionalImplementations}
${n}`, l = r.createShaderModule({
                    code: s,
                    label: e.name
                });
                de("verbose", ()=>`[WebGPU] ${e.name} shader code: ${s}`);
                let d = r.createComputePipeline({
                    compute: {
                        module: l,
                        entryPoint: "main"
                    },
                    layout: "auto",
                    label: e.name
                });
                return Qe(e.name), {
                    programInfo: e,
                    computePipeline: d,
                    uniformVariablesInfo: a.variablesInfo
                };
            }
            normalizeDispatchGroupSize(e) {
                let t = typeof e == "number" ? e : e.x, r = typeof e == "number" ? 1 : e.y || 1, i = typeof e == "number" ? 1 : e.z || 1, a = this.backend.device.limits.maxComputeWorkgroupsPerDimension;
                if (t <= a && r <= a && i <= a) return [
                    t,
                    r,
                    i
                ];
                let n = t * r * i, s = Math.ceil(Math.sqrt(n));
                if (s > a) {
                    if (s = Math.ceil(Math.cbrt(n)), s > a) throw new Error("Total dispatch size exceeds WebGPU maximum.");
                    return [
                        s,
                        s,
                        s
                    ];
                } else return [
                    s,
                    s,
                    1
                ];
            }
        };
    }), ef = {};
    Lt(ef, {
        WebGpuBackend: o(()=>tf, "WebGpuBackend")
    });
    var Id, Ed, zd, tf, Gy = q(()=>{
        qe(), ee(), st(), cp(), ey(), Ly(), Vy(), Id = o((e, t)=>{
            if (t.length !== e.length) throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);
            let r = [];
            for(let i = 0; i < e.length; ++i){
                let a = e[i].dataType;
                switch(t[i]){
                    case "none":
                        {
                            r.push("");
                            break;
                        }
                    case "type":
                        {
                            r.push(`${a}`);
                            break;
                        }
                    case "rank":
                        {
                            let n = e[i].dims.length;
                            r.push(`${a};${n}`);
                            break;
                        }
                    case "dims":
                        {
                            let n = e[i].dims.join(",");
                            r.push(`${a};${n}`);
                            break;
                        }
                    default:
                        throw new Error(`unsupported input dependency: ${t[i]}`);
                }
            }
            return r.join("|");
        }, "Wy"), Ed = o((e, t, r)=>{
            let i = e.name;
            return e.shaderCache?.hint && (i += "[" + e.shaderCache.hint + "]"), i += ":" + r + `:${Id(t, e.shaderCache?.inputDependencies ?? new Array(t.length).fill("dims"))}`, i;
        }, "Gy"), zd = class {
            static{
                o(this, "Do");
            }
            constructor(e){
                e && (this.architecture = e.architecture, this.vendor = e.vendor);
            }
            isArchitecture(e) {
                return this.architecture === e;
            }
            isVendor(e) {
                return this.vendor === e;
            }
        }, tf = class {
            static{
                o(this, "Bo");
            }
            constructor(){
                this.currentSessionId = null, this.currentKernelId = null, this.commandEncoder = null, this.computePassEncoder = null, this.maxDispatchNumber = 16, this.pendingDispatchNumber = 0, this.pendingKernels = [], this.pendingQueries = new Map, this.sessionStatus = "default", this.capturedCommandList = new Map, this.capturedPendingKernels = new Map, this.sessionExternalDataMapping = new Map;
            }
            get currentKernelCustomData() {
                if (this.currentKernelId === null) throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");
                let e = this.kernelCustomData.get(this.currentKernelId);
                return e || (e = {}, this.kernelCustomData.set(this.currentKernelId, e)), e;
            }
            async initialize(e, t) {
                this.env = e;
                let r = [], i = {
                    requiredLimits: {
                        maxComputeWorkgroupStorageSize: t.limits.maxComputeWorkgroupStorageSize,
                        maxComputeWorkgroupsPerDimension: t.limits.maxComputeWorkgroupsPerDimension,
                        maxStorageBufferBindingSize: t.limits.maxStorageBufferBindingSize,
                        maxBufferSize: t.limits.maxBufferSize,
                        maxComputeInvocationsPerWorkgroup: t.limits.maxComputeInvocationsPerWorkgroup,
                        maxComputeWorkgroupSizeX: t.limits.maxComputeWorkgroupSizeX,
                        maxComputeWorkgroupSizeY: t.limits.maxComputeWorkgroupSizeY,
                        maxComputeWorkgroupSizeZ: t.limits.maxComputeWorkgroupSizeZ
                    },
                    requiredFeatures: r
                }, a = o((n)=>t.features.has(n) && r.push(n) && !0, "i");
                a("chromium-experimental-timestamp-query-inside-passes") || a("timestamp-query"), a("shader-f16"), a("subgroups"), this.device = await t.requestDevice(i), this.adapterInfo = new zd(t.info || await t.requestAdapterInfo()), this.gpuDataManager = mp(this), this.programManager = new Jh(this), this.kernels = new Map, this.kernelPersistentData = new Map, this.kernelCustomData = new Map, La(e.logLevel, !!e.debug), this.device.onuncapturederror = (n)=>{
                    n.error instanceof GPUValidationError && console.error(`An uncaught WebGPU validation error was raised: ${n.error.message}`);
                }, Object.defineProperty(this.env.webgpu, "device", {
                    value: this.device,
                    writable: !1,
                    enumerable: !0,
                    configurable: !1
                }), Object.defineProperty(this.env.webgpu, "adapter", {
                    value: t,
                    writable: !1,
                    enumerable: !0,
                    configurable: !1
                }), this.setQueryType();
            }
            dispose() {
                typeof this.querySet < "u" && this.querySet.destroy(), this.gpuDataManager.dispose();
            }
            getCommandEncoder() {
                return this.commandEncoder || (this.commandEncoder = this.device.createCommandEncoder()), this.commandEncoder;
            }
            getComputePassEncoder() {
                if (!this.computePassEncoder) {
                    let e = this.getCommandEncoder(), t = {};
                    this.queryType === "at-passes" && (t.timestampWrites = {
                        querySet: this.querySet,
                        beginningOfPassWriteIndex: this.pendingDispatchNumber * 2,
                        endOfPassWriteIndex: this.pendingDispatchNumber * 2 + 1
                    }), this.computePassEncoder = e.beginComputePass(t);
                }
                return this.computePassEncoder;
            }
            endComputePass() {
                this.computePassEncoder && (this.computePassEncoder.end(), this.computePassEncoder = null);
            }
            flush() {
                if (!this.commandEncoder) return;
                tt(), this.endComputePass();
                let e;
                this.queryType !== "none" && (this.commandEncoder.resolveQuerySet(this.querySet, 0, this.pendingDispatchNumber * 2, this.queryResolveBuffer, 0), e = this.device.createBuffer({
                    size: this.pendingDispatchNumber * 2 * 8,
                    usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
                }), this.pendingQueries.set(e, this.pendingKernels), this.pendingKernels = [], this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer, 0, e, 0, this.pendingDispatchNumber * 2 * 8)), this.device.queue.submit([
                    this.commandEncoder.finish()
                ]), this.gpuDataManager.refreshPendingBuffers(), this.commandEncoder = null, this.pendingDispatchNumber = 0, this.queryType !== "none" && e.mapAsync(GPUMapMode.READ).then(()=>{
                    let t = new BigUint64Array(e.getMappedRange()), r = this.pendingQueries.get(e);
                    for(let i = 0; i < t.length / 2; i++){
                        let a = r[i], n = a.kernelId, s = this.kernels.get(n), l = s.kernelType, d = s.kernelName, c = a.programName, m = a.inputTensorViews, f = a.outputTensorViews, y = t[i * 2], _ = t[i * 2 + 1];
                        typeof this.queryTimeBase > "u" && (this.queryTimeBase = y);
                        let w = Number(y - this.queryTimeBase), v = Number(_ - this.queryTimeBase);
                        if (!Number.isSafeInteger(w) || !Number.isSafeInteger(v)) throw new RangeError("incorrect timestamp range");
                        if (this.env.webgpu.profiling?.ondata) this.env.webgpu.profiling.ondata({
                            version: 1,
                            inputsMetadata: m.map((T)=>({
                                    dims: T.dims,
                                    dataType: nt(T.dataType)
                                })),
                            outputsMetadata: f.map((T)=>({
                                    dims: T.dims,
                                    dataType: nt(T.dataType)
                                })),
                            kernelId: n,
                            kernelType: l,
                            kernelName: d,
                            programName: c,
                            startTime: w,
                            endTime: v
                        });
                        else {
                            let T = "";
                            m.forEach(($, E)=>{
                                T += `input[${E}]: [${$.dims}] | ${nt($.dataType)}, `;
                            });
                            let x = "";
                            f.forEach(($, E)=>{
                                x += `output[${E}]: [${$.dims}] | ${nt($.dataType)}, `;
                            }), console.log(`[profiling] kernel "${n}|${l}|${d}|${c}" ${T}${x}start time: ${w} ns, execution time: ${v - w} ns`);
                        }
                        Pr("GPU", `${c}::${y}::${_}`);
                    }
                    e.unmap(), this.pendingQueries.delete(e);
                }), Qe();
            }
            run(e, t, r, i, a, n) {
                tt(e.name);
                let s = [];
                for(let $ = 0; $ < t.length; ++$){
                    let E = t[$].data;
                    if (E === 0) continue;
                    let k = this.gpuDataManager.get(E);
                    if (!k) throw new Error(`no GPU data for input: ${E}`);
                    s.push(k);
                }
                let { outputs: l, dispatchGroup: d, programUniforms: c } = e.getRunData(t), m = r.length === 0 ? l.map(($, E)=>E) : r;
                if (m.length !== l.length) throw new Error(`Output size ${m.length} must be equal to ${l.length}.`);
                let f = [], y = [];
                for(let $ = 0; $ < l.length; ++$){
                    if (!Number.isInteger(m[$]) || m[$] < -3 || m[$] >= n) throw new Error(`Invalid output index: ${m[$]}`);
                    if (m[$] === -3) continue;
                    let E = m[$] === -1, k = m[$] === -2, z = E || k ? a(l[$].dataType, l[$].dims) : i(m[$], l[$].dataType, l[$].dims);
                    if (f.push(z), z.data === 0) continue;
                    let A = this.gpuDataManager.get(z.data);
                    if (!A) throw new Error(`no GPU data for output: ${z.data}`);
                    if (E && this.temporaryData.push(A), k) {
                        let O = this.kernelPersistentData.get(this.currentKernelId);
                        O || (O = [], this.kernelPersistentData.set(this.currentKernelId, O)), O.push(A);
                    }
                    y.push(A);
                }
                if (s.length !== t.length || y.length !== f.length) {
                    if (y.length === 0) return Qe(e.name), f;
                    throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`);
                }
                let _;
                if (c) {
                    let $ = 0, E = [];
                    c.forEach((O)=>{
                        let S = typeof O.data == "number" ? [
                            O.data
                        ] : O.data;
                        if (S.length === 0) return;
                        let P = O.type === 10 ? 2 : 4, W, X;
                        O.type === 10 ? (X = S.length > 4 ? 16 : S.length > 2 ? 8 : S.length * P, W = S.length > 4 ? 16 : P * S.length) : (X = S.length <= 2 ? S.length * P : 16, W = 16), $ = Math.ceil($ / X) * X, E.push($);
                        let F = O.type === 10 ? 8 : 4;
                        $ += S.length > 4 ? Math.ceil(S.length / F) * W : S.length * P;
                    });
                    let k = 16;
                    $ = Math.ceil($ / k) * k;
                    let z = new ArrayBuffer($);
                    c.forEach((O, S)=>{
                        let P = E[S], W = typeof O.data == "number" ? [
                            O.data
                        ] : O.data;
                        if (O.type === 6) new Int32Array(z, P, W.length).set(W);
                        else if (O.type === 12) new Uint32Array(z, P, W.length).set(W);
                        else if (O.type === 10) new Uint16Array(z, P, W.length).set(W);
                        else if (O.type === 1) new Float32Array(z, P, W.length).set(W);
                        else throw new Error(`Unsupported uniform type: ${nt(O.type)}`);
                    });
                    let A = this.gpuDataManager.create($, GPUBufferUsage.COPY_DST | GPUBufferUsage.UNIFORM);
                    this.device.queue.writeBuffer(A.buffer, 0, z, 0, $), this.gpuDataManager.release(A.id), _ = {
                        offset: 0,
                        size: $,
                        buffer: A.buffer
                    };
                }
                let w = this.programManager.normalizeDispatchGroupSize(d), v = w[1] === 1 && w[2] === 1, T = Ed(e, t, v), x = this.programManager.getArtifact(T);
                if (x || (x = this.programManager.build(e, w), this.programManager.setArtifact(T, x), de("info", ()=>`[artifact] key: ${T}, programName: ${e.name}`)), c && x.uniformVariablesInfo) {
                    if (c.length !== x.uniformVariablesInfo.length) throw new Error(`Uniform variables count mismatch: expect ${x.uniformVariablesInfo.length}, got ${c.length} in program "${x.programInfo.name}".`);
                    for(let $ = 0; $ < c.length; $++){
                        let E = c[$], k = E.type, z = typeof E.data == "number" ? 1 : E.data.length, [A, O] = x.uniformVariablesInfo[$];
                        if (k !== A || z !== O) throw new Error(`Uniform variable ${$} mismatch: expect type ${A} with size ${O}, got type ${k} with size ${z} in program "${x.programInfo.name}".`);
                    }
                }
                if (de("info", ()=>`[ProgramManager] run "${e.name}" (key=${T}) with ${w[0]}x${w[1]}x${w[2]}`), this.queryType !== "none" || this.sessionStatus === "capturing") {
                    let $ = {
                        kernelId: this.currentKernelId,
                        programName: x.programInfo.name,
                        inputTensorViews: t,
                        outputTensorViews: f
                    };
                    this.pendingKernels.push($), this.sessionStatus === "capturing" && this.capturedPendingKernels.get(this.currentSessionId).push($);
                }
                return this.programManager.run(x, s, y, w, _), Qe(e.name), f;
            }
            upload(e, t) {
                this.gpuDataManager.upload(e, t);
            }
            memcpy(e, t) {
                this.gpuDataManager.memcpy(e, t);
            }
            async download(e, t) {
                await this.gpuDataManager.download(e, t);
            }
            alloc(e) {
                return this.gpuDataManager.create(e).id;
            }
            free(e) {
                return this.gpuDataManager.release(e);
            }
            createKernel(e, t, r, i) {
                let a = Xh.get(e);
                if (!a) throw new Error(`kernel not implemented: ${e}`);
                let n = {
                    kernelType: e,
                    kernelName: i,
                    kernelEntry: a[0],
                    attributes: [
                        a[1],
                        r
                    ]
                };
                this.kernels.set(t, n);
            }
            releaseKernel(e) {
                let t = this.kernelPersistentData.get(e);
                if (t) {
                    for (let r of t)this.gpuDataManager.release(r.id);
                    this.kernelPersistentData.delete(e);
                }
                this.kernelCustomData.delete(e), this.kernels.delete(e);
            }
            computeKernel(e, t, r) {
                let i = this.kernels.get(e);
                if (!i) throw new Error(`kernel not created: ${e}`);
                let a = i.kernelType, n = i.kernelName, s = i.kernelEntry, l = i.attributes;
                if (this.currentKernelId !== null) throw new Error(`kernel "[${a}] ${n}" is not allowed to be called recursively`);
                this.currentKernelId = e, l[0] && (l[1] = l[0](l[1]), l[0] = void 0), de("info", ()=>`[WebGPU] Start to run kernel "[${a}] ${n}"...`);
                let d = this.env.debug;
                this.temporaryData = [];
                try {
                    return d && this.device.pushErrorScope("validation"), s(t, l[1]), 0;
                } catch (c) {
                    return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${n}" failed. ${c}`)), 1;
                } finally{
                    d && r.push(this.device.popErrorScope().then((c)=>c ? `GPU validation error for kernel "[${a}] ${n}": ${c.message}` : null));
                    for (let c of this.temporaryData)this.gpuDataManager.release(c.id);
                    this.temporaryData = [], this.currentKernelId = null;
                }
            }
            registerBuffer(e, t, r, i) {
                let a = this.sessionExternalDataMapping.get(e);
                a || (a = new Map, this.sessionExternalDataMapping.set(e, a));
                let n = a.get(t), s = this.gpuDataManager.registerExternalBuffer(r, i, n);
                return a.set(t, [
                    s,
                    r
                ]), s;
            }
            unregisterBuffers(e) {
                let t = this.sessionExternalDataMapping.get(e);
                t && (t.forEach((r)=>this.gpuDataManager.unregisterExternalBuffer(r[0])), this.sessionExternalDataMapping.delete(e));
            }
            getBuffer(e) {
                let t = this.gpuDataManager.get(e);
                if (!t) throw new Error(`no GPU data for buffer: ${e}`);
                return t.buffer;
            }
            createDownloader(e, t, r) {
                return async ()=>{
                    let i = await wa(this, e, t);
                    return Va(i.buffer, r);
                };
            }
            writeTimestamp(e) {
                this.queryType === "inside-passes" && this.computePassEncoder.writeTimestamp(this.querySet, e);
            }
            setQueryType() {
                this.queryType = "none", (this.env.webgpu.profiling?.mode === "default" || (typeof this.env.trace > "u" ? this.env.wasm.trace : this.env.trace)) && (this.device.features.has("chromium-experimental-timestamp-query-inside-passes") ? this.queryType = "inside-passes" : this.device.features.has("timestamp-query") && (this.queryType = "at-passes"), this.queryType !== "none" && typeof this.querySet > "u" && (this.querySet = this.device.createQuerySet({
                    type: "timestamp",
                    count: this.maxDispatchNumber * 2
                }), this.queryResolveBuffer = this.device.createBuffer({
                    size: this.maxDispatchNumber * 2 * 8,
                    usage: GPUBufferUsage.COPY_SRC | GPUBufferUsage.QUERY_RESOLVE
                })));
            }
            captureBegin() {
                de("info", "captureBegin"), this.capturedCommandList.get(this.currentSessionId) || this.capturedCommandList.set(this.currentSessionId, []), this.capturedPendingKernels.get(this.currentSessionId) || this.capturedPendingKernels.set(this.currentSessionId, []), this.flush(), this.sessionStatus = "capturing";
            }
            captureEnd() {
                de("info", "captureEnd"), this.flush(), this.sessionStatus = "default";
            }
            replay() {
                de("info", "replay"), this.sessionStatus = "replaying";
                let e = this.capturedCommandList.get(this.currentSessionId), t = this.capturedPendingKernels.get(this.currentSessionId), r = e.length;
                this.pendingKernels = [];
                for(let i = 0; i < r; i++){
                    let a = this.getComputePassEncoder(), n = e[i];
                    this.writeTimestamp(this.pendingDispatchNumber * 2), a.setPipeline(n.computePipeline), a.setBindGroup(0, n.bindGroup), a.dispatchWorkgroups(...n.dispatchGroup), this.writeTimestamp(this.pendingDispatchNumber * 2 + 1), this.pendingDispatchNumber++, this.queryType !== "none" && this.pendingKernels.push(t[i]), (this.pendingDispatchNumber >= this.maxDispatchNumber || this.queryType === "at-passes") && this.endComputePass(), this.pendingDispatchNumber >= this.maxDispatchNumber && this.flush();
                }
                this.flush(), this.sessionStatus = "default";
            }
            onCreateSession() {
                this.gpuDataManager.onCreateSession();
            }
            onReleaseSession(e) {
                this.unregisterBuffers(e), this.capturedCommandList.has(e) && this.capturedCommandList.delete(e), this.capturedPendingKernels.has(e) && this.capturedPendingKernels.delete(e), this.gpuDataManager.onReleaseSession(e);
            }
            onRunStart(e) {
                this.currentSessionId = e, this.setQueryType();
            }
        };
    }), rf = {};
    Lt(rf, {
        init: o(()=>af, "init")
    });
    var Br, Cd, af, Hy = q(()=>{
        ee(), st(), ie(), Jg(), Br = class nf {
            static{
                o(this, "t");
            }
            constructor(t, r, i, a){
                this.module = t, this.dataType = r, this.data = i, this.dims = a;
            }
            getFloat32Array() {
                if (this.dataType !== 1) throw new Error("Invalid data type");
                let t = R.size(this.dims);
                return t === 0 ? new Float32Array : new Float32Array(this.module.HEAP8.buffer, this.data, t);
            }
            getBigInt64Array() {
                if (this.dataType !== 7) throw new Error("Invalid data type");
                let t = R.size(this.dims);
                return t === 0 ? new BigInt64Array : new BigInt64Array(this.module.HEAP8.buffer, this.data, t);
            }
            getInt32Array() {
                if (this.dataType !== 6) throw new Error("Invalid data type");
                let t = R.size(this.dims);
                return t === 0 ? new Int32Array : new Int32Array(this.module.HEAP8.buffer, this.data, t);
            }
            getUint16Array() {
                if (this.dataType !== 10 && this.dataType !== 4) throw new Error("Invalid data type");
                let t = R.size(this.dims);
                return t === 0 ? new Uint16Array : new Uint16Array(this.module.HEAP8.buffer, this.data, t);
            }
            reshape(t) {
                if (R.size(t) !== R.size(this.dims)) throw new Error("Invalid new shape");
                return new nf(this.module, this.dataType, this.data, t);
            }
        }, Cd = class {
            static{
                o(this, "Mo");
            }
            constructor(e, t, r){
                this.module = e, this.backend = t, this.customDataOffset = 0, this.customDataSize = 0, this.adapterInfo = t.adapterInfo;
                let i = e.PTR_SIZE, a = r / e.PTR_SIZE, n = i === 4 ? "i32" : "i64";
                this.opKernelContext = Number(e.getValue(i * a++, n));
                let s = Number(e.getValue(i * a++, n));
                this.outputCount = Number(e.getValue(i * a++, n)), this.customDataOffset = Number(e.getValue(i * a++, "*")), this.customDataSize = Number(e.getValue(i * a++, n));
                let l = [];
                for(let d = 0; d < s; d++){
                    let c = Number(e.getValue(i * a++, n)), m = Number(e.getValue(i * a++, "*")), f = Number(e.getValue(i * a++, n)), y = [];
                    for(let _ = 0; _ < f; _++)y.push(Number(e.getValue(i * a++, n)));
                    l.push(new Br(e, c, m, y));
                }
                this.inputs = l;
            }
            get kernelCustomData() {
                return this.backend.currentKernelCustomData;
            }
            get customDataBuffer() {
                return this.module.HEAPU8.subarray(this.customDataOffset, this.customDataOffset + this.customDataSize);
            }
            compute(e, t) {
                let r = t?.inputs?.map((s)=>typeof s == "number" ? this.inputs[s] : s) ?? this.inputs, i = t?.outputs ?? [], a = o((s, l, d)=>new Br(this.module, l, this.output(s, d), d), "i"), n = o((s, l)=>{
                    let d = It(s, l);
                    if (!d) throw new Error(`Unsupported data type: ${s}`);
                    let c = d > 0 ? this.backend.gpuDataManager.create(d).id : 0;
                    return new Br(this.module, s, c, l);
                }, "s");
                return this.backend.run(e, r, i, a, n, this.outputCount);
            }
            output(e, t) {
                let r = this.module.stackSave();
                try {
                    let i = this.module.PTR_SIZE, a = i === 4 ? "i32" : "i64", n = this.module.stackAlloc((1 + t.length) * i);
                    this.module.setValue(n, t.length, a);
                    for(let s = 0; s < t.length; s++)this.module.setValue(n + i * (s + 1), t[s], a);
                    return this.module._JsepOutput(this.opKernelContext, e, n);
                } catch (i) {
                    throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`);
                } finally{
                    this.module.stackRestore(r);
                }
            }
        }, af = o(async (e, t, r, i)=>{
            let a = t.jsepInit;
            if (!a) throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");
            if (e === "webgpu") {
                let n = (Gy(), lr(ef)).WebGpuBackend, s = new n;
                await s.initialize(r, i), a("webgpu", [
                    s,
                    (l)=>s.alloc(Number(l)),
                    (l)=>s.free(l),
                    (l, d, c, m = !1)=>{
                        if (m) de("verbose", ()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(l)}, dst=${Number(d)}, size=${Number(c)}`), s.memcpy(Number(l), Number(d));
                        else {
                            de("verbose", ()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(l)}, gpuDataId=${Number(d)}, size=${Number(c)}`);
                            let f = t.HEAPU8.subarray(Number(l >>> 0), Number(l >>> 0) + Number(c));
                            s.upload(Number(d), f);
                        }
                    },
                    async (l, d, c)=>{
                        de("verbose", ()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${l}, dataOffset=${d}, size=${c}`), await s.download(Number(l), ()=>t.HEAPU8.subarray(Number(d) >>> 0, Number(d + c) >>> 0));
                    },
                    (l, d, c)=>s.createKernel(l, Number(d), c, t.UTF8ToString(t._JsepGetNodeName(Number(d)))),
                    (l)=>s.releaseKernel(l),
                    (l, d, c, m)=>{
                        de("verbose", ()=>`[WebGPU] jsepRun: sessionHandle=${c}, kernel=${l}, contextDataOffset=${d}`);
                        let f = new Cd(t, s, Number(d));
                        return s.computeKernel(Number(l), f, m);
                    },
                    ()=>s.captureBegin(),
                    ()=>s.captureEnd(),
                    ()=>s.replay()
                ]);
            } else {
                let n = new fp(r);
                a("webnn", [
                    n,
                    ()=>n.reserveTensorId(),
                    (s)=>n.releaseTensorId(s),
                    async (s, l, d, c, m)=>n.ensureTensor(s, l, d, c, m),
                    (s, l)=>{
                        n.uploadTensor(s, l);
                    },
                    async (s, l)=>n.downloadTensor(s, l),
                    (s, l)=>n.registerMLContext(s, l),
                    !!r.trace
                ]);
            }
        }, "Hy");
    }), Ad, en, tn, ft, Od, da, Fr, rn, an, pa, nn, sn, on, sf = q(()=>{
        qe(), Zg(), Yg(), ee(), Rt(), Ua(), up(), Ad = o((e, t)=>{
            _e()._OrtInit(e, t) !== 0 && me("Can't initialize onnxruntime.");
        }, "Fy"), en = o(async (e)=>{
            Ad(e.wasm.numThreads, Wr(e.logLevel));
        }, "Er"), tn = o(async (e, t)=>{
            _e().asyncInit?.();
            let r = e.webgpu.adapter;
            if (t === "webgpu") {
                if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
                if (r) {
                    if (typeof r.limits != "object" || typeof r.features != "object" || typeof r.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
                } else {
                    let i = e.webgpu.powerPreference;
                    if (i !== void 0 && i !== "low-power" && i !== "high-performance") throw new Error(`Invalid powerPreference setting: "${i}"`);
                    let a = e.webgpu.forceFallbackAdapter;
                    if (a !== void 0 && typeof a != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);
                    if (r = await navigator.gpu.requestAdapter({
                        powerPreference: i,
                        forceFallbackAdapter: a
                    }), !r) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
                }
            }
            if (t === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
            {
                let i = (Hy(), lr(rf)).init;
                t === "webgpu" && await i("webgpu", _e(), e, r), t === "webnn" && await i("webnn", _e(), e);
            }
        }, "kr"), ft = new Map, Od = o((e)=>{
            let t = _e(), r = t.stackSave();
            try {
                let i = t.PTR_SIZE, a = t.stackAlloc(2 * i);
                t._OrtGetInputOutputCount(e, a, a + i) !== 0 && me("Can't get session input/output count.");
                let n = i === 4 ? "i32" : "i64";
                return [
                    Number(t.getValue(a, n)),
                    Number(t.getValue(a + i, n))
                ];
            } finally{
                t.stackRestore(r);
            }
        }, "qy"), da = o((e, t)=>{
            let r = _e(), i = r.stackSave(), a = 0;
            try {
                let n = r.PTR_SIZE, s = r.stackAlloc(2 * n);
                r._OrtGetInputOutputMetadata(e, t, s, s + n) !== 0 && me("Can't get session input/output metadata.");
                let l = Number(r.getValue(s, "*"));
                a = Number(r.getValue(s + n, "*"));
                let d = r.HEAP32[a / 4];
                if (d === 0) return [
                    l,
                    0
                ];
                let c = r.HEAPU32[a / 4 + 1], m = [];
                for(let f = 0; f < c; f++){
                    let y = Number(r.getValue(a + 8 + f * n, "*"));
                    m.push(y !== 0 ? r.UTF8ToString(y) : Number(r.getValue(a + 8 + (f + c) * n, "*")));
                }
                return [
                    l,
                    d,
                    m
                ];
            } finally{
                r.stackRestore(i), a !== 0 && r._OrtFree(a);
            }
        }, "Hc"), Fr = o((e)=>{
            let t = _e(), r = t._malloc(e.byteLength);
            if (r === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);
            return t.HEAPU8.set(e, r), [
                r,
                e.byteLength
            ];
        }, "Jt"), rn = o(async (e, t)=>{
            let r, i, a = _e();
            Array.isArray(e) ? [r, i] = e : e.buffer === a.HEAPU8.buffer ? [r, i] = [
                e.byteOffset,
                e.byteLength
            ] : [r, i] = Fr(e);
            let n = 0, s = 0, l = 0, d = [], c = [], m = [];
            try {
                if ([s, d] = await op(t), t?.externalData && a.mountExternalData) {
                    let k = [];
                    for (let z of t.externalData){
                        let A = typeof z == "string" ? z : z.path;
                        k.push(Wa(typeof z == "string" ? z : z.data).then((O)=>{
                            a.mountExternalData(A, O);
                        }));
                    }
                    await Promise.all(k);
                }
                for (let k of t?.executionProviders ?? [])if ((typeof k == "string" ? k : k.name) === "webnn") {
                    if (a.shouldTransferToMLTensor = !1, typeof k != "string") {
                        let z = k, A = z?.context, O = z?.gpuDevice, S = z?.deviceType, P = z?.powerPreference;
                        A ? a.currentContext = A : O ? a.currentContext = await a.webnnCreateMLContext(O) : a.currentContext = await a.webnnCreateMLContext({
                            deviceType: S,
                            powerPreference: P
                        });
                    } else a.currentContext = await a.webnnCreateMLContext();
                    break;
                }
                n = await a._OrtCreateSession(r, i, s), a.webgpuOnCreateSession?.(n), n === 0 && me("Can't create a session."), a.jsepOnCreateSession?.(), a.currentContext && (a.webnnRegisterMLContext(n, a.currentContext), a.currentContext = void 0, a.shouldTransferToMLTensor = !0);
                let [f, y] = Od(n), _ = !!t?.enableGraphCapture, w = [], v = [], T = [], x = [], $ = [];
                for(let k = 0; k < f; k++){
                    let [z, A, O] = da(n, k);
                    z === 0 && me("Can't get an input name."), c.push(z);
                    let S = a.UTF8ToString(z);
                    w.push(S), T.push(A === 0 ? {
                        name: S,
                        isTensor: !1
                    } : {
                        name: S,
                        isTensor: !0,
                        type: nt(A),
                        shape: O
                    });
                }
                for(let k = 0; k < y; k++){
                    let [z, A, O] = da(n, k + f);
                    z === 0 && me("Can't get an output name."), m.push(z);
                    let S = a.UTF8ToString(z);
                    v.push(S), x.push(A === 0 ? {
                        name: S,
                        isTensor: !1
                    } : {
                        name: S,
                        isTensor: !0,
                        type: nt(A),
                        shape: O
                    });
                    {
                        if (_ && t?.preferredOutputLocation === void 0) {
                            $.push("gpu-buffer");
                            continue;
                        }
                        let P = typeof t?.preferredOutputLocation == "string" ? t.preferredOutputLocation : t?.preferredOutputLocation?.[S] ?? "cpu", W = a.webnnIsGraphOutput;
                        if (P === "cpu" && W && W(n, S)) {
                            $.push("ml-tensor-cpu-output");
                            continue;
                        }
                        if (P !== "cpu" && P !== "cpu-pinned" && P !== "gpu-buffer" && P !== "ml-tensor") throw new Error(`Not supported preferred output location: ${P}.`);
                        if (_ && P !== "gpu-buffer") throw new Error(`Not supported preferred output location: ${P}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);
                        $.push(P);
                    }
                }
                let E = null;
                return $.some((k)=>k === "gpu-buffer" || k === "ml-tensor" || k === "ml-tensor-cpu-output") && (l = a._OrtCreateBinding(n), l === 0 && me("Can't create IO binding."), E = {
                    handle: l,
                    outputPreferredLocations: $,
                    outputPreferredLocationsEncoded: $.map((k)=>k === "ml-tensor-cpu-output" ? "ml-tensor" : k).map((k)=>ya(k))
                }), ft.set(n, [
                    n,
                    c,
                    m,
                    E,
                    _,
                    !1
                ]), [
                    n,
                    w,
                    v,
                    T,
                    x
                ];
            } catch (f) {
                throw c.forEach((y)=>a._OrtFree(y)), m.forEach((y)=>a._OrtFree(y)), l !== 0 && a._OrtReleaseBinding(l) !== 0 && me("Can't release IO binding."), n !== 0 && a._OrtReleaseSession(n) !== 0 && me("Can't release session."), f;
            } finally{
                a._free(r), s !== 0 && a._OrtReleaseSessionOptions(s) !== 0 && me("Can't release session options."), d.forEach((f)=>a._free(f)), a.unmountExternalData?.();
            }
        }, "Pr"), an = o((e)=>{
            let t = _e(), r = ft.get(e);
            if (!r) throw new Error(`cannot release session. invalid session id: ${e}`);
            let [i, a, n, s, l] = r;
            s && (l && t._OrtClearBoundOutputs(s.handle) !== 0 && me("Can't clear bound outputs."), t._OrtReleaseBinding(s.handle) !== 0 && me("Can't release IO binding.")), t.jsepOnReleaseSession?.(e), t.webnnOnReleaseSession?.(e), t.webgpuOnReleaseSession?.(e), a.forEach((d)=>t._OrtFree(d)), n.forEach((d)=>t._OrtFree(d)), t._OrtReleaseSession(i) !== 0 && me("Can't release session."), ft.delete(e);
        }, "Or"), pa = o(async (e, t, r, i, a, n, s = !1)=>{
            if (!e) {
                t.push(0);
                return;
            }
            let l = _e(), d = l.PTR_SIZE, c = e[0], m = e[1], f = e[3], y = f, _, w;
            if (c === "string" && (f === "gpu-buffer" || f === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
            if (s && f !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);
            if (f === "gpu-buffer") {
                let x = e[2].gpuBuffer;
                w = It(kt(c), m);
                {
                    let $ = l.jsepRegisterBuffer;
                    if (!$) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
                    _ = $(i, n, x, w);
                }
            } else if (f === "ml-tensor") {
                let x = e[2].mlTensor;
                w = It(kt(c), m);
                let $ = l.webnnRegisterMLTensor;
                if (!$) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
                _ = $(i, x, kt(c), m);
            } else {
                let x = e[2];
                if (Array.isArray(x)) {
                    w = d * x.length, _ = l._malloc(w), r.push(_);
                    for(let $ = 0; $ < x.length; $++){
                        if (typeof x[$] != "string") throw new TypeError(`tensor data at index ${$} is not a string`);
                        l.setValue(_ + $ * d, je(x[$], r), "*");
                    }
                } else {
                    let $ = l.webnnIsGraphInput, E = l.webnnIsGraphOutput;
                    if (c !== "string" && $ && E) {
                        let k = l.UTF8ToString(a);
                        if ($(i, k) || E(i, k)) {
                            let z = kt(c);
                            w = It(z, m), y = "ml-tensor";
                            let A = l.webnnCreateTemporaryTensor, O = l.webnnUploadTensor;
                            if (!A || !O) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
                            let S = await A(i, z, m);
                            O(S, new Uint8Array(x.buffer, x.byteOffset, x.byteLength)), _ = S;
                        } else w = x.byteLength, _ = l._malloc(w), r.push(_), l.HEAPU8.set(new Uint8Array(x.buffer, x.byteOffset, w), _);
                    } else w = x.byteLength, _ = l._malloc(w), r.push(_), l.HEAPU8.set(new Uint8Array(x.buffer, x.byteOffset, w), _);
                }
            }
            let v = l.stackSave(), T = l.stackAlloc(4 * m.length);
            try {
                m.forEach(($, E)=>l.setValue(T + E * d, $, d === 4 ? "i32" : "i64"));
                let x = l._OrtCreateTensor(kt(c), _, w, T, m.length, ya(y));
                x === 0 && me(`Can't create tensor for input/output. session=${i}, index=${n}.`), t.push(x);
            } finally{
                l.stackRestore(v);
            }
        }, "Fc"), nn = o(async (e, t, r, i, a, n)=>{
            let s = _e(), l = s.PTR_SIZE, d = ft.get(e);
            if (!d) throw new Error(`cannot run inference. invalid session id: ${e}`);
            let c = d[0], m = d[1], f = d[2], y = d[3], _ = d[4], w = d[5], v = t.length, T = i.length, x = 0, $ = [], E = [], k = [], z = [], A = [], O = s.stackSave(), S = s.stackAlloc(v * l), P = s.stackAlloc(v * l), W = s.stackAlloc(T * l), X = s.stackAlloc(T * l);
            try {
                [x, $] = sp(n), Et("wasm prepareInputOutputTensor");
                for(let U = 0; U < v; U++)await pa(r[U], E, z, e, m[t[U]], t[U], _);
                for(let U = 0; U < T; U++)await pa(a[U], k, z, e, f[i[U]], v + i[U], _);
                zt("wasm prepareInputOutputTensor");
                for(let U = 0; U < v; U++)s.setValue(S + U * l, E[U], "*"), s.setValue(P + U * l, m[t[U]], "*");
                for(let U = 0; U < T; U++)s.setValue(W + U * l, k[U], "*"), s.setValue(X + U * l, f[i[U]], "*");
                if (y && !w) {
                    let { handle: U, outputPreferredLocations: H, outputPreferredLocationsEncoded: te } = y;
                    if (m.length !== v) throw new Error(`input count from feeds (${v}) is expected to be always equal to model's input count (${m.length}).`);
                    Et("wasm bindInputsOutputs");
                    for(let Y = 0; Y < v; Y++){
                        let J = t[Y];
                        await s._OrtBindInput(U, m[J], E[Y]) !== 0 && me(`Can't bind input[${Y}] for session=${e}.`);
                    }
                    for(let Y = 0; Y < T; Y++){
                        let J = i[Y];
                        a[Y]?.[3] ? (A.push(k[Y]), s._OrtBindOutput(U, f[J], k[Y], 0) !== 0 && me(`Can't bind pre-allocated output[${Y}] for session=${e}.`)) : s._OrtBindOutput(U, f[J], 0, te[J]) !== 0 && me(`Can't bind output[${Y}] to ${H[Y]} for session=${e}.`);
                    }
                    zt("wasm bindInputsOutputs"), ft.set(e, [
                        c,
                        m,
                        f,
                        y,
                        _,
                        !0
                    ]);
                }
                s.jsepOnRunStart?.(c), s.webnnOnRunStart?.(c);
                let F;
                y ? F = await s._OrtRunWithBinding(c, y.handle, T, W, x) : F = await s._OrtRun(c, P, S, v, X, T, W, x), F !== 0 && me("failed to call OrtRun().");
                let Z = [], B = [];
                Et("wasm ProcessOutputTensor");
                for(let U = 0; U < T; U++){
                    let H = Number(s.getValue(W + U * l, "*"));
                    if (H === k[U] || A.includes(k[U])) {
                        Z.push(a[U]), H !== k[U] && s._OrtReleaseTensor(H) !== 0 && me("Can't release tensor.");
                        continue;
                    }
                    let te = s.stackSave(), Y = s.stackAlloc(4 * l), J = !1, pe, D = 0;
                    try {
                        s._OrtGetTensorData(H, Y, Y + l, Y + 2 * l, Y + 3 * l) !== 0 && me(`Can't access output tensor data on index ${U}.`);
                        let V = l === 4 ? "i32" : "i64", re = Number(s.getValue(Y, V));
                        D = s.getValue(Y + l, "*");
                        let ue = s.getValue(Y + l * 2, "*"), Oe = Number(s.getValue(Y + l * 3, V)), Re = [];
                        for(let Se = 0; Se < Oe; Se++)Re.push(Number(s.getValue(ue + Se * l, V)));
                        s._OrtFree(ue) !== 0 && me("Can't free memory for tensor dims.");
                        let De = Re.reduce((Se, $e)=>Se * $e, 1);
                        pe = nt(re);
                        let ot = y?.outputPreferredLocations[i[U]];
                        if (pe === "string") {
                            if (ot === "gpu-buffer" || ot === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
                            let Se = [];
                            for(let $e = 0; $e < De; $e++){
                                let Ce = s.getValue(D + $e * l, "*"), pr = s.getValue(D + ($e + 1) * l, "*"), Ze = $e === De - 1 ? void 0 : pr - Ce;
                                Se.push(s.UTF8ToString(Ce, Ze));
                            }
                            Z.push([
                                pe,
                                Re,
                                Se,
                                "cpu"
                            ]);
                        } else if (ot === "gpu-buffer" && De > 0) {
                            let Se = s.jsepGetBuffer;
                            if (!Se) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
                            let $e = Se(D), Ce = It(re, De);
                            if (Ce === void 0 || !Pa(pe)) throw new Error(`Unsupported data type: ${pe}`);
                            J = !0, Z.push([
                                pe,
                                Re,
                                {
                                    gpuBuffer: $e,
                                    download: s.jsepCreateDownloader($e, Ce, pe),
                                    dispose: o(()=>{
                                        s._OrtReleaseTensor(H) !== 0 && me("Can't release tensor.");
                                    }, "dispose")
                                },
                                "gpu-buffer"
                            ]);
                        } else if (ot === "ml-tensor" && De > 0) {
                            let Se = s.webnnEnsureTensor, $e = s.webnnIsGraphInputOutputTypeSupported;
                            if (!Se || !$e) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
                            if (It(re, De) === void 0 || !qa(pe)) throw new Error(`Unsupported data type: ${pe}`);
                            if (!$e(e, pe, !1)) throw new Error(`preferredLocation "ml-tensor" for ${pe} output is not supported by current WebNN Context.`);
                            let Ce = await Se(e, D, re, Re, !1);
                            J = !0, Z.push([
                                pe,
                                Re,
                                {
                                    mlTensor: Ce,
                                    download: s.webnnCreateMLTensorDownloader(D, pe),
                                    dispose: o(()=>{
                                        s.webnnReleaseTensorId(D), s._OrtReleaseTensor(H);
                                    }, "dispose")
                                },
                                "ml-tensor"
                            ]);
                        } else if (ot === "ml-tensor-cpu-output" && De > 0) {
                            let Se = s.webnnCreateMLTensorDownloader(D, pe)(), $e = Z.length;
                            J = !0, B.push((async ()=>{
                                let Ce = [
                                    $e,
                                    await Se
                                ];
                                return s.webnnReleaseTensorId(D), s._OrtReleaseTensor(H), Ce;
                            })()), Z.push([
                                pe,
                                Re,
                                [],
                                "cpu"
                            ]);
                        } else {
                            let Se = jr(pe), $e = new Se(De);
                            new Uint8Array($e.buffer, $e.byteOffset, $e.byteLength).set(s.HEAPU8.subarray(D, D + $e.byteLength)), Z.push([
                                pe,
                                Re,
                                $e,
                                "cpu"
                            ]);
                        }
                    } finally{
                        s.stackRestore(te), pe === "string" && D && s._free(D), J || s._OrtReleaseTensor(H);
                    }
                }
                y && !_ && (s._OrtClearBoundOutputs(y.handle) !== 0 && me("Can't clear bound outputs."), ft.set(e, [
                    c,
                    m,
                    f,
                    y,
                    _,
                    !1
                ]));
                for (let [U, H] of await Promise.all(B))Z[U][2] = H;
                return zt("wasm ProcessOutputTensor"), Z;
            } finally{
                s.webnnOnRunEnd?.(c), s.stackRestore(O), E.forEach((F)=>s._OrtReleaseTensor(F)), k.forEach((F)=>s._OrtReleaseTensor(F)), z.forEach((F)=>s._free(F)), x !== 0 && s._OrtReleaseRunOptions(x), $.forEach((F)=>s._free(F));
            }
        }, "zr"), sn = o((e)=>{
            let t = _e(), r = ft.get(e);
            if (!r) throw new Error("invalid session id");
            let i = r[0], a = t._OrtEndProfiling(i);
            a === 0 && me("Can't get an profile file name."), t._OrtFree(a);
        }, "Dr"), on = o((e)=>{
            let t = [];
            for (let r of e){
                let i = r[2];
                !Array.isArray(i) && "buffer" in i && t.push(i.buffer);
            }
            return t;
        }, "Br");
    }), mt, Pe, Dt, rr, ir, Nr, ca, Mr, xt, St, Rd, of, uf, lf, df, pf, cf, hf, ff = q(()=>{
        qe(), sf(), Rt(), Ma(), mt = o(()=>!!ye.wasm.proxy && typeof document < "u", "Rt"), Dt = !1, rr = !1, ir = !1, Mr = new Map, xt = o((e, t)=>{
            let r = Mr.get(e);
            r ? r.push(t) : Mr.set(e, [
                t
            ]);
        }, "Ft"), St = o(()=>{
            if (Dt || !rr || ir || !Pe) throw new Error("worker not ready");
        }, "qt"), Rd = o((e)=>{
            switch(e.data.type){
                case "init-wasm":
                    Dt = !1, e.data.err ? (ir = !0, ca[1](e.data.err)) : (rr = !0, ca[0]()), Nr && (URL.revokeObjectURL(Nr), Nr = void 0);
                    break;
                case "init-ep":
                case "copy-from":
                case "create":
                case "release":
                case "run":
                case "end-profiling":
                    {
                        let t = Mr.get(e.data.type);
                        e.data.err ? t.shift()[1](e.data.err) : t.shift()[0](e.data.out);
                        break;
                    }
            }
        }, "jy"), of = o(async ()=>{
            if (!rr) {
                if (Dt) throw new Error("multiple calls to 'initWasm()' detected.");
                if (ir) throw new Error("previous call to 'initWasm()' failed.");
                if (Dt = !0, mt()) return new Promise((e, t)=>{
                    Pe?.terminate(), ap().then(([r, i])=>{
                        try {
                            Pe = i, Pe.onerror = (n)=>t(n), Pe.onmessage = Rd, ca = [
                                e,
                                t
                            ];
                            let a = {
                                type: "init-wasm",
                                in: ye
                            };
                            !a.in.wasm.wasmPaths && (r || ga) && (a.in.wasm.wasmPaths = {
                                wasm: new URL("" + new URL("ort-wasm-simd-threaded.jsep-C887KxcQ.wasm", import.meta.url).href, import.meta.url).href
                            }), Pe.postMessage(a), Nr = r;
                        } catch (a) {
                            t(a);
                        }
                    }, t);
                });
                try {
                    await Da(ye.wasm), await en(ye), rr = !0;
                } catch (e) {
                    throw ir = !0, e;
                } finally{
                    Dt = !1;
                }
            }
        }, "qc"), uf = o(async (e)=>{
            if (mt()) return St(), new Promise((t, r)=>{
                xt("init-ep", [
                    t,
                    r
                ]);
                let i = {
                    type: "init-ep",
                    in: {
                        epName: e,
                        env: ye
                    }
                };
                Pe.postMessage(i);
            });
            await tn(ye, e);
        }, "Kc"), lf = o(async (e)=>mt() ? (St(), new Promise((t, r)=>{
                xt("copy-from", [
                    t,
                    r
                ]);
                let i = {
                    type: "copy-from",
                    in: {
                        buffer: e
                    }
                };
                Pe.postMessage(i, [
                    e.buffer
                ]);
            })) : Fr(e), "jc"), df = o(async (e, t)=>{
            if (mt()) {
                if (t?.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
                return St(), new Promise((r, i)=>{
                    xt("create", [
                        r,
                        i
                    ]);
                    let a = {
                        type: "create",
                        in: {
                            model: e,
                            options: {
                                ...t
                            }
                        }
                    }, n = [];
                    e instanceof Uint8Array && n.push(e.buffer), Pe.postMessage(a, n);
                });
            } else return rn(e, t);
        }, "Zc"), pf = o(async (e)=>{
            if (mt()) return St(), new Promise((t, r)=>{
                xt("release", [
                    t,
                    r
                ]);
                let i = {
                    type: "release",
                    in: e
                };
                Pe.postMessage(i);
            });
            an(e);
        }, "Qc"), cf = o(async (e, t, r, i, a, n)=>{
            if (mt()) {
                if (r.some((s)=>s[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
                if (a.some((s)=>s)) throw new Error("pre-allocated output tensor is not supported for proxy.");
                return St(), new Promise((s, l)=>{
                    xt("run", [
                        s,
                        l
                    ]);
                    let d = r, c = {
                        type: "run",
                        in: {
                            sessionId: e,
                            inputIndices: t,
                            inputs: d,
                            outputIndices: i,
                            options: n
                        }
                    };
                    Pe.postMessage(c, on(d));
                });
            } else return nn(e, t, r, i, a, n);
        }, "Yc"), hf = o(async (e)=>{
            if (mt()) return St(), new Promise((t, r)=>{
                xt("end-profiling", [
                    t,
                    r
                ]);
                let i = {
                    type: "end-profiling",
                    in: e
                };
                Pe.postMessage(i);
            });
            sn(e);
        }, "Xc");
    }), ha, Bd, mf, Fy = q(()=>{
        qe(), ff(), ee(), Na(), up(), ha = o((e, t)=>{
            switch(e.location){
                case "cpu":
                    return [
                        e.type,
                        e.dims,
                        e.data,
                        "cpu"
                    ];
                case "gpu-buffer":
                    return [
                        e.type,
                        e.dims,
                        {
                            gpuBuffer: e.gpuBuffer
                        },
                        "gpu-buffer"
                    ];
                case "ml-tensor":
                    return [
                        e.type,
                        e.dims,
                        {
                            mlTensor: e.mlTensor
                        },
                        "ml-tensor"
                    ];
                default:
                    throw new Error(`invalid data location: ${e.location} for ${t()}`);
            }
        }, "Jc"), Bd = o((e)=>{
            switch(e[3]){
                case "cpu":
                    return new Ke(e[0], e[2], e[1]);
                case "gpu-buffer":
                    {
                        let t = e[0];
                        if (!Pa(t)) throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);
                        let { gpuBuffer: r, download: i, dispose: a } = e[2];
                        return Ke.fromGpuBuffer(r, {
                            dataType: t,
                            dims: e[1],
                            download: i,
                            dispose: a
                        });
                    }
                case "ml-tensor":
                    {
                        let t = e[0];
                        if (!qa(t)) throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);
                        let { mlTensor: r, download: i, dispose: a } = e[2];
                        return Ke.fromMLTensor(r, {
                            dataType: t,
                            dims: e[1],
                            download: i,
                            dispose: a
                        });
                    }
                default:
                    throw new Error(`invalid data location: ${e[3]}`);
            }
        }, "Zy"), mf = class {
            static{
                o(this, "yn");
            }
            async fetchModelAndCopyToWasmMemory(e) {
                return lf(await Wa(e));
            }
            async loadModel(e, t) {
                tt();
                let r;
                typeof e == "string" ? r = await this.fetchModelAndCopyToWasmMemory(e) : r = e, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await df(r, t), Qe();
            }
            async dispose() {
                return pf(this.sessionId);
            }
            async run(e, t, r) {
                tt();
                let i = [], a = [];
                Object.entries(e).forEach((f)=>{
                    let y = f[0], _ = f[1], w = this.inputNames.indexOf(y);
                    if (w === -1) throw new Error(`invalid input '${y}'`);
                    i.push(_), a.push(w);
                });
                let n = [], s = [];
                Object.entries(t).forEach((f)=>{
                    let y = f[0], _ = f[1], w = this.outputNames.indexOf(y);
                    if (w === -1) throw new Error(`invalid output '${y}'`);
                    n.push(_), s.push(w);
                });
                let l = i.map((f, y)=>ha(f, ()=>`input "${this.inputNames[a[y]]}"`)), d = n.map((f, y)=>f ? ha(f, ()=>`output "${this.outputNames[s[y]]}"`) : null), c = await cf(this.sessionId, a, l, s, d, r), m = {};
                for(let f = 0; f < c.length; f++)m[this.outputNames[s[f]]] = n[f] ?? Bd(c[f]);
                return Qe(), m;
            }
            startProfiling() {}
            endProfiling() {
                hf(this.sessionId);
            }
        };
    }), gf = {};
    Lt(gf, {
        OnnxruntimeWebAssemblyBackend: o(()=>Aa, "OnnxruntimeWebAssemblyBackend"),
        initializeFlags: o(()=>Ca, "initializeFlags"),
        wasmBackend: o(()=>yf, "wasmBackend")
    });
    var Ca, Aa, yf, jy = q(()=>{
        qe(), ff(), Fy(), Ca = o(()=>{
            (typeof ye.wasm.initTimeout != "number" || ye.wasm.initTimeout < 0) && (ye.wasm.initTimeout = 0);
            let e = ye.wasm.simd;
            if (typeof e != "boolean" && e !== void 0 && e !== "fixed" && e !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`), ye.wasm.simd = !1), typeof ye.wasm.proxy != "boolean" && (ye.wasm.proxy = !1), typeof ye.wasm.trace != "boolean" && (ye.wasm.trace = !1), typeof ye.wasm.numThreads != "number" || !Number.isInteger(ye.wasm.numThreads) || ye.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) ye.wasm.numThreads = 1;
            else {
                let t = typeof navigator > "u" ? Og("node:os").cpus().length : navigator.hardwareConcurrency;
                ye.wasm.numThreads = Math.min(4, Math.ceil((t || 1) / 2));
            }
        }, "tp"), Aa = class {
            static{
                o(this, "bn");
            }
            async init(e) {
                Ca(), await of(), await uf(e);
            }
            async createInferenceSessionHandler(e, t) {
                let r = new mf;
                return await r.loadModel(e, t), r;
            }
        }, yf = new Aa;
    });
    qe();
    qe();
    qe();
    var Ky = "1.24.3";
    {
        let e = (jy(), lr(gf)).wasmBackend;
        Ut("webgpu", e, 5), Ut("webnn", e, 5), Ut("cpu", e, 10), Ut("wasm", e, 10);
    }
    Object.defineProperty(ye.versions, "web", {
        value: Ky,
        enumerable: !0
    });
    ye.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/";
    Yy = ye;
    _f = class {
        static{
            o(this, "InferenceSession");
        }
        constructor(t){
            this.session = t, this.inputName = t.inputNames[0], this.outputName = t.outputNames[0];
        }
        static async create(t) {
            const r = await fetch(t).then((a)=>a.arrayBuffer()), i = await Ba.create(r, {
                executionProviders: [
                    "wasm"
                ]
            });
            if (i.inputNames.length !== 1) throw new Error(`pylib-ts InferenceSession only supports single-input models; got ${i.inputNames.length} inputs (${i.inputNames.join(", ")}). Use the underlying onnxruntime-web API directly for multi-input models.`);
            if (i.outputNames.length !== 1) throw new Error(`pylib-ts InferenceSession only supports single-output models; got ${i.outputNames.length} outputs (${i.outputNames.join(", ")}). Use the underlying onnxruntime-web API directly for multi-output models.`);
            return new _f(i);
        }
        async run(t, r) {
            const i = new Ke("float32", Float32Array.from(t), r);
            return (await this.session.run({
                [this.inputName]: i
            }))[this.outputName].data;
        }
    };
    const Qy = 60;
    Xy = function(e, t, r, i) {
        let a = -1, n = 0, s = !1, l = !1, d = !0, c = null;
        const m = [], f = [], y = [], _ = Math.max(e * 10, .1);
        async function w(T) {
            if (s || l) {
                d = !1;
                return;
            }
            const x = T / 1e3;
            for(a < 0 ? (a = x, n = e) : (fa(m, x - a), n += x - a, a = x), n > _ && (n = _); n >= e;){
                const k = performance.now(), z = r();
                if (z instanceof Promise && await z, s) return;
                fa(f, performance.now() - k), n -= e;
            }
            const $ = performance.now(), E = i();
            E instanceof Promise && await E, !s && (fa(y, performance.now() - $), v());
        }
        o(w, "frame");
        function v() {
            requestAnimationFrame((T)=>{
                c = w(T).finally(()=>{
                    c = null;
                });
            });
        }
        return o(v, "scheduleFrame"), v(), {
            async cancel () {
                s = !0, await c;
            },
            pause () {
                l = !0;
            },
            resume () {
                !l || s || (l = !1, a = -1, n = 0, d || (d = !0, v()));
            },
            getStats () {
                const T = ma(m);
                return {
                    fps: T > 0 ? 1 / T : 0,
                    simMs: ma(f),
                    syncMs: ma(y)
                };
            }
        };
    };
    o(Xy, "renderLoop");
    function fa(e, t) {
        e.push(t), e.length > Qy && e.shift();
    }
    o(fa, "pushSample");
    function ma(e) {
        if (e.length === 0) return 0;
        let t = 0;
        for (const r of e)t += r;
        return t / e.length;
    }
    o(ma, "average");
})();
export { _f as I, Yy as e, Xy as r, __tla };
