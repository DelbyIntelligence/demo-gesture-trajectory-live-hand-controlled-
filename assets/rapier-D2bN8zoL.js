let xt, ir, nr, fr, re, Qr, gr, le, pt, tr, x, ne, Mt, br, oe, ce, xl, it, qr, Kr, mr, Er, Q, Xr, Vr, te, ot, F, he, Z, Qt, tt, Zr, ee, se, ut, yt, Cr, Jr, Yr, rr, ae, Tl, wt, Ot, gt, Ur, $r, Zt, N, Br, k, C, Tt, yr, vr, Sr, er, D, St, et, st, v, sr, de, ie, Ar, Rr, wr, _r, Or, l, Bt, wh, Fl;
let __tla = (async ()=>{
    const _e = "/demo-gesture-trajectory-live-hand-controlled-/assets/rapier_wasm2d_bg-CUog8CpY.wasm", fe = async (s = {}, t)=>{
        let r;
        if (t.startsWith("data:")) {
            const e = t.replace(/^data:.*?base64,/, "");
            let i;
            if (typeof Buffer == "function" && typeof Buffer.from == "function") i = Buffer.from(e, "base64");
            else if (typeof atob == "function") {
                const n = atob(e);
                i = new Uint8Array(n.length);
                for(let a = 0; a < n.length; a++)i[a] = n.charCodeAt(a);
            } else throw new Error("Cannot decode base64-encoded data URL");
            r = await WebAssembly.instantiate(i, s);
        } else {
            const e = await fetch(t), i = e.headers.get("Content-Type") || "";
            if ("instantiateStreaming" in WebAssembly && i.startsWith("application/wasm")) r = await WebAssembly.instantiateStreaming(e, s);
            else {
                const n = await e.arrayBuffer();
                r = await WebAssembly.instantiate(n, s);
            }
        }
        return r.instance.exports;
    }, y = new Array(32).fill(void 0);
    y.push(void 0, null, !0, !1);
    function R(s) {
        return y[s];
    }
    let at = y.length;
    function me(s) {
        s < 36 || (y[s] = at, at = s);
    }
    function vt(s) {
        const t = R(s);
        return me(s), t;
    }
    function T(s) {
        at === y.length && y.push(y.length + 1);
        const t = at;
        return at = y[t], y[t] = s, t;
    }
    function _(s) {
        return s == null;
    }
    let Ut = new Float64Array;
    function Ct() {
        return Ut.byteLength === 0 && (Ut = new Float64Array(nt.buffer)), Ut;
    }
    let Xt = new Int32Array;
    function E() {
        return Xt.byteLength === 0 && (Xt = new Int32Array(nt.buffer)), Xt;
    }
    const be = typeof TextDecoder > "u" ? (0, module.require)("util").TextDecoder : TextDecoder;
    let xr = new be("utf-8", {
        ignoreBOM: !0,
        fatal: !0
    });
    xr.decode();
    let Kt = new Uint8Array;
    function ye() {
        return Kt.byteLength === 0 && (Kt = new Uint8Array(nt.buffer)), Kt;
    }
    function Fr(s, t) {
        return xr.decode(ye().subarray(s, s + t));
    }
    function ge() {
        try {
            const r = S(-16);
            qe(r);
            var s = E()[r / 4 + 0], t = E()[r / 4 + 1];
            return Fr(s, t);
        } finally{
            S(16), Rt(s, t);
        }
    }
    function o(s, t) {
        if (!(s instanceof t)) throw new Error(`expected instance of ${t.name}`);
        return s.ptr;
    }
    let Yt = new Float32Array;
    function U() {
        return Yt.byteLength === 0 && (Yt = new Float32Array(nt.buffer)), Yt;
    }
    let A = 32;
    function j(s) {
        if (A == 1) throw new Error("out of js stack");
        return y[--A] = s, A;
    }
    function Pr(s, t) {
        return U().subarray(s / 4, s / 4 + t);
    }
    let $t = new Uint32Array;
    function Dr() {
        return $t.byteLength === 0 && ($t = new Uint32Array(nt.buffer)), $t;
    }
    function Se(s, t) {
        return Dr().subarray(s / 4, s / 4 + t);
    }
    let L = 0;
    function $(s, t) {
        const r = t(s.length * 4);
        return U().set(s, r / 4), L = s.length, r;
    }
    function Mr(s, t) {
        const r = t(s.length * 4);
        return Dr().set(s, r / 4), L = s.length, r;
    }
    function ar(s, t) {
        try {
            return s.apply(this, t);
        } catch (r) {
            Ml(T(r));
        }
    }
    const Ft = Object.freeze({
        X: 0,
        0: "X",
        Y: 1,
        1: "Y",
        AngX: 2,
        2: "AngX"
    });
    class X {
        static __wrap(t) {
            const r = Object.create(X.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Zs(t);
        }
        constructor(){
            const t = Qs();
            return X.__wrap(t);
        }
    }
    class rt {
        static __wrap(t) {
            const r = Object.create(rt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Ci(t);
        }
        constructor(){
            const t = Ai();
            return rt.__wrap(t);
        }
    }
    class ct {
        static __wrap(t) {
            const r = Object.create(ct.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            fi(t);
        }
        constructor(){
            const t = mi();
            return ct.__wrap(t);
        }
        handle() {
            return bi(this.ptr);
        }
        translationApplied() {
            const t = ft(this.ptr);
            return h.__wrap(t);
        }
        translationRemaining() {
            const t = Hr(this.ptr);
            return h.__wrap(t);
        }
        toi() {
            return yi(this.ptr);
        }
        worldWitness1() {
            const t = gi(this.ptr);
            return h.__wrap(t);
        }
        worldWitness2() {
            const t = Si(this.ptr);
            return h.__wrap(t);
        }
        worldNormal1() {
            const t = Ri(this.ptr);
            return h.__wrap(t);
        }
        worldNormal2() {
            const t = vi(this.ptr);
            return h.__wrap(t);
        }
    }
    class P {
        static __wrap(t) {
            const r = Object.create(P.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            co(t);
        }
        coTranslation(t) {
            const r = ta(this.ptr, t);
            return h.__wrap(r);
        }
        coRotation(t) {
            const r = ra(this.ptr, t);
            return g.__wrap(r);
        }
        coSetTranslation(t, r, e) {
            ea(this.ptr, t, r, e);
        }
        coSetTranslationWrtParent(t, r, e) {
            ia(this.ptr, t, r, e);
        }
        coSetRotation(t, r) {
            na(this.ptr, t, r);
        }
        coSetRotationWrtParent(t, r) {
            sa(this.ptr, t, r);
        }
        coIsSensor(t) {
            return aa(this.ptr, t) !== 0;
        }
        coShapeType(t) {
            return oa(this.ptr, t) >>> 0;
        }
        coHalfspaceNormal(t) {
            const r = ca(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        coHalfExtents(t) {
            const r = la(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        coSetHalfExtents(t, r) {
            o(r, h), ha(this.ptr, t, r.ptr);
        }
        coRadius(t) {
            try {
                const i = S(-16);
                da(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = U()[i / 4 + 1];
                return r === 0 ? void 0 : e;
            } finally{
                S(16);
            }
        }
        coSetRadius(t, r) {
            pa(this.ptr, t, r);
        }
        coHalfHeight(t) {
            try {
                const i = S(-16);
                ua(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = U()[i / 4 + 1];
                return r === 0 ? void 0 : e;
            } finally{
                S(16);
            }
        }
        coSetHalfHeight(t, r) {
            wa(this.ptr, t, r);
        }
        coRoundRadius(t) {
            try {
                const i = S(-16);
                _a(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = U()[i / 4 + 1];
                return r === 0 ? void 0 : e;
            } finally{
                S(16);
            }
        }
        coSetRoundRadius(t, r) {
            fa(this.ptr, t, r);
        }
        coVertices(t) {
            try {
                const i = S(-16);
                ma(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = E()[i / 4 + 1];
                let n;
                return r !== 0 && (n = Pr(r, e).slice(), Rt(r, e * 4)), n;
            } finally{
                S(16);
            }
        }
        coIndices(t) {
            try {
                const i = S(-16);
                ba(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = E()[i / 4 + 1];
                let n;
                return r !== 0 && (n = Se(r, e).slice(), Rt(r, e * 4)), n;
            } finally{
                S(16);
            }
        }
        coHeightfieldHeights(t) {
            try {
                const i = S(-16);
                ya(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = E()[i / 4 + 1];
                let n;
                return r !== 0 && (n = Pr(r, e).slice(), Rt(r, e * 4)), n;
            } finally{
                S(16);
            }
        }
        coHeightfieldScale(t) {
            const r = ga(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        coParent(t) {
            try {
                const i = S(-16);
                Sa(i, this.ptr, t);
                var r = E()[i / 4 + 0], e = Ct()[i / 8 + 1];
                return r === 0 ? void 0 : e;
            } finally{
                S(16);
            }
        }
        coSetEnabled(t, r) {
            Ra(this.ptr, t, r);
        }
        coIsEnabled(t) {
            return va(this.ptr, t) !== 0;
        }
        coFriction(t) {
            return Ca(this.ptr, t);
        }
        coRestitution(t) {
            return Aa(this.ptr, t);
        }
        coDensity(t) {
            return Ea(this.ptr, t);
        }
        coMass(t) {
            return Ia(this.ptr, t);
        }
        coVolume(t) {
            return ja(this.ptr, t);
        }
        coCollisionGroups(t) {
            return Pa(this.ptr, t) >>> 0;
        }
        coSolverGroups(t) {
            return Ma(this.ptr, t) >>> 0;
        }
        coActiveHooks(t) {
            return Ta(this.ptr, t) >>> 0;
        }
        coActiveCollisionTypes(t) {
            return xa(this.ptr, t);
        }
        coActiveEvents(t) {
            return Fa(this.ptr, t) >>> 0;
        }
        coContactForceEventThreshold(t) {
            return Da(this.ptr, t);
        }
        coContainsPoint(t, r) {
            return o(r, h), Ha(this.ptr, t, r.ptr) !== 0;
        }
        coCastShape(t, r, e, i, n, a, c, d) {
            o(r, h), o(e, m), o(i, h), o(n, g), o(a, h);
            const p = La(this.ptr, t, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c, d);
            return p === 0 ? void 0 : Nt.__wrap(p);
        }
        coCastCollider(t, r, e, i, n, a) {
            o(r, h), o(i, h);
            const c = ka(this.ptr, t, r.ptr, e, i.ptr, n, a);
            return c === 0 ? void 0 : kt.__wrap(c);
        }
        coIntersectsShape(t, r, e, i) {
            return o(r, m), o(e, h), o(i, g), Na(this.ptr, t, r.ptr, e.ptr, i.ptr) !== 0;
        }
        coContactShape(t, r, e, i, n) {
            o(r, m), o(e, h), o(i, g);
            const a = za(this.ptr, t, r.ptr, e.ptr, i.ptr, n);
            return a === 0 ? void 0 : dt.__wrap(a);
        }
        coContactCollider(t, r, e) {
            const i = Ga(this.ptr, t, r, e);
            return i === 0 ? void 0 : dt.__wrap(i);
        }
        coProjectPoint(t, r, e) {
            o(r, h);
            const i = Wa(this.ptr, t, r.ptr, e);
            return Dt.__wrap(i);
        }
        coIntersectsRay(t, r, e, i) {
            return o(r, h), o(e, h), Oa(this.ptr, t, r.ptr, e.ptr, i) !== 0;
        }
        coCastRay(t, r, e, i, n) {
            return o(r, h), o(e, h), Ba(this.ptr, t, r.ptr, e.ptr, i, n);
        }
        coCastRayAndGetNormal(t, r, e, i, n) {
            o(r, h), o(e, h);
            const a = Va(this.ptr, t, r.ptr, e.ptr, i, n);
            return a === 0 ? void 0 : Lt.__wrap(a);
        }
        coSetSensor(t, r) {
            qa(this.ptr, t, r);
        }
        coSetRestitution(t, r) {
            Ja(this.ptr, t, r);
        }
        coSetFriction(t, r) {
            Ua(this.ptr, t, r);
        }
        coFrictionCombineRule(t) {
            return Xa(this.ptr, t) >>> 0;
        }
        coSetFrictionCombineRule(t, r) {
            Ka(this.ptr, t, r);
        }
        coRestitutionCombineRule(t) {
            return Ya(this.ptr, t) >>> 0;
        }
        coSetRestitutionCombineRule(t, r) {
            $a(this.ptr, t, r);
        }
        coSetCollisionGroups(t, r) {
            Za(this.ptr, t, r);
        }
        coSetSolverGroups(t, r) {
            Qa(this.ptr, t, r);
        }
        coSetActiveHooks(t, r) {
            to(this.ptr, t, r);
        }
        coSetActiveEvents(t, r) {
            ro(this.ptr, t, r);
        }
        coSetActiveCollisionTypes(t, r) {
            eo(this.ptr, t, r);
        }
        coSetShape(t, r) {
            o(r, m), io(this.ptr, t, r.ptr);
        }
        coSetContactForceEventThreshold(t, r) {
            no(this.ptr, t, r);
        }
        coSetDensity(t, r) {
            so(this.ptr, t, r);
        }
        coSetMass(t, r) {
            ao(this.ptr, t, r);
        }
        coSetMassProperties(t, r, e, i) {
            o(e, h), oo(this.ptr, t, r, e.ptr, i);
        }
        constructor(){
            const t = lo();
            return P.__wrap(t);
        }
        len() {
            return ho(this.ptr) >>> 0;
        }
        contains(t) {
            return Tr(this.ptr, t) !== 0;
        }
        createCollider(t, r, e, i, n, a, c, d, p, u, w, f, b, I, H, B, V, Y, Vt, qt, Ir, pe, jr) {
            try {
                const Jt = S(-16);
                o(r, m), o(e, h), o(i, g), o(c, h), o(jr, M), po(Jt, this.ptr, t, r.ptr, e.ptr, i.ptr, n, a, c.ptr, d, p, u, w, f, b, I, H, B, V, Y, Vt, qt, Ir, pe, jr.ptr);
                var ue = E()[Jt / 4 + 0], we = Ct()[Jt / 8 + 1];
                return ue === 0 ? void 0 : we;
            } finally{
                S(16);
            }
        }
        remove(t, r, e, i) {
            o(r, W), o(e, M), uo(this.ptr, t, r.ptr, e.ptr, i);
        }
        isHandleValid(t) {
            return Tr(this.ptr, t) !== 0;
        }
        forEachColliderHandle(t) {
            try {
                wo(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
    }
    class or {
        static __wrap(t) {
            const r = Object.create(or.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Wc(t);
        }
        collider1() {
            return mt(this.ptr);
        }
        collider2() {
            return Oc(this.ptr);
        }
        total_force() {
            const t = bt(this.ptr);
            return h.__wrap(t);
        }
        total_force_magnitude() {
            return Gt(this.ptr);
        }
        max_force_direction() {
            const t = ft(this.ptr);
            return h.__wrap(t);
        }
        max_force_magnitude() {
            return Bc(this.ptr);
        }
    }
    class cr {
        static __wrap(t) {
            const r = Object.create(cr.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Ro(t);
        }
        normal() {
            const t = Io(this.ptr);
            return h.__wrap(t);
        }
        local_n1() {
            const t = jo(this.ptr);
            return h.__wrap(t);
        }
        local_n2() {
            const t = Po(this.ptr);
            return h.__wrap(t);
        }
        subshape1() {
            return Mo(this.ptr) >>> 0;
        }
        subshape2() {
            return To(this.ptr) >>> 0;
        }
        num_contacts() {
            return xo(this.ptr) >>> 0;
        }
        contact_local_p1(t) {
            const r = Fo(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        contact_local_p2(t) {
            const r = Do(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        contact_dist(t) {
            return Ho(this.ptr, t);
        }
        contact_fid1(t) {
            return Lo(this.ptr, t) >>> 0;
        }
        contact_fid2(t) {
            return ko(this.ptr, t) >>> 0;
        }
        contact_impulse(t) {
            return No(this.ptr, t);
        }
        contact_tangent_impulse(t) {
            return zo(this.ptr, t);
        }
        num_solver_contacts() {
            return Go(this.ptr) >>> 0;
        }
        solver_contact_point(t) {
            const r = Wo(this.ptr, t);
            return r === 0 ? void 0 : h.__wrap(r);
        }
        solver_contact_dist(t) {
            return Oo(this.ptr, t);
        }
        solver_contact_friction(t) {
            return Bo(this.ptr, t);
        }
        solver_contact_restitution(t) {
            return Vo(this.ptr, t);
        }
        solver_contact_tangent_velocity(t) {
            const r = qo(this.ptr, t);
            return h.__wrap(r);
        }
    }
    class lr {
        static __wrap(t) {
            const r = Object.create(lr.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            vl(t);
        }
        collider1() {
            return vo(this.ptr);
        }
        collider2() {
            return Co(this.ptr);
        }
        numContactManifolds() {
            return Ao(this.ptr) >>> 0;
        }
        contactManifold(t) {
            const r = Eo(this.ptr, t);
            return r === 0 ? void 0 : cr.__wrap(r);
        }
    }
    class At {
        static __wrap(t) {
            const r = Object.create(At.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Hc(t);
        }
        constructor(){
            const t = Lc();
            return At.__wrap(t);
        }
        vertices() {
            const t = kc(this.ptr);
            return vt(t);
        }
        colors() {
            const t = Nc(this.ptr);
            return vt(t);
        }
        render(t, r, e, i, n) {
            o(t, M), o(r, P), o(e, G), o(i, O), o(n, J), zc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr);
        }
    }
    class hr {
        static __wrap(t) {
            const r = Object.create(hr.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            dl(t);
        }
        takeGravity() {
            const t = pl(this.ptr);
            return t === 0 ? void 0 : h.__wrap(t);
        }
        takeIntegrationParameters() {
            const t = ul(this.ptr);
            return t === 0 ? void 0 : K.__wrap(t);
        }
        takeIslandManager() {
            const t = wl(this.ptr);
            return t === 0 ? void 0 : W.__wrap(t);
        }
        takeBroadPhase() {
            const t = _l(this.ptr);
            return t === 0 ? void 0 : X.__wrap(t);
        }
        takeNarrowPhase() {
            const t = fl(this.ptr);
            return t === 0 ? void 0 : J.__wrap(t);
        }
        takeBodies() {
            const t = ml(this.ptr);
            return t === 0 ? void 0 : M.__wrap(t);
        }
        takeColliders() {
            const t = bl(this.ptr);
            return t === 0 ? void 0 : P.__wrap(t);
        }
        takeImpulseJoints() {
            const t = yl(this.ptr);
            return t === 0 ? void 0 : G.__wrap(t);
        }
        takeMultibodyJoints() {
            const t = gl(this.ptr);
            return t === 0 ? void 0 : O.__wrap(t);
        }
    }
    class lt {
        static __wrap(t) {
            const r = Object.create(lt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Gc(t);
        }
        constructor(t){
            const r = Vc(t);
            return lt.__wrap(r);
        }
        drainCollisionEvents(t) {
            try {
                qc(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
        drainContactForceEvents(t) {
            try {
                Jc(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
        clear() {
            Uc(this.ptr);
        }
    }
    class z {
        static __wrap(t) {
            const r = Object.create(z.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            mn(t);
        }
        static prismatic(t, r, e, i, n, a) {
            o(t, h), o(r, h), o(e, h);
            const c = bn(t.ptr, r.ptr, e.ptr, i, n, a);
            return c === 0 ? void 0 : z.__wrap(c);
        }
        static fixed(t, r, e, i) {
            o(t, h), o(r, g), o(e, h), o(i, g);
            const n = yn(t.ptr, r.ptr, e.ptr, i.ptr);
            return z.__wrap(n);
        }
        static revolute(t, r) {
            o(t, h), o(r, h);
            const e = gn(t.ptr, r.ptr);
            return e === 0 ? void 0 : z.__wrap(e);
        }
    }
    class G {
        static __wrap(t) {
            const r = Object.create(G.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            qi(t);
        }
        jointType(t) {
            return Ei(this.ptr, t) >>> 0;
        }
        jointBodyHandle1(t) {
            return Ii(this.ptr, t);
        }
        jointBodyHandle2(t) {
            return ji(this.ptr, t);
        }
        jointFrameX1(t) {
            const r = Pi(this.ptr, t);
            return g.__wrap(r);
        }
        jointFrameX2(t) {
            const r = Mi(this.ptr, t);
            return g.__wrap(r);
        }
        jointAnchor1(t) {
            const r = Ti(this.ptr, t);
            return h.__wrap(r);
        }
        jointAnchor2(t) {
            const r = xi(this.ptr, t);
            return h.__wrap(r);
        }
        jointSetAnchor1(t, r) {
            o(r, h), Fi(this.ptr, t, r.ptr);
        }
        jointSetAnchor2(t, r) {
            o(r, h), Di(this.ptr, t, r.ptr);
        }
        jointContactsEnabled(t) {
            return Hi(this.ptr, t) !== 0;
        }
        jointSetContactsEnabled(t, r) {
            Li(this.ptr, t, r);
        }
        jointLimitsEnabled(t, r) {
            return ki(this.ptr, t, r) !== 0;
        }
        jointLimitsMin(t, r) {
            return Ni(this.ptr, t, r);
        }
        jointLimitsMax(t, r) {
            return zi(this.ptr, t, r);
        }
        jointSetLimits(t, r, e, i) {
            Gi(this.ptr, t, r, e, i);
        }
        jointConfigureMotorModel(t, r, e) {
            Wi(this.ptr, t, r, e);
        }
        jointConfigureMotorVelocity(t, r, e, i) {
            Oi(this.ptr, t, r, e, i);
        }
        jointConfigureMotorPosition(t, r, e, i, n) {
            Bi(this.ptr, t, r, e, i, n);
        }
        jointConfigureMotor(t, r, e, i, n, a) {
            Vi(this.ptr, t, r, e, i, n, a);
        }
        constructor(){
            const t = Ji();
            return G.__wrap(t);
        }
        createJoint(t, r, e, i) {
            return o(t, z), Ui(this.ptr, t.ptr, r, e, i);
        }
        remove(t, r) {
            Xi(this.ptr, t, r);
        }
        len() {
            return Ki(this.ptr) >>> 0;
        }
        contains(t) {
            return Yi(this.ptr, t) !== 0;
        }
        forEachJointHandle(t) {
            try {
                $i(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
        forEachJointAttachedToRigidBody(t, r) {
            try {
                Zi(this.ptr, t, j(r));
            } finally{
                y[A++] = void 0;
            }
        }
    }
    class K {
        static __wrap(t) {
            const r = Object.create(K.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Qi(t);
        }
        constructor(){
            const t = tn();
            return K.__wrap(t);
        }
        get dt() {
            return pr(this.ptr);
        }
        get erp() {
            return Lr(this.ptr);
        }
        get allowedLinearError() {
            return ur(this.ptr);
        }
        get predictionDistance() {
            return Gt(this.ptr);
        }
        get maxVelocityIterations() {
            return rn(this.ptr) >>> 0;
        }
        get maxVelocityFrictionIterations() {
            return en(this.ptr) >>> 0;
        }
        get maxStabilizationIterations() {
            return nn(this.ptr) >>> 0;
        }
        get minIslandSize() {
            return sn(this.ptr) >>> 0;
        }
        get maxCcdSubsteps() {
            return an(this.ptr) >>> 0;
        }
        set dt(t) {
            kr(this.ptr, t);
        }
        set erp(t) {
            on(this.ptr, t);
        }
        set allowedLinearError(t) {
            Nr(this.ptr, t);
        }
        set predictionDistance(t) {
            cn(this.ptr, t);
        }
        set maxVelocityIterations(t) {
            ln(this.ptr, t);
        }
        set maxVelocityFrictionIterations(t) {
            hn(this.ptr, t);
        }
        set maxStabilizationIterations(t) {
            dn(this.ptr, t);
        }
        set minIslandSize(t) {
            pn(this.ptr, t);
        }
        set maxCcdSubsteps(t) {
            un(this.ptr, t);
        }
    }
    class W {
        static __wrap(t) {
            const r = Object.create(W.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            wn(t);
        }
        constructor(){
            const t = _n();
            return W.__wrap(t);
        }
        forEachActiveRigidBodyHandle(t) {
            try {
                fn(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
    }
    class Et {
        static __wrap(t) {
            const r = Object.create(Et.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Je(t);
        }
        constructor(t){
            const r = Ue(t);
            return Et.__wrap(r);
        }
        up() {
            const t = _t(this.ptr);
            return h.__wrap(t);
        }
        setUp(t) {
            o(t, h), Xe(this.ptr, t.ptr);
        }
        offset() {
            return Ke(this.ptr);
        }
        setOffset(t) {
            Ye(this.ptr, t);
        }
        slideEnabled() {
            return $e(this.ptr) !== 0;
        }
        setSlideEnabled(t) {
            Ze(this.ptr, t);
        }
        autostepMaxHeight() {
            try {
                const e = S(-16);
                Qe(e, this.ptr);
                var t = E()[e / 4 + 0], r = U()[e / 4 + 1];
                return t === 0 ? void 0 : r;
            } finally{
                S(16);
            }
        }
        autostepMinWidth() {
            try {
                const e = S(-16);
                ti(e, this.ptr);
                var t = E()[e / 4 + 0], r = U()[e / 4 + 1];
                return t === 0 ? void 0 : r;
            } finally{
                S(16);
            }
        }
        autostepIncludesDynamicBodies() {
            const t = ri(this.ptr);
            return t === 16777215 ? void 0 : t !== 0;
        }
        autostepEnabled() {
            return ei(this.ptr) !== 0;
        }
        enableAutostep(t, r, e) {
            ii(this.ptr, t, r, e);
        }
        disableAutostep() {
            ni(this.ptr);
        }
        maxSlopeClimbAngle() {
            return ur(this.ptr);
        }
        setMaxSlopeClimbAngle(t) {
            Nr(this.ptr, t);
        }
        minSlopeSlideAngle() {
            return si(this.ptr);
        }
        setMinSlopeSlideAngle(t) {
            ai(this.ptr, t);
        }
        snapToGroundDistance() {
            try {
                const e = S(-16);
                oi(e, this.ptr);
                var t = E()[e / 4 + 0], r = U()[e / 4 + 1];
                return t === 0 ? void 0 : r;
            } finally{
                S(16);
            }
        }
        enableSnapToGround(t) {
            ci(this.ptr, t);
        }
        disableSnapToGround() {
            li(this.ptr);
        }
        snapToGroundEnabled() {
            return hi(this.ptr) !== 0;
        }
        computeColliderMovement(t, r, e, i, n, a, c, d, p, u, w) {
            try {
                o(r, M), o(e, P), o(i, ht), o(a, h), di(this.ptr, t, r.ptr, e.ptr, i.ptr, n, a.ptr, c, !_(d), _(d) ? 0 : d, p, !_(u), _(u) ? 0 : u, j(w));
            } finally{
                y[A++] = void 0;
            }
        }
        computedMovement() {
            const t = pi(this.ptr);
            return h.__wrap(t);
        }
        computedGrounded() {
            return ui(this.ptr) !== 0;
        }
        numComputedCollisions() {
            return wi(this.ptr) >>> 0;
        }
        computedCollision(t, r) {
            return o(r, ct), _i(this.ptr, t, r.ptr) !== 0;
        }
    }
    class O {
        static __wrap(t) {
            const r = Object.create(O.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Tn(t);
        }
        jointType(t) {
            return Sn(this.ptr, t) >>> 0;
        }
        jointFrameX1(t) {
            const r = Rn(this.ptr, t);
            return g.__wrap(r);
        }
        jointFrameX2(t) {
            const r = vn(this.ptr, t);
            return g.__wrap(r);
        }
        jointAnchor1(t) {
            const r = Cn(this.ptr, t);
            return h.__wrap(r);
        }
        jointAnchor2(t) {
            const r = An(this.ptr, t);
            return h.__wrap(r);
        }
        jointContactsEnabled(t) {
            return En(this.ptr, t) !== 0;
        }
        jointSetContactsEnabled(t, r) {
            In(this.ptr, t, r);
        }
        jointLimitsEnabled(t, r) {
            return jn(this.ptr, t, r) !== 0;
        }
        jointLimitsMin(t, r) {
            return Pn(this.ptr, t, r);
        }
        jointLimitsMax(t, r) {
            return Mn(this.ptr, t, r);
        }
        constructor(){
            const t = xn();
            return O.__wrap(t);
        }
        createJoint(t, r, e, i) {
            return o(t, z), Fn(this.ptr, t.ptr, r, e, i);
        }
        remove(t, r) {
            Dn(this.ptr, t, r);
        }
        contains(t) {
            return Hn(this.ptr, t) !== 0;
        }
        forEachJointHandle(t) {
            try {
                Ln(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
        forEachJointAttachedToRigidBody(t, r) {
            try {
                kn(this.ptr, t, j(r));
            } finally{
                y[A++] = void 0;
            }
        }
    }
    class J {
        static __wrap(t) {
            const r = Object.create(J.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            fo(t);
        }
        constructor(){
            const t = mo();
            return J.__wrap(t);
        }
        contacts_with(t, r) {
            bo(this.ptr, t, T(r));
        }
        contact_pair(t, r) {
            const e = yo(this.ptr, t, r);
            return e === 0 ? void 0 : lr.__wrap(e);
        }
        intersections_with(t, r) {
            go(this.ptr, t, T(r));
        }
        intersection_pair(t, r) {
            return So(this.ptr, t, r) !== 0;
        }
    }
    class It {
        static __wrap(t) {
            const r = Object.create(It.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Xc(t);
        }
        constructor(){
            const t = Kc();
            return It.__wrap(t);
        }
        step(t, r, e, i, n, a, c, d, p, u) {
            o(t, h), o(r, K), o(e, W), o(i, X), o(n, J), o(a, M), o(c, P), o(d, G), o(p, O), o(u, rt), Yc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c.ptr, d.ptr, p.ptr, u.ptr);
        }
        stepWithEvents(t, r, e, i, n, a, c, d, p, u, w, f, b, I) {
            o(t, h), o(r, K), o(e, W), o(i, X), o(n, J), o(a, M), o(c, P), o(d, G), o(p, O), o(u, rt), o(w, lt), $c(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c.ptr, d.ptr, p.ptr, u.ptr, w.ptr, T(f), T(b), T(I));
        }
    }
    class jt {
        static __wrap(t) {
            const r = Object.create(jt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Xo(t);
        }
        colliderHandle() {
            return mt(this.ptr);
        }
        point() {
            const t = bt(this.ptr);
            return h.__wrap(t);
        }
        isInside() {
            return Ko(this.ptr) !== 0;
        }
        featureType() {
            return zr(this.ptr) >>> 0;
        }
        featureId() {
            try {
                const e = S(-16);
                Gr(e, this.ptr);
                var t = E()[e / 4 + 0], r = E()[e / 4 + 1];
                return t === 0 ? void 0 : r >>> 0;
            } finally{
                S(16);
            }
        }
    }
    class Dt {
        static __wrap(t) {
            const r = Object.create(Dt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Jo(t);
        }
        point() {
            const t = _t(this.ptr);
            return h.__wrap(t);
        }
        isInside() {
            return Uo(this.ptr) !== 0;
        }
    }
    class ht {
        static __wrap(t) {
            const r = Object.create(ht.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Zc(t);
        }
        constructor(){
            const t = Qc();
            return ht.__wrap(t);
        }
        update(t, r) {
            o(t, M), o(r, P), tl(this.ptr, t.ptr, r.ptr);
        }
        castRay(t, r, e, i, n, a, c, d, p, u, w) {
            try {
                o(t, M), o(r, P), o(e, h), o(i, h);
                const f = rl(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n, a, c, !_(d), _(d) ? 0 : d, !_(p), _(p) ? 0 : p, !_(u), _(u) ? 0 : u, j(w));
                return f === 0 ? void 0 : dr.__wrap(f);
            } finally{
                y[A++] = void 0;
            }
        }
        castRayAndGetNormal(t, r, e, i, n, a, c, d, p, u, w) {
            try {
                o(t, M), o(r, P), o(e, h), o(i, h);
                const f = el(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n, a, c, !_(d), _(d) ? 0 : d, !_(p), _(p) ? 0 : p, !_(u), _(u) ? 0 : u, j(w));
                return f === 0 ? void 0 : Ht.__wrap(f);
            } finally{
                y[A++] = void 0;
            }
        }
        intersectionsWithRay(t, r, e, i, n, a, c, d, p, u, w, f) {
            try {
                o(t, M), o(r, P), o(e, h), o(i, h), il(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n, a, j(c), d, !_(p), _(p) ? 0 : p, !_(u), _(u) ? 0 : u, !_(w), _(w) ? 0 : w, j(f));
            } finally{
                y[A++] = void 0, y[A++] = void 0;
            }
        }
        intersectionWithShape(t, r, e, i, n, a, c, d, p, u) {
            try {
                const b = S(-16);
                o(t, M), o(r, P), o(e, h), o(i, g), o(n, m), nl(b, this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a, !_(c), _(c) ? 0 : c, !_(d), _(d) ? 0 : d, !_(p), _(p) ? 0 : p, j(u));
                var w = E()[b / 4 + 0], f = Ct()[b / 8 + 1];
                return w === 0 ? void 0 : f;
            } finally{
                S(16), y[A++] = void 0;
            }
        }
        projectPoint(t, r, e, i, n, a, c, d, p) {
            try {
                o(t, M), o(r, P), o(e, h);
                const u = sl(this.ptr, t.ptr, r.ptr, e.ptr, i, n, !_(a), _(a) ? 0 : a, !_(c), _(c) ? 0 : c, !_(d), _(d) ? 0 : d, j(p));
                return u === 0 ? void 0 : jt.__wrap(u);
            } finally{
                y[A++] = void 0;
            }
        }
        projectPointAndGetFeature(t, r, e, i, n, a, c, d) {
            try {
                o(t, M), o(r, P), o(e, h);
                const p = al(this.ptr, t.ptr, r.ptr, e.ptr, i, !_(n), _(n) ? 0 : n, !_(a), _(a) ? 0 : a, !_(c), _(c) ? 0 : c, j(d));
                return p === 0 ? void 0 : jt.__wrap(p);
            } finally{
                y[A++] = void 0;
            }
        }
        intersectionsWithPoint(t, r, e, i, n, a, c, d, p) {
            try {
                o(t, M), o(r, P), o(e, h), ol(this.ptr, t.ptr, r.ptr, e.ptr, j(i), n, !_(a), _(a) ? 0 : a, !_(c), _(c) ? 0 : c, !_(d), _(d) ? 0 : d, j(p));
            } finally{
                y[A++] = void 0, y[A++] = void 0;
            }
        }
        castShape(t, r, e, i, n, a, c, d, p, u, w, f, b) {
            try {
                o(t, M), o(r, P), o(e, h), o(i, g), o(n, h), o(a, m);
                const I = cl(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c, d, p, !_(u), _(u) ? 0 : u, !_(w), _(w) ? 0 : w, !_(f), _(f) ? 0 : f, j(b));
                return I === 0 ? void 0 : kt.__wrap(I);
            } finally{
                y[A++] = void 0;
            }
        }
        intersectionsWithShape(t, r, e, i, n, a, c, d, p, u, w) {
            try {
                o(t, M), o(r, P), o(e, h), o(i, g), o(n, m), ll(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, j(a), c, !_(d), _(d) ? 0 : d, !_(p), _(p) ? 0 : p, !_(u), _(u) ? 0 : u, j(w));
            } finally{
                y[A++] = void 0, y[A++] = void 0;
            }
        }
        collidersWithAabbIntersectingAabb(t, r, e) {
            try {
                o(t, h), o(r, h), hl(this.ptr, t.ptr, r.ptr, j(e));
            } finally{
                y[A++] = void 0;
            }
        }
    }
    class Ht {
        static __wrap(t) {
            const r = Object.create(Ht.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Cl(t);
        }
        colliderHandle() {
            return mt(this.ptr);
        }
        normal() {
            const t = zt(this.ptr);
            return h.__wrap(t);
        }
        toi() {
            return ur(this.ptr);
        }
        featureType() {
            return Zo(this.ptr) >>> 0;
        }
        featureId() {
            try {
                const e = S(-16);
                Qo(e, this.ptr);
                var t = E()[e / 4 + 0], r = E()[e / 4 + 1];
                return t === 0 ? void 0 : r >>> 0;
            } finally{
                S(16);
            }
        }
    }
    class dr {
        static __wrap(t) {
            const r = Object.create(dr.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Al(t);
        }
        colliderHandle() {
            return mt(this.ptr);
        }
        toi() {
            return Lr(this.ptr);
        }
    }
    class Lt {
        static __wrap(t) {
            const r = Object.create(Lt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Yo(t);
        }
        normal() {
            const t = _t(this.ptr);
            return h.__wrap(t);
        }
        toi() {
            return $o(this.ptr);
        }
        featureType() {
            return zr(this.ptr) >>> 0;
        }
        featureId() {
            try {
                const e = S(-16);
                Gr(e, this.ptr);
                var t = E()[e / 4 + 0], r = E()[e / 4 + 1];
                return t === 0 ? void 0 : r >>> 0;
            } finally{
                S(16);
            }
        }
    }
    class M {
        static __wrap(t) {
            const r = Object.create(M.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Vs(t);
        }
        rbTranslation(t) {
            const r = Nn(this.ptr, t);
            return h.__wrap(r);
        }
        rbRotation(t) {
            const r = zn(this.ptr, t);
            return g.__wrap(r);
        }
        rbSleep(t) {
            Gn(this.ptr, t);
        }
        rbIsSleeping(t) {
            return Wn(this.ptr, t) !== 0;
        }
        rbIsMoving(t) {
            return On(this.ptr, t) !== 0;
        }
        rbNextTranslation(t) {
            const r = Bn(this.ptr, t);
            return h.__wrap(r);
        }
        rbNextRotation(t) {
            const r = Vn(this.ptr, t);
            return g.__wrap(r);
        }
        rbSetTranslation(t, r, e, i) {
            qn(this.ptr, t, r, e, i);
        }
        rbSetRotation(t, r, e) {
            Jn(this.ptr, t, r, e);
        }
        rbSetLinvel(t, r, e) {
            o(r, h), Un(this.ptr, t, r.ptr, e);
        }
        rbSetAngvel(t, r, e) {
            Xn(this.ptr, t, r, e);
        }
        rbSetNextKinematicTranslation(t, r, e) {
            Kn(this.ptr, t, r, e);
        }
        rbSetNextKinematicRotation(t, r) {
            Yn(this.ptr, t, r);
        }
        rbRecomputeMassPropertiesFromColliders(t, r) {
            o(r, P), $n(this.ptr, t, r.ptr);
        }
        rbSetAdditionalMass(t, r, e) {
            Zn(this.ptr, t, r, e);
        }
        rbSetAdditionalMassProperties(t, r, e, i, n) {
            o(e, h), Qn(this.ptr, t, r, e.ptr, i, n);
        }
        rbLinvel(t) {
            const r = ts(this.ptr, t);
            return h.__wrap(r);
        }
        rbAngvel(t) {
            return rs(this.ptr, t);
        }
        rbLockTranslations(t, r, e) {
            es(this.ptr, t, r, e);
        }
        rbSetEnabledTranslations(t, r, e, i) {
            is(this.ptr, t, r, e, i);
        }
        rbLockRotations(t, r, e) {
            ns(this.ptr, t, r, e);
        }
        rbDominanceGroup(t) {
            return ss(this.ptr, t);
        }
        rbSetDominanceGroup(t, r) {
            as(this.ptr, t, r);
        }
        rbEnableCcd(t, r) {
            os(this.ptr, t, r);
        }
        rbMass(t) {
            return cs(this.ptr, t);
        }
        rbInvMass(t) {
            return ls(this.ptr, t);
        }
        rbEffectiveInvMass(t) {
            const r = hs(this.ptr, t);
            return h.__wrap(r);
        }
        rbLocalCom(t) {
            const r = ds(this.ptr, t);
            return h.__wrap(r);
        }
        rbWorldCom(t) {
            const r = ps(this.ptr, t);
            return h.__wrap(r);
        }
        rbInvPrincipalInertiaSqrt(t) {
            return us(this.ptr, t);
        }
        rbPrincipalInertia(t) {
            return ws(this.ptr, t);
        }
        rbEffectiveWorldInvInertiaSqrt(t) {
            return _s(this.ptr, t);
        }
        rbEffectiveAngularInertia(t) {
            return fs(this.ptr, t);
        }
        rbWakeUp(t) {
            ms(this.ptr, t);
        }
        rbIsCcdEnabled(t) {
            return bs(this.ptr, t) !== 0;
        }
        rbNumColliders(t) {
            return ys(this.ptr, t) >>> 0;
        }
        rbCollider(t, r) {
            return gs(this.ptr, t, r);
        }
        rbBodyType(t) {
            return Ss(this.ptr, t) >>> 0;
        }
        rbSetBodyType(t, r, e) {
            Rs(this.ptr, t, r, e);
        }
        rbIsFixed(t) {
            return vs(this.ptr, t) !== 0;
        }
        rbIsKinematic(t) {
            return Cs(this.ptr, t) !== 0;
        }
        rbIsDynamic(t) {
            return As(this.ptr, t) !== 0;
        }
        rbLinearDamping(t) {
            return Es(this.ptr, t);
        }
        rbAngularDamping(t) {
            return Is(this.ptr, t);
        }
        rbSetLinearDamping(t, r) {
            js(this.ptr, t, r);
        }
        rbSetAngularDamping(t, r) {
            Ps(this.ptr, t, r);
        }
        rbSetEnabled(t, r) {
            Ms(this.ptr, t, r);
        }
        rbIsEnabled(t) {
            return Ts(this.ptr, t) !== 0;
        }
        rbGravityScale(t) {
            return xs(this.ptr, t);
        }
        rbSetGravityScale(t, r, e) {
            Fs(this.ptr, t, r, e);
        }
        rbResetForces(t, r) {
            Ds(this.ptr, t, r);
        }
        rbResetTorques(t, r) {
            Hs(this.ptr, t, r);
        }
        rbAddForce(t, r, e) {
            o(r, h), Ls(this.ptr, t, r.ptr, e);
        }
        rbApplyImpulse(t, r, e) {
            o(r, h), ks(this.ptr, t, r.ptr, e);
        }
        rbAddTorque(t, r, e) {
            Ns(this.ptr, t, r, e);
        }
        rbApplyTorqueImpulse(t, r, e) {
            zs(this.ptr, t, r, e);
        }
        rbAddForceAtPoint(t, r, e, i) {
            o(r, h), o(e, h), Gs(this.ptr, t, r.ptr, e.ptr, i);
        }
        rbApplyImpulseAtPoint(t, r, e, i) {
            o(r, h), o(e, h), Ws(this.ptr, t, r.ptr, e.ptr, i);
        }
        rbUserData(t) {
            return Os(this.ptr, t) >>> 0;
        }
        rbSetUserData(t, r) {
            Bs(this.ptr, t, r);
        }
        constructor(){
            const t = qs();
            return M.__wrap(t);
        }
        createRigidBody(t, r, e, i, n, a, c, d, p, u, w, f, b, I, H, B, V, Y, Vt, qt) {
            return o(r, h), o(e, g), o(c, h), o(d, h), Js(this.ptr, t, r.ptr, e.ptr, i, n, a, c.ptr, d.ptr, p, u, w, f, b, I, H, B, V, Y, Vt, qt);
        }
        remove(t, r, e, i, n) {
            o(r, W), o(e, P), o(i, G), o(n, O), Us(this.ptr, t, r.ptr, e.ptr, i.ptr, n.ptr);
        }
        len() {
            return Xs(this.ptr) >>> 0;
        }
        contains(t) {
            return Ks(this.ptr, t) !== 0;
        }
        forEachRigidBodyHandle(t) {
            try {
                Ys(this.ptr, j(t));
            } finally{
                y[A++] = void 0;
            }
        }
        propagateModifiedBodyPositionsToColliders(t) {
            o(t, P), $s(this.ptr, t.ptr);
        }
    }
    class g {
        static __wrap(t) {
            const r = Object.create(g.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Ec(t);
        }
        static identity() {
            const t = Ic();
            return g.__wrap(t);
        }
        static fromAngle(t) {
            const r = jc(t);
            return g.__wrap(r);
        }
        get im() {
            return Wr(this.ptr);
        }
        get re() {
            return pr(this.ptr);
        }
        get angle() {
            return Pc(this.ptr);
        }
    }
    class Pt {
        static __wrap(t) {
            const r = Object.create(Pt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Pl(t);
        }
        constructor(){
            const t = jl();
            return Pt.__wrap(t);
        }
        serializeAll(t, r, e, i, n, a, c, d, p) {
            o(t, h), o(r, K), o(e, W), o(i, X), o(n, J), o(a, M), o(c, P), o(d, G), o(p, O);
            const u = Sl(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c.ptr, d.ptr, p.ptr);
            return vt(u);
        }
        deserializeAll(t) {
            const r = Rl(this.ptr, T(t));
            return r === 0 ? void 0 : hr.__wrap(r);
        }
    }
    class m {
        static __wrap(t) {
            const r = Object.create(m.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            tc(t);
        }
        static cuboid(t, r) {
            const e = rc(t, r);
            return m.__wrap(e);
        }
        static roundCuboid(t, r, e) {
            const i = ec(t, r, e);
            return m.__wrap(i);
        }
        static ball(t) {
            const r = ic(t);
            return m.__wrap(r);
        }
        static halfspace(t) {
            o(t, h);
            const r = nc(t.ptr);
            return m.__wrap(r);
        }
        static capsule(t, r) {
            const e = sc(t, r);
            return m.__wrap(e);
        }
        static polyline(t, r) {
            const e = $(t, q), i = L, n = Mr(r, q), c = ac(e, i, n, L);
            return m.__wrap(c);
        }
        static trimesh(t, r) {
            const e = $(t, q), i = L, n = Mr(r, q), c = oc(e, i, n, L);
            return m.__wrap(c);
        }
        static heightfield(t, r) {
            const e = $(t, q), i = L;
            o(r, h);
            const n = cc(e, i, r.ptr);
            return m.__wrap(n);
        }
        static segment(t, r) {
            o(t, h), o(r, h);
            const e = lc(t.ptr, r.ptr);
            return m.__wrap(e);
        }
        static triangle(t, r, e) {
            o(t, h), o(r, h), o(e, h);
            const i = hc(t.ptr, r.ptr, e.ptr);
            return m.__wrap(i);
        }
        static roundTriangle(t, r, e, i) {
            o(t, h), o(r, h), o(e, h);
            const n = dc(t.ptr, r.ptr, e.ptr, i);
            return m.__wrap(n);
        }
        static convexHull(t) {
            const r = $(t, q), i = pc(r, L);
            return i === 0 ? void 0 : m.__wrap(i);
        }
        static roundConvexHull(t, r) {
            const e = $(t, q), n = uc(e, L, r);
            return n === 0 ? void 0 : m.__wrap(n);
        }
        static convexPolyline(t) {
            const r = $(t, q), i = wc(r, L);
            return i === 0 ? void 0 : m.__wrap(i);
        }
        static roundConvexPolyline(t, r) {
            const e = $(t, q), n = _c(e, L, r);
            return n === 0 ? void 0 : m.__wrap(n);
        }
        castShape(t, r, e, i, n, a, c, d, p) {
            o(t, h), o(r, g), o(e, h), o(i, m), o(n, h), o(a, g), o(c, h);
            const u = fc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a.ptr, c.ptr, d, p);
            return u === 0 ? void 0 : Nt.__wrap(u);
        }
        intersectsShape(t, r, e, i, n) {
            return o(t, h), o(r, g), o(e, m), o(i, h), o(n, g), mc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr) !== 0;
        }
        contactShape(t, r, e, i, n, a) {
            o(t, h), o(r, g), o(e, m), o(i, h), o(n, g);
            const c = bc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n.ptr, a);
            return c === 0 ? void 0 : dt.__wrap(c);
        }
        containsPoint(t, r, e) {
            return o(t, h), o(r, g), o(e, h), yc(this.ptr, t.ptr, r.ptr, e.ptr) !== 0;
        }
        projectPoint(t, r, e, i) {
            o(t, h), o(r, g), o(e, h);
            const n = gc(this.ptr, t.ptr, r.ptr, e.ptr, i);
            return Dt.__wrap(n);
        }
        intersectsRay(t, r, e, i, n) {
            return o(t, h), o(r, g), o(e, h), o(i, h), Sc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n) !== 0;
        }
        castRay(t, r, e, i, n, a) {
            return o(t, h), o(r, g), o(e, h), o(i, h), Rc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n, a);
        }
        castRayAndGetNormal(t, r, e, i, n, a) {
            o(t, h), o(r, g), o(e, h), o(i, h);
            const c = vc(this.ptr, t.ptr, r.ptr, e.ptr, i.ptr, n, a);
            return c === 0 ? void 0 : Lt.__wrap(c);
        }
    }
    class kt {
        static __wrap(t) {
            const r = Object.create(kt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Cc(t);
        }
        colliderHandle() {
            return mt(this.ptr);
        }
        toi() {
            return Ac(this.ptr);
        }
        witness1() {
            const t = zt(this.ptr);
            return h.__wrap(t);
        }
        witness2() {
            const t = bt(this.ptr);
            return h.__wrap(t);
        }
        normal1() {
            const t = ft(this.ptr);
            return h.__wrap(t);
        }
        normal2() {
            const t = Hr(this.ptr);
            return h.__wrap(t);
        }
    }
    class dt {
        static __wrap(t) {
            const r = Object.create(dt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            _o(t);
        }
        distance() {
            return Gt(this.ptr);
        }
        point1() {
            const t = _t(this.ptr);
            return h.__wrap(t);
        }
        point2() {
            const t = zt(this.ptr);
            return h.__wrap(t);
        }
        normal1() {
            const t = bt(this.ptr);
            return h.__wrap(t);
        }
        normal2() {
            const t = ft(this.ptr);
            return h.__wrap(t);
        }
    }
    class Nt {
        static __wrap(t) {
            const r = Object.create(Nt.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            Il(t);
        }
        toi() {
            return Gt(this.ptr);
        }
        witness1() {
            const t = _t(this.ptr);
            return h.__wrap(t);
        }
        witness2() {
            const t = zt(this.ptr);
            return h.__wrap(t);
        }
        normal1() {
            const t = bt(this.ptr);
            return h.__wrap(t);
        }
        normal2() {
            const t = ft(this.ptr);
            return h.__wrap(t);
        }
    }
    class h {
        static __wrap(t) {
            const r = Object.create(h.prototype);
            return r.ptr = t, r;
        }
        __destroy_into_raw() {
            const t = this.ptr;
            return this.ptr = 0, t;
        }
        free() {
            const t = this.__destroy_into_raw();
            El(t);
        }
        static zero() {
            const t = Mc();
            return h.__wrap(t);
        }
        constructor(t, r){
            const e = Tc(t, r);
            return h.__wrap(e);
        }
        get x() {
            return pr(this.ptr);
        }
        set x(t) {
            kr(this.ptr, t);
        }
        get y() {
            return Wr(this.ptr);
        }
        set y(t) {
            xc(this.ptr, t);
        }
        xy() {
            const t = Fc(this.ptr);
            return h.__wrap(t);
        }
        yx() {
            const t = Dc(this.ptr);
            return h.__wrap(t);
        }
    }
    function Re(s) {
        vt(s);
    }
    function ve(s) {
        return T(s);
    }
    function Ce(s, t) {
        const r = R(t), e = typeof r == "number" ? r : void 0;
        Ct()[s / 8 + 1] = _(e) ? 0 : e, E()[s / 4 + 0] = !_(e);
    }
    function Ae(s) {
        const t = R(s);
        return typeof t == "boolean" ? t ? 1 : 0 : 2;
    }
    function Ee(s) {
        return typeof R(s) == "function";
    }
    function Ie(s) {
        const t = Ht.__wrap(s);
        return T(t);
    }
    function je(s) {
        const t = or.__wrap(s);
        return T(t);
    }
    function Pe() {
        return ar(function(s, t, r) {
            const e = R(s).call(R(t), R(r));
            return T(e);
        }, arguments);
    }
    function Me() {
        return ar(function(s, t, r, e) {
            const i = R(s).call(R(t), R(r), R(e));
            return T(i);
        }, arguments);
    }
    function Te() {
        return ar(function(s, t, r, e, i) {
            const n = R(s).call(R(t), R(r), R(e), R(i));
            return T(n);
        }, arguments);
    }
    function xe(s, t, r, e) {
        const i = R(s).bind(R(t), R(r), R(e));
        return T(i);
    }
    function Fe(s) {
        const t = R(s).buffer;
        return T(t);
    }
    function De(s, t, r) {
        const e = new Uint8Array(R(s), t >>> 0, r >>> 0);
        return T(e);
    }
    function He(s) {
        const t = new Uint8Array(R(s));
        return T(t);
    }
    function Le(s, t, r) {
        R(s).set(R(t), r >>> 0);
    }
    function ke(s) {
        return R(s).length;
    }
    function Ne(s, t, r) {
        const e = new Float32Array(R(s), t >>> 0, r >>> 0);
        return T(e);
    }
    function ze(s, t, r) {
        R(s).set(R(t), r >>> 0);
    }
    function Ge(s) {
        return R(s).length;
    }
    function We(s) {
        const t = new Float32Array(s >>> 0);
        return T(t);
    }
    function Oe(s, t) {
        throw new Error(Fr(s, t));
    }
    function Be() {
        return T(nt);
    }
    URL = globalThis.URL;
    const Ve = await fe({
        "./rapier_wasm2d_bg.js": {
            __wbindgen_object_drop_ref: Re,
            __wbindgen_number_new: ve,
            __wbindgen_number_get: Ce,
            __wbindgen_boolean_get: Ae,
            __wbindgen_is_function: Ee,
            __wbg_rawraycolliderintersection_new: Ie,
            __wbg_rawcontactforceevent_new: je,
            __wbg_call_168da88779e35f61: Pe,
            __wbg_call_3999bee59e9f7719: Me,
            __wbg_call_e1f72c051cdab859: Te,
            __wbg_bind_10dfe70e95d2a480: xe,
            __wbg_buffer_3f3d764d4747d564: Fe,
            __wbg_newwithbyteoffsetandlength_d9aa266703cb98be: De,
            __wbg_new_8c3f0052272a457a: He,
            __wbg_set_83db9690f9353e79: Le,
            __wbg_length_9e1ae1900cb0fbd5: ke,
            __wbg_newwithbyteoffsetandlength_be22e5fcf4f69ab4: Ne,
            __wbg_set_0e0314cf6675c1b9: ze,
            __wbg_length_9a2deed95d22668d: Ge,
            __wbg_newwithlength_a7168e4a1e8f5e12: We,
            __wbindgen_throw: Oe,
            __wbindgen_memory: Be
        }
    }, _e), { memory: nt, version: qe, __wbg_rawkinematiccharactercontroller_free: Je, rawkinematiccharactercontroller_new: Ue, rawkinematiccharactercontroller_up: _t, rawkinematiccharactercontroller_setUp: Xe, rawkinematiccharactercontroller_offset: Ke, rawkinematiccharactercontroller_setOffset: Ye, rawkinematiccharactercontroller_slideEnabled: $e, rawkinematiccharactercontroller_setSlideEnabled: Ze, rawkinematiccharactercontroller_autostepMaxHeight: Qe, rawkinematiccharactercontroller_autostepMinWidth: ti, rawkinematiccharactercontroller_autostepIncludesDynamicBodies: ri, rawkinematiccharactercontroller_autostepEnabled: ei, rawkinematiccharactercontroller_enableAutostep: ii, rawkinematiccharactercontroller_disableAutostep: ni, rawkinematiccharactercontroller_minSlopeSlideAngle: si, rawkinematiccharactercontroller_setMinSlopeSlideAngle: ai, rawkinematiccharactercontroller_snapToGroundDistance: oi, rawkinematiccharactercontroller_enableSnapToGround: ci, rawkinematiccharactercontroller_disableSnapToGround: li, rawkinematiccharactercontroller_snapToGroundEnabled: hi, rawkinematiccharactercontroller_computeColliderMovement: di, rawkinematiccharactercontroller_computedMovement: pi, rawkinematiccharactercontroller_computedGrounded: ui, rawkinematiccharactercontroller_numComputedCollisions: wi, rawkinematiccharactercontroller_computedCollision: _i, __wbg_rawcharactercollision_free: fi, rawcharactercollision_new: mi, rawcharactercollision_handle: bi, rawcharactercollision_translationApplied: ft, rawcharactercollision_translationRemaining: Hr, rawcharactercollision_toi: yi, rawcharactercollision_worldWitness1: gi, rawcharactercollision_worldWitness2: Si, rawcharactercollision_worldNormal1: Ri, rawcharactercollision_worldNormal2: vi, __wbg_rawccdsolver_free: Ci, rawccdsolver_new: Ai, rawimpulsejointset_jointType: Ei, rawimpulsejointset_jointBodyHandle1: Ii, rawimpulsejointset_jointBodyHandle2: ji, rawimpulsejointset_jointFrameX1: Pi, rawimpulsejointset_jointFrameX2: Mi, rawimpulsejointset_jointAnchor1: Ti, rawimpulsejointset_jointAnchor2: xi, rawimpulsejointset_jointSetAnchor1: Fi, rawimpulsejointset_jointSetAnchor2: Di, rawimpulsejointset_jointContactsEnabled: Hi, rawimpulsejointset_jointSetContactsEnabled: Li, rawimpulsejointset_jointLimitsEnabled: ki, rawimpulsejointset_jointLimitsMin: Ni, rawimpulsejointset_jointLimitsMax: zi, rawimpulsejointset_jointSetLimits: Gi, rawimpulsejointset_jointConfigureMotorModel: Wi, rawimpulsejointset_jointConfigureMotorVelocity: Oi, rawimpulsejointset_jointConfigureMotorPosition: Bi, rawimpulsejointset_jointConfigureMotor: Vi, __wbg_rawimpulsejointset_free: qi, rawimpulsejointset_new: Ji, rawimpulsejointset_createJoint: Ui, rawimpulsejointset_remove: Xi, rawimpulsejointset_len: Ki, rawimpulsejointset_contains: Yi, rawimpulsejointset_forEachJointHandle: $i, rawimpulsejointset_forEachJointAttachedToRigidBody: Zi, __wbg_rawintegrationparameters_free: Qi, rawintegrationparameters_new: tn, rawintegrationparameters_dt: pr, rawintegrationparameters_erp: Lr, rawintegrationparameters_allowedLinearError: ur, rawintegrationparameters_maxVelocityIterations: rn, rawintegrationparameters_maxVelocityFrictionIterations: en, rawintegrationparameters_maxStabilizationIterations: nn, rawintegrationparameters_minIslandSize: sn, rawintegrationparameters_maxCcdSubsteps: an, rawintegrationparameters_set_dt: kr, rawintegrationparameters_set_erp: on, rawintegrationparameters_set_allowedLinearError: Nr, rawintegrationparameters_set_predictionDistance: cn, rawintegrationparameters_set_maxVelocityIterations: ln, rawintegrationparameters_set_maxVelocityFrictionIterations: hn, rawintegrationparameters_set_maxStabilizationIterations: dn, rawintegrationparameters_set_minIslandSize: pn, rawintegrationparameters_set_maxCcdSubsteps: un, __wbg_rawislandmanager_free: wn, rawislandmanager_new: _n, rawislandmanager_forEachActiveRigidBodyHandle: fn, __wbg_rawgenericjoint_free: mn, rawgenericjoint_prismatic: bn, rawgenericjoint_fixed: yn, rawgenericjoint_revolute: gn, rawmultibodyjointset_jointType: Sn, rawmultibodyjointset_jointFrameX1: Rn, rawmultibodyjointset_jointFrameX2: vn, rawmultibodyjointset_jointAnchor1: Cn, rawmultibodyjointset_jointAnchor2: An, rawmultibodyjointset_jointContactsEnabled: En, rawmultibodyjointset_jointSetContactsEnabled: In, rawmultibodyjointset_jointLimitsEnabled: jn, rawmultibodyjointset_jointLimitsMin: Pn, rawmultibodyjointset_jointLimitsMax: Mn, __wbg_rawmultibodyjointset_free: Tn, rawmultibodyjointset_new: xn, rawmultibodyjointset_createJoint: Fn, rawmultibodyjointset_remove: Dn, rawmultibodyjointset_contains: Hn, rawmultibodyjointset_forEachJointHandle: Ln, rawmultibodyjointset_forEachJointAttachedToRigidBody: kn, rawrigidbodyset_rbTranslation: Nn, rawrigidbodyset_rbRotation: zn, rawrigidbodyset_rbSleep: Gn, rawrigidbodyset_rbIsSleeping: Wn, rawrigidbodyset_rbIsMoving: On, rawrigidbodyset_rbNextTranslation: Bn, rawrigidbodyset_rbNextRotation: Vn, rawrigidbodyset_rbSetTranslation: qn, rawrigidbodyset_rbSetRotation: Jn, rawrigidbodyset_rbSetLinvel: Un, rawrigidbodyset_rbSetAngvel: Xn, rawrigidbodyset_rbSetNextKinematicTranslation: Kn, rawrigidbodyset_rbSetNextKinematicRotation: Yn, rawrigidbodyset_rbRecomputeMassPropertiesFromColliders: $n, rawrigidbodyset_rbSetAdditionalMass: Zn, rawrigidbodyset_rbSetAdditionalMassProperties: Qn, rawrigidbodyset_rbLinvel: ts, rawrigidbodyset_rbAngvel: rs, rawrigidbodyset_rbLockTranslations: es, rawrigidbodyset_rbSetEnabledTranslations: is, rawrigidbodyset_rbLockRotations: ns, rawrigidbodyset_rbDominanceGroup: ss, rawrigidbodyset_rbSetDominanceGroup: as, rawrigidbodyset_rbEnableCcd: os, rawrigidbodyset_rbMass: cs, rawrigidbodyset_rbInvMass: ls, rawrigidbodyset_rbEffectiveInvMass: hs, rawrigidbodyset_rbLocalCom: ds, rawrigidbodyset_rbWorldCom: ps, rawrigidbodyset_rbInvPrincipalInertiaSqrt: us, rawrigidbodyset_rbPrincipalInertia: ws, rawrigidbodyset_rbEffectiveWorldInvInertiaSqrt: _s, rawrigidbodyset_rbEffectiveAngularInertia: fs, rawrigidbodyset_rbWakeUp: ms, rawrigidbodyset_rbIsCcdEnabled: bs, rawrigidbodyset_rbNumColliders: ys, rawrigidbodyset_rbCollider: gs, rawrigidbodyset_rbBodyType: Ss, rawrigidbodyset_rbSetBodyType: Rs, rawrigidbodyset_rbIsFixed: vs, rawrigidbodyset_rbIsKinematic: Cs, rawrigidbodyset_rbIsDynamic: As, rawrigidbodyset_rbLinearDamping: Es, rawrigidbodyset_rbAngularDamping: Is, rawrigidbodyset_rbSetLinearDamping: js, rawrigidbodyset_rbSetAngularDamping: Ps, rawrigidbodyset_rbSetEnabled: Ms, rawrigidbodyset_rbIsEnabled: Ts, rawrigidbodyset_rbGravityScale: xs, rawrigidbodyset_rbSetGravityScale: Fs, rawrigidbodyset_rbResetForces: Ds, rawrigidbodyset_rbResetTorques: Hs, rawrigidbodyset_rbAddForce: Ls, rawrigidbodyset_rbApplyImpulse: ks, rawrigidbodyset_rbAddTorque: Ns, rawrigidbodyset_rbApplyTorqueImpulse: zs, rawrigidbodyset_rbAddForceAtPoint: Gs, rawrigidbodyset_rbApplyImpulseAtPoint: Ws, rawrigidbodyset_rbUserData: Os, rawrigidbodyset_rbSetUserData: Bs, __wbg_rawrigidbodyset_free: Vs, rawrigidbodyset_new: qs, rawrigidbodyset_createRigidBody: Js, rawrigidbodyset_remove: Us, rawrigidbodyset_len: Xs, rawrigidbodyset_contains: Ks, rawrigidbodyset_forEachRigidBodyHandle: Ys, rawrigidbodyset_propagateModifiedBodyPositionsToColliders: $s, __wbg_rawbroadphase_free: Zs, rawbroadphase_new: Qs, rawcolliderset_coTranslation: ta, rawcolliderset_coRotation: ra, rawcolliderset_coSetTranslation: ea, rawcolliderset_coSetTranslationWrtParent: ia, rawcolliderset_coSetRotation: na, rawcolliderset_coSetRotationWrtParent: sa, rawcolliderset_coIsSensor: aa, rawcolliderset_coShapeType: oa, rawcolliderset_coHalfspaceNormal: ca, rawcolliderset_coHalfExtents: la, rawcolliderset_coSetHalfExtents: ha, rawcolliderset_coRadius: da, rawcolliderset_coSetRadius: pa, rawcolliderset_coHalfHeight: ua, rawcolliderset_coSetHalfHeight: wa, rawcolliderset_coRoundRadius: _a, rawcolliderset_coSetRoundRadius: fa, rawcolliderset_coVertices: ma, rawcolliderset_coIndices: ba, rawcolliderset_coHeightfieldHeights: ya, rawcolliderset_coHeightfieldScale: ga, rawcolliderset_coParent: Sa, rawcolliderset_coSetEnabled: Ra, rawcolliderset_coIsEnabled: va, rawcolliderset_coFriction: Ca, rawcolliderset_coRestitution: Aa, rawcolliderset_coDensity: Ea, rawcolliderset_coMass: Ia, rawcolliderset_coVolume: ja, rawcolliderset_coCollisionGroups: Pa, rawcolliderset_coSolverGroups: Ma, rawcolliderset_coActiveHooks: Ta, rawcolliderset_coActiveCollisionTypes: xa, rawcolliderset_coActiveEvents: Fa, rawcolliderset_coContactForceEventThreshold: Da, rawcolliderset_coContainsPoint: Ha, rawcolliderset_coCastShape: La, rawcolliderset_coCastCollider: ka, rawcolliderset_coIntersectsShape: Na, rawcolliderset_coContactShape: za, rawcolliderset_coContactCollider: Ga, rawcolliderset_coProjectPoint: Wa, rawcolliderset_coIntersectsRay: Oa, rawcolliderset_coCastRay: Ba, rawcolliderset_coCastRayAndGetNormal: Va, rawcolliderset_coSetSensor: qa, rawcolliderset_coSetRestitution: Ja, rawcolliderset_coSetFriction: Ua, rawcolliderset_coFrictionCombineRule: Xa, rawcolliderset_coSetFrictionCombineRule: Ka, rawcolliderset_coRestitutionCombineRule: Ya, rawcolliderset_coSetRestitutionCombineRule: $a, rawcolliderset_coSetCollisionGroups: Za, rawcolliderset_coSetSolverGroups: Qa, rawcolliderset_coSetActiveHooks: to, rawcolliderset_coSetActiveEvents: ro, rawcolliderset_coSetActiveCollisionTypes: eo, rawcolliderset_coSetShape: io, rawcolliderset_coSetContactForceEventThreshold: no, rawcolliderset_coSetDensity: so, rawcolliderset_coSetMass: ao, rawcolliderset_coSetMassProperties: oo, __wbg_rawcolliderset_free: co, rawcolliderset_new: lo, rawcolliderset_len: ho, rawcolliderset_contains: Tr, rawcolliderset_createCollider: po, rawcolliderset_remove: uo, rawcolliderset_forEachColliderHandle: wo, __wbg_rawshapecontact_free: _o, __wbg_rawnarrowphase_free: fo, rawnarrowphase_new: mo, rawnarrowphase_contacts_with: bo, rawnarrowphase_contact_pair: yo, rawnarrowphase_intersections_with: go, rawnarrowphase_intersection_pair: So, __wbg_rawcontactmanifold_free: Ro, rawcontactpair_collider1: vo, rawcontactpair_collider2: Co, rawcontactpair_numContactManifolds: Ao, rawcontactpair_contactManifold: Eo, rawcontactmanifold_normal: Io, rawcontactmanifold_local_n1: jo, rawcontactmanifold_local_n2: Po, rawcontactmanifold_subshape1: Mo, rawcontactmanifold_subshape2: To, rawcontactmanifold_num_contacts: xo, rawcontactmanifold_contact_local_p1: Fo, rawcontactmanifold_contact_local_p2: Do, rawcontactmanifold_contact_dist: Ho, rawcontactmanifold_contact_fid1: Lo, rawcontactmanifold_contact_fid2: ko, rawcontactmanifold_contact_impulse: No, rawcontactmanifold_contact_tangent_impulse: zo, rawcontactmanifold_num_solver_contacts: Go, rawcontactmanifold_solver_contact_point: Wo, rawcontactmanifold_solver_contact_dist: Oo, rawcontactmanifold_solver_contact_friction: Bo, rawcontactmanifold_solver_contact_restitution: Vo, rawcontactmanifold_solver_contact_tangent_velocity: qo, __wbg_rawpointprojection_free: Jo, rawpointprojection_isInside: Uo, __wbg_rawpointcolliderprojection_free: Xo, rawpointcolliderprojection_isInside: Ko, rawpointcolliderprojection_featureType: zr, rawpointcolliderprojection_featureId: Gr, __wbg_rawrayintersection_free: Yo, rawrayintersection_toi: $o, rawraycolliderintersection_normal: zt, rawraycolliderintersection_featureType: Zo, rawraycolliderintersection_featureId: Qo, __wbg_rawshape_free: tc, rawshape_cuboid: rc, rawshape_roundCuboid: ec, rawshape_ball: ic, rawshape_halfspace: nc, rawshape_capsule: sc, rawshape_polyline: ac, rawshape_trimesh: oc, rawshape_heightfield: cc, rawshape_segment: lc, rawshape_triangle: hc, rawshape_roundTriangle: dc, rawshape_convexHull: pc, rawshape_roundConvexHull: uc, rawshape_convexPolyline: wc, rawshape_roundConvexPolyline: _c, rawshape_castShape: fc, rawshape_intersectsShape: mc, rawshape_contactShape: bc, rawshape_containsPoint: yc, rawshape_projectPoint: gc, rawshape_intersectsRay: Sc, rawshape_castRay: Rc, rawshape_castRayAndGetNormal: vc, __wbg_rawshapecollidertoi_free: Cc, rawshapecollidertoi_toi: Ac, __wbg_rawrotation_free: Ec, rawrotation_identity: Ic, rawrotation_fromAngle: jc, rawrotation_im: Wr, rawrotation_angle: Pc, rawvector_zero: Mc, rawvector_new: Tc, rawvector_set_y: xc, rawvector_xy: Fc, rawvector_yx: Dc, __wbg_rawdebugrenderpipeline_free: Hc, rawdebugrenderpipeline_new: Lc, rawdebugrenderpipeline_vertices: kc, rawdebugrenderpipeline_colors: Nc, rawdebugrenderpipeline_render: zc, __wbg_raweventqueue_free: Gc, __wbg_rawcontactforceevent_free: Wc, rawcontactforceevent_collider1: mt, rawcontactforceevent_collider2: Oc, rawcontactforceevent_total_force: bt, rawcontactforceevent_total_force_magnitude: Gt, rawcontactforceevent_max_force_magnitude: Bc, raweventqueue_new: Vc, raweventqueue_drainCollisionEvents: qc, raweventqueue_drainContactForceEvents: Jc, raweventqueue_clear: Uc, __wbg_rawphysicspipeline_free: Xc, rawphysicspipeline_new: Kc, rawphysicspipeline_step: Yc, rawphysicspipeline_stepWithEvents: $c, __wbg_rawquerypipeline_free: Zc, rawquerypipeline_new: Qc, rawquerypipeline_update: tl, rawquerypipeline_castRay: rl, rawquerypipeline_castRayAndGetNormal: el, rawquerypipeline_intersectionsWithRay: il, rawquerypipeline_intersectionWithShape: nl, rawquerypipeline_projectPoint: sl, rawquerypipeline_projectPointAndGetFeature: al, rawquerypipeline_intersectionsWithPoint: ol, rawquerypipeline_castShape: cl, rawquerypipeline_intersectionsWithShape: ll, rawquerypipeline_collidersWithAabbIntersectingAabb: hl, __wbg_rawdeserializedworld_free: dl, rawdeserializedworld_takeGravity: pl, rawdeserializedworld_takeIntegrationParameters: ul, rawdeserializedworld_takeIslandManager: wl, rawdeserializedworld_takeBroadPhase: _l, rawdeserializedworld_takeNarrowPhase: fl, rawdeserializedworld_takeBodies: ml, rawdeserializedworld_takeColliders: bl, rawdeserializedworld_takeImpulseJoints: yl, rawdeserializedworld_takeMultibodyJoints: gl, rawserializationpipeline_serializeAll: Sl, rawserializationpipeline_deserializeAll: Rl, __wbg_rawcontactpair_free: vl, __wbg_rawraycolliderintersection_free: Cl, __wbg_rawraycollidertoi_free: Al, __wbg_rawvector_free: El, __wbg_rawshapetoi_free: Il, rawkinematiccharactercontroller_setMaxSlopeClimbAngle: Dl, rawvector_set_x: Hl, rawcolliderset_isHandleValid: Ll, rawrayintersection_featureType: kl, rawrayintersection_featureId: Nl, rawshapecontact_point1: zl, rawshapecontact_normal2: Gl, rawpointprojection_point: Wl, rawshapecontact_normal1: Ol, rawrayintersection_normal: Bl, rawshapecontact_point2: Vl, rawshapetoi_witness1: ql, rawshapetoi_witness2: Jl, rawshapetoi_normal1: Ul, rawshapetoi_normal2: Xl, rawshapecollidertoi_witness1: Kl, rawshapecollidertoi_witness2: Yl, rawshapecollidertoi_normal1: $l, rawshapecollidertoi_normal2: Zl, rawpointcolliderprojection_point: Ql, rawcontactforceevent_max_force_direction: th, rawserializationpipeline_new: jl, rawkinematiccharactercontroller_maxSlopeClimbAngle: rh, rawshapecontact_distance: eh, rawraycolliderintersection_toi: ih, rawraycollidertoi_toi: nh, rawshapetoi_toi: sh, rawrotation_re: ah, rawvector_x: oh, rawvector_y: ch, rawintegrationparameters_predictionDistance: lh, rawraycolliderintersection_colliderHandle: hh, rawraycollidertoi_colliderHandle: dh, rawshapecollidertoi_colliderHandle: ph, rawpointcolliderprojection_colliderHandle: uh, __wbg_rawserializationpipeline_free: Pl, __wbindgen_add_to_stack_pointer: S, __wbindgen_free: Rt, __wbindgen_malloc: q, __wbindgen_exn_store: Ml } = Ve;
    Or = class {
        constructor(t, r){
            this.x = t, this.y = r;
        }
    };
    l = class {
        static new(t, r) {
            return new Or(t, r);
        }
        static zeros() {
            return l.new(0, 0);
        }
        static fromRaw(t) {
            if (!t) return null;
            let r = l.new(t.x, t.y);
            return t.free(), r;
        }
        static intoRaw(t) {
            return new h(t.x, t.y);
        }
        static copy(t, r) {
            t.x = r.x, t.y = r.y;
        }
    };
    C = class {
        static identity() {
            return 0;
        }
        static fromRaw(t) {
            if (!t) return null;
            let r = t.angle;
            return t.free(), r;
        }
        static intoRaw(t) {
            return g.fromAngle(t);
        }
    };
    (function(s) {
        s[s.Dynamic = 0] = "Dynamic", s[s.Fixed = 1] = "Fixed", s[s.KinematicPositionBased = 2] = "KinematicPositionBased", s[s.KinematicVelocityBased = 3] = "KinematicVelocityBased";
    })(k || (k = {}));
    Zt = class {
        constructor(t, r, e){
            this.rawSet = t, this.colliderSet = r, this.handle = e;
        }
        finalizeDeserialization(t) {
            this.colliderSet = t;
        }
        isValid() {
            return this.rawSet.contains(this.handle);
        }
        lockTranslations(t, r) {
            return this.rawSet.rbLockTranslations(this.handle, t, r);
        }
        lockRotations(t, r) {
            return this.rawSet.rbLockRotations(this.handle, t, r);
        }
        setEnabledTranslations(t, r, e) {
            return this.rawSet.rbSetEnabledTranslations(this.handle, t, r, e);
        }
        restrictTranslations(t, r, e) {
            this.setEnabledTranslations(t, t, e);
        }
        dominanceGroup() {
            return this.rawSet.rbDominanceGroup(this.handle);
        }
        setDominanceGroup(t) {
            this.rawSet.rbSetDominanceGroup(this.handle, t);
        }
        enableCcd(t) {
            this.rawSet.rbEnableCcd(this.handle, t);
        }
        translation() {
            let t = this.rawSet.rbTranslation(this.handle);
            return l.fromRaw(t);
        }
        rotation() {
            let t = this.rawSet.rbRotation(this.handle);
            return C.fromRaw(t);
        }
        nextTranslation() {
            let t = this.rawSet.rbNextTranslation(this.handle);
            return l.fromRaw(t);
        }
        nextRotation() {
            let t = this.rawSet.rbNextRotation(this.handle);
            return C.fromRaw(t);
        }
        setTranslation(t, r) {
            this.rawSet.rbSetTranslation(this.handle, t.x, t.y, r);
        }
        setLinvel(t, r) {
            let e = l.intoRaw(t);
            this.rawSet.rbSetLinvel(this.handle, e, r), e.free();
        }
        gravityScale() {
            return this.rawSet.rbGravityScale(this.handle);
        }
        setGravityScale(t, r) {
            this.rawSet.rbSetGravityScale(this.handle, t, r);
        }
        setRotation(t, r) {
            this.rawSet.rbSetRotation(this.handle, t, r);
        }
        setAngvel(t, r) {
            this.rawSet.rbSetAngvel(this.handle, t, r);
        }
        setNextKinematicTranslation(t) {
            this.rawSet.rbSetNextKinematicTranslation(this.handle, t.x, t.y);
        }
        setNextKinematicRotation(t) {
            this.rawSet.rbSetNextKinematicRotation(this.handle, t);
        }
        linvel() {
            return l.fromRaw(this.rawSet.rbLinvel(this.handle));
        }
        angvel() {
            return this.rawSet.rbAngvel(this.handle);
        }
        mass() {
            return this.rawSet.rbMass(this.handle);
        }
        effectiveInvMass() {
            return l.fromRaw(this.rawSet.rbEffectiveInvMass(this.handle));
        }
        invMass() {
            return this.rawSet.rbInvMass(this.handle);
        }
        localCom() {
            return l.fromRaw(this.rawSet.rbLocalCom(this.handle));
        }
        worldCom() {
            return l.fromRaw(this.rawSet.rbWorldCom(this.handle));
        }
        invPrincipalInertiaSqrt() {
            return this.rawSet.rbInvPrincipalInertiaSqrt(this.handle);
        }
        principalInertia() {
            return this.rawSet.rbPrincipalInertia(this.handle);
        }
        effectiveWorldInvInertiaSqrt() {
            return this.rawSet.rbEffectiveWorldInvInertiaSqrt(this.handle);
        }
        effectiveAngularInertia() {
            return this.rawSet.rbEffectiveAngularInertia(this.handle);
        }
        sleep() {
            this.rawSet.rbSleep(this.handle);
        }
        wakeUp() {
            this.rawSet.rbWakeUp(this.handle);
        }
        isCcdEnabled() {
            return this.rawSet.rbIsCcdEnabled(this.handle);
        }
        numColliders() {
            return this.rawSet.rbNumColliders(this.handle);
        }
        collider(t) {
            return this.colliderSet.get(this.rawSet.rbCollider(this.handle, t));
        }
        setEnabled(t) {
            this.rawSet.rbSetEnabled(this.handle, t);
        }
        isEnabled() {
            return this.rawSet.rbIsEnabled(this.handle);
        }
        bodyType() {
            return this.rawSet.rbBodyType(this.handle);
        }
        setBodyType(t, r) {
            return this.rawSet.rbSetBodyType(this.handle, t, r);
        }
        isSleeping() {
            return this.rawSet.rbIsSleeping(this.handle);
        }
        isMoving() {
            return this.rawSet.rbIsMoving(this.handle);
        }
        isFixed() {
            return this.rawSet.rbIsFixed(this.handle);
        }
        isKinematic() {
            return this.rawSet.rbIsKinematic(this.handle);
        }
        isDynamic() {
            return this.rawSet.rbIsDynamic(this.handle);
        }
        linearDamping() {
            return this.rawSet.rbLinearDamping(this.handle);
        }
        angularDamping() {
            return this.rawSet.rbAngularDamping(this.handle);
        }
        setLinearDamping(t) {
            this.rawSet.rbSetLinearDamping(this.handle, t);
        }
        recomputeMassPropertiesFromColliders() {
            this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle, this.colliderSet.raw);
        }
        setAdditionalMass(t, r) {
            this.rawSet.rbSetAdditionalMass(this.handle, t, r);
        }
        setAdditionalMassProperties(t, r, e, i) {
            let n = l.intoRaw(r);
            this.rawSet.rbSetAdditionalMassProperties(this.handle, t, n, e, i), n.free();
        }
        setAngularDamping(t) {
            this.rawSet.rbSetAngularDamping(this.handle, t);
        }
        resetForces(t) {
            this.rawSet.rbResetForces(this.handle, t);
        }
        resetTorques(t) {
            this.rawSet.rbResetTorques(this.handle, t);
        }
        addForce(t, r) {
            const e = l.intoRaw(t);
            this.rawSet.rbAddForce(this.handle, e, r), e.free();
        }
        applyImpulse(t, r) {
            const e = l.intoRaw(t);
            this.rawSet.rbApplyImpulse(this.handle, e, r), e.free();
        }
        addTorque(t, r) {
            this.rawSet.rbAddTorque(this.handle, t, r);
        }
        applyTorqueImpulse(t, r) {
            this.rawSet.rbApplyTorqueImpulse(this.handle, t, r);
        }
        addForceAtPoint(t, r, e) {
            const i = l.intoRaw(t), n = l.intoRaw(r);
            this.rawSet.rbAddForceAtPoint(this.handle, i, n, e), i.free(), n.free();
        }
        applyImpulseAtPoint(t, r, e) {
            const i = l.intoRaw(t), n = l.intoRaw(r);
            this.rawSet.rbApplyImpulseAtPoint(this.handle, i, n, e), i.free(), n.free();
        }
    };
    N = class {
        constructor(t){
            this.enabled = !0, this.status = t, this.translation = l.zeros(), this.rotation = C.identity(), this.gravityScale = 1, this.linvel = l.zeros(), this.mass = 0, this.massOnly = !1, this.centerOfMass = l.zeros(), this.translationsEnabledX = !0, this.translationsEnabledY = !0, this.angvel = 0, this.principalAngularInertia = 0, this.rotationsEnabled = !0, this.linearDamping = 0, this.angularDamping = 0, this.canSleep = !0, this.sleeping = !1, this.ccdEnabled = !1, this.dominanceGroup = 0;
        }
        static dynamic() {
            return new N(k.Dynamic);
        }
        static kinematicPositionBased() {
            return new N(k.KinematicPositionBased);
        }
        static kinematicVelocityBased() {
            return new N(k.KinematicVelocityBased);
        }
        static fixed() {
            return new N(k.Fixed);
        }
        static newDynamic() {
            return new N(k.Dynamic);
        }
        static newKinematicPositionBased() {
            return new N(k.KinematicPositionBased);
        }
        static newKinematicVelocityBased() {
            return new N(k.KinematicVelocityBased);
        }
        static newStatic() {
            return new N(k.Fixed);
        }
        setDominanceGroup(t) {
            return this.dominanceGroup = t, this;
        }
        setEnabled(t) {
            return this.enabled = t, this;
        }
        setTranslation(t, r) {
            if (typeof t != "number" || typeof r != "number") throw TypeError("The translation components must be numbers.");
            return this.translation = {
                x: t,
                y: r
            }, this;
        }
        setRotation(t) {
            return this.rotation = t, this;
        }
        setGravityScale(t) {
            return this.gravityScale = t, this;
        }
        setAdditionalMass(t) {
            return this.mass = t, this.massOnly = !0, this;
        }
        setLinvel(t, r) {
            if (typeof t != "number" || typeof r != "number") throw TypeError("The linvel components must be numbers.");
            return this.linvel = {
                x: t,
                y: r
            }, this;
        }
        setAngvel(t) {
            return this.angvel = t, this;
        }
        setAdditionalMassProperties(t, r, e) {
            return this.mass = t, l.copy(this.centerOfMass, r), this.principalAngularInertia = e, this.massOnly = !1, this;
        }
        enabledTranslations(t, r) {
            return this.translationsEnabledX = t, this.translationsEnabledY = r, this;
        }
        restrictTranslations(t, r) {
            return this.enabledTranslations(t, r);
        }
        lockTranslations() {
            return this.restrictTranslations(!1, !1);
        }
        lockRotations() {
            return this.rotationsEnabled = !1, this;
        }
        setLinearDamping(t) {
            return this.linearDamping = t, this;
        }
        setAngularDamping(t) {
            return this.angularDamping = t, this;
        }
        setCanSleep(t) {
            return this.canSleep = t, this;
        }
        setSleeping(t) {
            return this.sleeping = t, this;
        }
        setCcdEnabled(t) {
            return this.ccdEnabled = t, this;
        }
        setUserData(t) {
            return this.userData = t, this;
        }
    };
    class Wt {
        constructor(){
            this.fconv = new Float64Array(1), this.uconv = new Uint32Array(this.fconv.buffer), this.data = new Array, this.size = 0;
        }
        set(t, r) {
            let e = this.index(t);
            for(; this.data.length <= e;)this.data.push(null);
            this.data[e] == null && (this.size += 1), this.data[e] = r;
        }
        len() {
            return this.size;
        }
        delete(t) {
            let r = this.index(t);
            r < this.data.length && (this.data[r] != null && (this.size -= 1), this.data[r] = null);
        }
        clear() {
            this.data = new Array;
        }
        get(t) {
            let r = this.index(t);
            return r < this.data.length ? this.data[r] : null;
        }
        forEach(t) {
            for (const r of this.data)r != null && t(r);
        }
        getAll() {
            return this.data.filter((t)=>t != null);
        }
        index(t) {
            return this.fconv[0] = t, this.uconv[0];
        }
    }
    Br = class {
        constructor(t){
            this.raw = t || new M, this.map = new Wt, t && t.forEachRigidBodyHandle((r)=>{
                this.map.set(r, new Zt(t, null, r));
            });
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
        }
        finalizeDeserialization(t) {
            this.map.forEach((r)=>r.finalizeDeserialization(t));
        }
        createRigidBody(t, r) {
            let e = l.intoRaw(r.translation), i = C.intoRaw(r.rotation), n = l.intoRaw(r.linvel), a = l.intoRaw(r.centerOfMass), c = this.raw.createRigidBody(r.enabled, e, i, r.gravityScale, r.mass, r.massOnly, a, n, r.angvel, r.principalAngularInertia, r.translationsEnabledX, r.translationsEnabledY, r.rotationsEnabled, r.linearDamping, r.angularDamping, r.status, r.canSleep, r.sleeping, r.ccdEnabled, r.dominanceGroup);
            e.free(), i.free(), n.free(), a.free();
            const d = new Zt(this.raw, t, c);
            return d.userData = r.userData, this.map.set(c, d), d;
        }
        remove(t, r, e, i, n) {
            for(let a = 0; a < this.raw.rbNumColliders(t); a += 1)e.unmap(this.raw.rbCollider(t, a));
            i.forEachJointHandleAttachedToRigidBody(t, (a)=>i.unmap(a)), n.forEachJointHandleAttachedToRigidBody(t, (a)=>n.unmap(a)), this.raw.remove(t, r.raw, e.raw, i.raw, n.raw), this.map.delete(t);
        }
        len() {
            return this.map.len();
        }
        contains(t) {
            return this.get(t) != null;
        }
        get(t) {
            return this.map.get(t);
        }
        forEach(t) {
            this.map.forEach(t);
        }
        forEachActiveRigidBody(t, r) {
            t.forEachActiveRigidBodyHandle((e)=>{
                r(this.get(e));
            });
        }
        getAll() {
            return this.map.getAll();
        }
    };
    Vr = class {
        constructor(t){
            this.raw = t || new K;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        get dt() {
            return this.raw.dt;
        }
        get erp() {
            return this.raw.erp;
        }
        get allowedLinearError() {
            return this.raw.allowedLinearError;
        }
        get predictionDistance() {
            return this.raw.predictionDistance;
        }
        get maxVelocityIterations() {
            return this.raw.maxVelocityIterations;
        }
        get maxVelocityFrictionIterations() {
            return this.raw.maxVelocityFrictionIterations;
        }
        get maxStabilizationIterations() {
            return this.raw.maxStabilizationIterations;
        }
        get minIslandSize() {
            return this.raw.minIslandSize;
        }
        get maxCcdSubsteps() {
            return this.raw.maxCcdSubsteps;
        }
        set dt(t) {
            this.raw.dt = t;
        }
        set erp(t) {
            this.raw.erp = t;
        }
        set allowedLinearError(t) {
            this.raw.allowedLinearError = t;
        }
        set predictionDistance(t) {
            this.raw.predictionDistance = t;
        }
        set maxVelocityIterations(t) {
            this.raw.maxVelocityIterations = t;
        }
        set maxVelocityFrictionIterations(t) {
            this.raw.maxVelocityFrictionIterations = t;
        }
        set maxStabilizationIterations(t) {
            this.raw.maxStabilizationIterations = t;
        }
        set minIslandSize(t) {
            this.raw.minIslandSize = t;
        }
        set maxCcdSubsteps(t) {
            this.raw.maxCcdSubsteps = t;
        }
    };
    (function(s) {
        s[s.Revolute = 0] = "Revolute", s[s.Fixed = 1] = "Fixed", s[s.Prismatic = 2] = "Prismatic";
    })(F || (F = {}));
    (function(s) {
        s[s.AccelerationBased = 0] = "AccelerationBased", s[s.ForceBased = 1] = "ForceBased";
    })(Qt || (Qt = {}));
    Q = class {
        constructor(t, r, e){
            this.rawSet = t, this.bodySet = r, this.handle = e;
        }
        static newTyped(t, r, e) {
            switch(t.jointType(e)){
                case F.Revolute:
                    return new Ur(t, r, e);
                case F.Prismatic:
                    return new Jr(t, r, e);
                case F.Fixed:
                    return new qr(t, r, e);
                default:
                    return new Q(t, r, e);
            }
        }
        finalizeDeserialization(t) {
            this.bodySet = t;
        }
        isValid() {
            return this.rawSet.contains(this.handle);
        }
        body1() {
            return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle));
        }
        body2() {
            return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle));
        }
        type() {
            return this.rawSet.jointType(this.handle);
        }
        anchor1() {
            return l.fromRaw(this.rawSet.jointAnchor1(this.handle));
        }
        anchor2() {
            return l.fromRaw(this.rawSet.jointAnchor2(this.handle));
        }
        setAnchor1(t) {
            const r = l.intoRaw(t);
            this.rawSet.jointSetAnchor1(this.handle, r), r.free();
        }
        setAnchor2(t) {
            const r = l.intoRaw(t);
            this.rawSet.jointSetAnchor2(this.handle, r), r.free();
        }
        setContactsEnabled(t) {
            this.rawSet.jointSetContactsEnabled(this.handle, t);
        }
        contactsEnabled() {
            return this.rawSet.jointContactsEnabled(this.handle);
        }
    };
    wr = class extends Q {
        limitsEnabled() {
            return this.rawSet.jointLimitsEnabled(this.handle, this.rawAxis());
        }
        limitsMin() {
            return this.rawSet.jointLimitsMin(this.handle, this.rawAxis());
        }
        limitsMax() {
            return this.rawSet.jointLimitsMax(this.handle, this.rawAxis());
        }
        setLimits(t, r) {
            this.rawSet.jointSetLimits(this.handle, this.rawAxis(), t, r);
        }
        configureMotorModel(t) {
            this.rawSet.jointConfigureMotorModel(this.handle, this.rawAxis(), t);
        }
        configureMotorVelocity(t, r) {
            this.rawSet.jointConfigureMotorVelocity(this.handle, this.rawAxis(), t, r);
        }
        configureMotorPosition(t, r, e) {
            this.rawSet.jointConfigureMotorPosition(this.handle, this.rawAxis(), t, r, e);
        }
        configureMotor(t, r, e, i) {
            this.rawSet.jointConfigureMotor(this.handle, this.rawAxis(), t, r, e, i);
        }
    };
    qr = class extends Q {
    };
    Jr = class extends wr {
        rawAxis() {
            return Ft.X;
        }
    };
    Ur = class extends wr {
        rawAxis() {
            return Ft.AngX;
        }
    };
    ot = class {
        constructor(){}
        static fixed(t, r, e, i) {
            let n = new ot;
            return n.anchor1 = t, n.anchor2 = e, n.frame1 = r, n.frame2 = i, n.jointType = F.Fixed, n;
        }
        static revolute(t, r) {
            let e = new ot;
            return e.anchor1 = t, e.anchor2 = r, e.jointType = F.Revolute, e;
        }
        static prismatic(t, r, e) {
            let i = new ot;
            return i.anchor1 = t, i.anchor2 = r, i.axis = e, i.jointType = F.Prismatic, i;
        }
        intoRaw() {
            let t = l.intoRaw(this.anchor1), r = l.intoRaw(this.anchor2), e, i, n = !1, a = 0, c = 0;
            switch(this.jointType){
                case F.Fixed:
                    let d = C.intoRaw(this.frame1), p = C.intoRaw(this.frame2);
                    i = z.fixed(t, d, r, p), d.free(), p.free();
                    break;
                case F.Prismatic:
                    e = l.intoRaw(this.axis), this.limitsEnabled && (n = !0, a = this.limits[0], c = this.limits[1]), i = z.prismatic(t, r, e, n, a, c), e.free();
                    break;
                case F.Revolute:
                    i = z.revolute(t, r);
                    break;
            }
            return t.free(), r.free(), i;
        }
    };
    Xr = class {
        constructor(t){
            this.raw = t || new G, this.map = new Wt, t && t.forEachJointHandle((r)=>{
                this.map.set(r, Q.newTyped(t, null, r));
            });
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
        }
        finalizeDeserialization(t) {
            this.map.forEach((r)=>r.finalizeDeserialization(t));
        }
        createJoint(t, r, e, i, n) {
            const a = r.intoRaw(), c = this.raw.createJoint(a, e, i, n);
            a.free();
            let d = Q.newTyped(this.raw, t, c);
            return this.map.set(c, d), d;
        }
        remove(t, r) {
            this.raw.remove(t, r), this.unmap(t);
        }
        forEachJointHandleAttachedToRigidBody(t, r) {
            this.raw.forEachJointAttachedToRigidBody(t, r);
        }
        unmap(t) {
            this.map.delete(t);
        }
        len() {
            return this.map.len();
        }
        contains(t) {
            return this.get(t) != null;
        }
        get(t) {
            return this.map.get(t);
        }
        forEach(t) {
            this.map.forEach(t);
        }
        getAll() {
            return this.map.getAll();
        }
    };
    tt = class {
        constructor(t, r){
            this.rawSet = t, this.handle = r;
        }
        static newTyped(t, r) {
            switch(t.jointType(r)){
                case F.Revolute:
                    return new $r(t, r);
                case F.Prismatic:
                    return new Yr(t, r);
                case F.Fixed:
                    return new Kr(t, r);
                default:
                    return new tt(t, r);
            }
        }
        isValid() {
            return this.rawSet.contains(this.handle);
        }
        setContactsEnabled(t) {
            this.rawSet.jointSetContactsEnabled(this.handle, t);
        }
        contactsEnabled() {
            return this.rawSet.jointContactsEnabled(this.handle);
        }
    };
    _r = class extends tt {
    };
    Kr = class extends tt {
    };
    Yr = class extends _r {
        rawAxis() {
            return Ft.X;
        }
    };
    $r = class extends _r {
        rawAxis() {
            return Ft.AngX;
        }
    };
    Zr = class {
        constructor(t){
            this.raw = t || new O, this.map = new Wt, t && t.forEachJointHandle((r)=>{
                this.map.set(r, tt.newTyped(this.raw, r));
            });
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
        }
        createJoint(t, r, e, i) {
            const n = t.intoRaw(), a = this.raw.createJoint(n, r, e, i);
            n.free();
            let c = tt.newTyped(this.raw, a);
            return this.map.set(a, c), c;
        }
        remove(t, r) {
            this.raw.remove(t, r), this.map.delete(t);
        }
        unmap(t) {
            this.map.delete(t);
        }
        len() {
            return this.map.len();
        }
        contains(t) {
            return this.get(t) != null;
        }
        get(t) {
            return this.map.get(t);
        }
        forEach(t) {
            this.map.forEach(t);
        }
        forEachJointHandleAttachedToRigidBody(t, r) {
            this.raw.forEachJointAttachedToRigidBody(t, r);
        }
        getAll() {
            return this.map.getAll();
        }
    };
    (function(s) {
        s[s.Average = 0] = "Average", s[s.Min = 1] = "Min", s[s.Multiply = 2] = "Multiply", s[s.Max = 3] = "Max";
    })(pt || (pt = {}));
    Qr = class {
        constructor(t){
            this.raw = t || new rt;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
    };
    te = class {
        constructor(t){
            this.raw = t || new W;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        forEachActiveRigidBodyHandle(t) {
            this.raw.forEachActiveRigidBodyHandle(t);
        }
    };
    re = class {
        constructor(t){
            this.raw = t || new X;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
    };
    ee = class {
        constructor(t){
            this.raw = t || new J, this.tempManifold = new ie(null);
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        contactsWith(t, r) {
            this.raw.contacts_with(t, r);
        }
        intersectionsWith(t, r) {
            this.raw.intersections_with(t, r);
        }
        contactPair(t, r, e) {
            const i = this.raw.contact_pair(t, r);
            if (i) {
                const n = i.collider1() != t;
                let a;
                for(a = 0; a < i.numContactManifolds(); ++a)this.tempManifold.raw = i.contactManifold(a), this.tempManifold.raw && e(this.tempManifold, n), this.tempManifold.free();
                i.free();
            }
        }
        intersectionPair(t, r) {
            return this.raw.intersection_pair(t, r);
        }
    };
    ie = class {
        constructor(t){
            this.raw = t;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        normal() {
            return l.fromRaw(this.raw.normal());
        }
        localNormal1() {
            return l.fromRaw(this.raw.local_n1());
        }
        localNormal2() {
            return l.fromRaw(this.raw.local_n2());
        }
        subshape1() {
            return this.raw.subshape1();
        }
        subshape2() {
            return this.raw.subshape2();
        }
        numContacts() {
            return this.raw.num_contacts();
        }
        localContactPoint1(t) {
            return l.fromRaw(this.raw.contact_local_p1(t));
        }
        localContactPoint2(t) {
            return l.fromRaw(this.raw.contact_local_p2(t));
        }
        contactDist(t) {
            return this.raw.contact_dist(t);
        }
        contactFid1(t) {
            return this.raw.contact_fid1(t);
        }
        contactFid2(t) {
            return this.raw.contact_fid2(t);
        }
        contactImpulse(t) {
            return this.raw.contact_impulse(t);
        }
        contactTangentImpulse(t) {
            return this.raw.contact_tangent_impulse(t);
        }
        numSolverContacts() {
            return this.raw.num_solver_contacts();
        }
        solverContactPoint(t) {
            return l.fromRaw(this.raw.solver_contact_point(t));
        }
        solverContactDist(t) {
            return this.raw.solver_contact_dist(t);
        }
        solverContactFriction(t) {
            return this.raw.solver_contact_friction(t);
        }
        solverContactRestitution(t) {
            return this.raw.solver_contact_restitution(t);
        }
        solverContactTangentVelocity(t) {
            return l.fromRaw(this.raw.solver_contact_tangent_velocity(t));
        }
    };
    et = class {
        constructor(t, r, e, i, n){
            this.distance = t, this.point1 = r, this.point2 = e, this.normal1 = i, this.normal2 = n;
        }
        static fromRaw(t) {
            if (!t) return null;
            const r = new et(t.distance(), l.fromRaw(t.point1()), l.fromRaw(t.point2()), l.fromRaw(t.normal1()), l.fromRaw(t.normal2()));
            return t.free(), r;
        }
    };
    (function(s) {
        s[s.Vertex = 0] = "Vertex", s[s.Face = 1] = "Face", s[s.Unknown = 2] = "Unknown";
    })(it || (it = {}));
    yt = class {
        constructor(t, r){
            this.point = t, this.isInside = r;
        }
        static fromRaw(t) {
            if (!t) return null;
            const r = new yt(l.fromRaw(t.point()), t.isInside());
            return t.free(), r;
        }
    };
    ut = class {
        constructor(t, r, e, i, n){
            this.featureType = it.Unknown, this.featureId = void 0, this.collider = t, this.point = r, this.isInside = e, n !== void 0 && (this.featureId = n), i !== void 0 && (this.featureType = i);
        }
        static fromRaw(t, r) {
            if (!r) return null;
            const e = new ut(t.get(r.colliderHandle()), l.fromRaw(r.point()), r.isInside(), r.featureType(), r.featureId());
            return r.free(), e;
        }
    };
    Tl = class {
        constructor(t, r){
            this.origin = t, this.dir = r;
        }
        pointAt(t) {
            return {
                x: this.origin.x + this.dir.x * t,
                y: this.origin.y + this.dir.y * t
            };
        }
    };
    gt = class {
        constructor(t, r, e, i){
            this.featureType = it.Unknown, this.featureId = void 0, this.toi = t, this.normal = r, i !== void 0 && (this.featureId = i), e !== void 0 && (this.featureType = e);
        }
        static fromRaw(t) {
            if (!t) return null;
            const r = new gt(t.toi(), l.fromRaw(t.normal()), t.featureType(), t.featureId());
            return t.free(), r;
        }
    };
    wt = class {
        constructor(t, r, e, i, n){
            this.featureType = it.Unknown, this.featureId = void 0, this.collider = t, this.toi = r, this.normal = e, n !== void 0 && (this.featureId = n), i !== void 0 && (this.featureType = i);
        }
        static fromRaw(t, r) {
            if (!r) return null;
            const e = new wt(t.get(r.colliderHandle()), r.toi(), l.fromRaw(r.normal()), r.featureType(), r.featureId());
            return r.free(), e;
        }
    };
    Ot = class {
        constructor(t, r){
            this.collider = t, this.toi = r;
        }
        static fromRaw(t, r) {
            if (!r) return null;
            const e = new Ot(t.get(r.colliderHandle()), r.toi());
            return r.free(), e;
        }
    };
    st = class {
        constructor(t, r, e, i, n){
            this.toi = t, this.witness1 = r, this.witness2 = e, this.normal1 = i, this.normal2 = n;
        }
        static fromRaw(t, r) {
            if (!r) return null;
            const e = new st(r.toi(), l.fromRaw(r.witness1()), l.fromRaw(r.witness2()), l.fromRaw(r.normal1()), l.fromRaw(r.normal2()));
            return r.free(), e;
        }
    };
    St = class extends st {
        constructor(t, r, e, i, n, a){
            super(r, e, i, n, a), this.collider = t;
        }
        static fromRaw(t, r) {
            if (!r) return null;
            const e = new St(t.get(r.colliderHandle()), r.toi(), l.fromRaw(r.witness1()), l.fromRaw(r.witness2()), l.fromRaw(r.normal1()), l.fromRaw(r.normal2()));
            return r.free(), e;
        }
    };
    D = class {
        static fromRaw(t, r) {
            const e = t.coShapeType(r);
            let i, n, a, c, d, p, u;
            switch(e){
                case v.Ball:
                    return new fr(t.coRadius(r));
                case v.Cuboid:
                    return i = t.coHalfExtents(r), new br(i.x, i.y);
                case v.RoundCuboid:
                    return i = t.coHalfExtents(r), n = t.coRoundRadius(r), new yr(i.x, i.y, n);
                case v.Capsule:
                    return d = t.coHalfHeight(r), p = t.coRadius(r), new gr(d, p);
                case v.Segment:
                    return a = t.coVertices(r), new Sr(l.new(a[0], a[1]), l.new(a[2], a[3]));
                case v.Polyline:
                    return a = t.coVertices(r), c = t.coIndices(r), new Cr(a, c);
                case v.Triangle:
                    return a = t.coVertices(r), new Rr(l.new(a[0], a[1]), l.new(a[2], a[3]), l.new(a[4], a[5]));
                case v.RoundTriangle:
                    return a = t.coVertices(r), n = t.coRoundRadius(r), new vr(l.new(a[0], a[1]), l.new(a[2], a[3]), l.new(a[4], a[5]), n);
                case v.HalfSpace:
                    return u = l.fromRaw(t.coHalfspaceNormal(r)), new mr(u);
                case v.TriMesh:
                    return a = t.coVertices(r), c = t.coIndices(r), new Ar(a, c);
                case v.HeightField:
                    const w = t.coHeightfieldScale(r), f = t.coHeightfieldHeights(r);
                    return new Er(f, w);
                case v.ConvexPolygon:
                    return a = t.coVertices(r), new Mt(a, !1);
                case v.RoundConvexPolygon:
                    return a = t.coVertices(r), n = t.coRoundRadius(r), new Tt(a, n, !1);
                default:
                    throw new Error("unknown shape type: " + e);
            }
        }
        castShape(t, r, e, i, n, a, c, d, p) {
            let u = l.intoRaw(t), w = C.intoRaw(r), f = l.intoRaw(e), b = l.intoRaw(n), I = C.intoRaw(a), H = l.intoRaw(c), B = this.intoRaw(), V = i.intoRaw(), Y = st.fromRaw(null, B.castShape(u, w, f, V, b, I, H, d, p));
            return u.free(), w.free(), f.free(), b.free(), I.free(), H.free(), B.free(), V.free(), Y;
        }
        intersectsShape(t, r, e, i, n) {
            let a = l.intoRaw(t), c = C.intoRaw(r), d = l.intoRaw(i), p = C.intoRaw(n), u = this.intoRaw(), w = e.intoRaw(), f = u.intersectsShape(a, c, w, d, p);
            return a.free(), c.free(), d.free(), p.free(), u.free(), w.free(), f;
        }
        contactShape(t, r, e, i, n, a) {
            let c = l.intoRaw(t), d = C.intoRaw(r), p = l.intoRaw(i), u = C.intoRaw(n), w = this.intoRaw(), f = e.intoRaw(), b = et.fromRaw(w.contactShape(c, d, f, p, u, a));
            return c.free(), d.free(), p.free(), u.free(), w.free(), f.free(), b;
        }
        containsPoint(t, r, e) {
            let i = l.intoRaw(t), n = C.intoRaw(r), a = l.intoRaw(e), c = this.intoRaw(), d = c.containsPoint(i, n, a);
            return i.free(), n.free(), a.free(), c.free(), d;
        }
        projectPoint(t, r, e, i) {
            let n = l.intoRaw(t), a = C.intoRaw(r), c = l.intoRaw(e), d = this.intoRaw(), p = yt.fromRaw(d.projectPoint(n, a, c, i));
            return n.free(), a.free(), c.free(), d.free(), p;
        }
        intersectsRay(t, r, e, i) {
            let n = l.intoRaw(r), a = C.intoRaw(e), c = l.intoRaw(t.origin), d = l.intoRaw(t.dir), p = this.intoRaw(), u = p.intersectsRay(n, a, c, d, i);
            return n.free(), a.free(), c.free(), d.free(), p.free(), u;
        }
        castRay(t, r, e, i, n) {
            let a = l.intoRaw(r), c = C.intoRaw(e), d = l.intoRaw(t.origin), p = l.intoRaw(t.dir), u = this.intoRaw(), w = u.castRay(a, c, d, p, i, n);
            return a.free(), c.free(), d.free(), p.free(), u.free(), w;
        }
        castRayAndGetNormal(t, r, e, i, n) {
            let a = l.intoRaw(r), c = C.intoRaw(e), d = l.intoRaw(t.origin), p = l.intoRaw(t.dir), u = this.intoRaw(), w = gt.fromRaw(u.castRayAndGetNormal(a, c, d, p, i, n));
            return a.free(), c.free(), d.free(), p.free(), u.free(), w;
        }
    };
    (function(s) {
        s[s.Ball = 0] = "Ball", s[s.Cuboid = 1] = "Cuboid", s[s.Capsule = 2] = "Capsule", s[s.Segment = 3] = "Segment", s[s.Polyline = 4] = "Polyline", s[s.Triangle = 5] = "Triangle", s[s.TriMesh = 6] = "TriMesh", s[s.HeightField = 7] = "HeightField", s[s.ConvexPolygon = 9] = "ConvexPolygon", s[s.RoundCuboid = 10] = "RoundCuboid", s[s.RoundTriangle = 11] = "RoundTriangle", s[s.RoundConvexPolygon = 12] = "RoundConvexPolygon", s[s.HalfSpace = 13] = "HalfSpace";
    })(v || (v = {}));
    fr = class extends D {
        constructor(t){
            super(), this.type = v.Ball, this.radius = t;
        }
        intoRaw() {
            return m.ball(this.radius);
        }
    };
    mr = class extends D {
        constructor(t){
            super(), this.type = v.HalfSpace, this.normal = t;
        }
        intoRaw() {
            let t = l.intoRaw(this.normal), r = m.halfspace(t);
            return t.free(), r;
        }
    };
    br = class extends D {
        constructor(t, r){
            super(), this.type = v.Cuboid, this.halfExtents = l.new(t, r);
        }
        intoRaw() {
            return m.cuboid(this.halfExtents.x, this.halfExtents.y);
        }
    };
    yr = class extends D {
        constructor(t, r, e){
            super(), this.type = v.RoundCuboid, this.halfExtents = l.new(t, r), this.borderRadius = e;
        }
        intoRaw() {
            return m.roundCuboid(this.halfExtents.x, this.halfExtents.y, this.borderRadius);
        }
    };
    gr = class extends D {
        constructor(t, r){
            super(), this.type = v.Capsule, this.halfHeight = t, this.radius = r;
        }
        intoRaw() {
            return m.capsule(this.halfHeight, this.radius);
        }
    };
    Sr = class extends D {
        constructor(t, r){
            super(), this.type = v.Segment, this.a = t, this.b = r;
        }
        intoRaw() {
            let t = l.intoRaw(this.a), r = l.intoRaw(this.b), e = m.segment(t, r);
            return t.free(), r.free(), e;
        }
    };
    Rr = class extends D {
        constructor(t, r, e){
            super(), this.type = v.Triangle, this.a = t, this.b = r, this.c = e;
        }
        intoRaw() {
            let t = l.intoRaw(this.a), r = l.intoRaw(this.b), e = l.intoRaw(this.c), i = m.triangle(t, r, e);
            return t.free(), r.free(), e.free(), i;
        }
    };
    vr = class extends D {
        constructor(t, r, e, i){
            super(), this.type = v.RoundTriangle, this.a = t, this.b = r, this.c = e, this.borderRadius = i;
        }
        intoRaw() {
            let t = l.intoRaw(this.a), r = l.intoRaw(this.b), e = l.intoRaw(this.c), i = m.roundTriangle(t, r, e, this.borderRadius);
            return t.free(), r.free(), e.free(), i;
        }
    };
    Cr = class extends D {
        constructor(t, r){
            super(), this.type = v.Polyline, this.vertices = t, this.indices = r ?? new Uint32Array(0);
        }
        intoRaw() {
            return m.polyline(this.vertices, this.indices);
        }
    };
    Ar = class extends D {
        constructor(t, r){
            super(), this.type = v.TriMesh, this.vertices = t, this.indices = r;
        }
        intoRaw() {
            return m.trimesh(this.vertices, this.indices);
        }
    };
    Mt = class extends D {
        constructor(t, r){
            super(), this.type = v.ConvexPolygon, this.vertices = t, this.skipConvexHullComputation = !!r;
        }
        intoRaw() {
            return this.skipConvexHullComputation ? m.convexPolyline(this.vertices) : m.convexHull(this.vertices);
        }
    };
    Tt = class extends D {
        constructor(t, r, e){
            super(), this.type = v.RoundConvexPolygon, this.vertices = t, this.borderRadius = r, this.skipConvexHullComputation = !!e;
        }
        intoRaw() {
            return this.skipConvexHullComputation ? m.roundConvexPolyline(this.vertices, this.borderRadius) : m.roundConvexHull(this.vertices, this.borderRadius);
        }
    };
    Er = class extends D {
        constructor(t, r){
            super(), this.type = v.HeightField, this.heights = t, this.scale = r;
        }
        intoRaw() {
            let t = l.intoRaw(this.scale), r = m.heightfield(this.heights, t);
            return t.free(), r;
        }
    };
    (function(s) {
        s[s.DYNAMIC_DYNAMIC = 1] = "DYNAMIC_DYNAMIC", s[s.DYNAMIC_KINEMATIC = 12] = "DYNAMIC_KINEMATIC", s[s.DYNAMIC_FIXED = 2] = "DYNAMIC_FIXED", s[s.KINEMATIC_KINEMATIC = 52224] = "KINEMATIC_KINEMATIC", s[s.KINEMATIC_FIXED = 8704] = "KINEMATIC_FIXED", s[s.FIXED_FIXED = 32] = "FIXED_FIXED", s[s.DEFAULT = 15] = "DEFAULT", s[s.ALL = 60943] = "ALL";
    })(xt || (xt = {}));
    tr = class {
        constructor(t, r, e, i){
            this.colliderSet = t, this.handle = r, this._parent = e, this._shape = i;
        }
        finalizeDeserialization(t) {
            this.handle != null && (this._parent = t.get(this.colliderSet.raw.coParent(this.handle)));
        }
        ensureShapeIsCached() {
            this._shape || (this._shape = D.fromRaw(this.colliderSet.raw, this.handle));
        }
        get shape() {
            return this.ensureShapeIsCached(), this._shape;
        }
        isValid() {
            return this.colliderSet.raw.contains(this.handle);
        }
        translation() {
            return l.fromRaw(this.colliderSet.raw.coTranslation(this.handle));
        }
        rotation() {
            return C.fromRaw(this.colliderSet.raw.coRotation(this.handle));
        }
        isSensor() {
            return this.colliderSet.raw.coIsSensor(this.handle);
        }
        setSensor(t) {
            this.colliderSet.raw.coSetSensor(this.handle, t);
        }
        setShape(t) {
            let r = t.intoRaw();
            this.colliderSet.raw.coSetShape(this.handle, r), r.free(), this._shape = t;
        }
        setEnabled(t) {
            this.colliderSet.raw.coSetEnabled(this.handle, t);
        }
        isEnabled() {
            return this.colliderSet.raw.coIsEnabled(this.handle);
        }
        setRestitution(t) {
            this.colliderSet.raw.coSetRestitution(this.handle, t);
        }
        setFriction(t) {
            this.colliderSet.raw.coSetFriction(this.handle, t);
        }
        frictionCombineRule() {
            return this.colliderSet.raw.coFrictionCombineRule(this.handle);
        }
        setFrictionCombineRule(t) {
            this.colliderSet.raw.coSetFrictionCombineRule(this.handle, t);
        }
        restitutionCombineRule() {
            return this.colliderSet.raw.coRestitutionCombineRule(this.handle);
        }
        setRestitutionCombineRule(t) {
            this.colliderSet.raw.coSetRestitutionCombineRule(this.handle, t);
        }
        setCollisionGroups(t) {
            this.colliderSet.raw.coSetCollisionGroups(this.handle, t);
        }
        setSolverGroups(t) {
            this.colliderSet.raw.coSetSolverGroups(this.handle, t);
        }
        activeHooks() {
            return this.colliderSet.raw.coActiveHooks(this.handle);
        }
        setActiveHooks(t) {
            this.colliderSet.raw.coSetActiveHooks(this.handle, t);
        }
        activeEvents() {
            return this.colliderSet.raw.coActiveEvents(this.handle);
        }
        setActiveEvents(t) {
            this.colliderSet.raw.coSetActiveEvents(this.handle, t);
        }
        activeCollisionTypes() {
            return this.colliderSet.raw.coActiveCollisionTypes(this.handle);
        }
        setContactForceEventThreshold(t) {
            return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle, t);
        }
        contactForceEventThreshold() {
            return this.colliderSet.raw.coContactForceEventThreshold(this.handle);
        }
        setActiveCollisionTypes(t) {
            this.colliderSet.raw.coSetActiveCollisionTypes(this.handle, t);
        }
        setDensity(t) {
            this.colliderSet.raw.coSetDensity(this.handle, t);
        }
        setMass(t) {
            this.colliderSet.raw.coSetMass(this.handle, t);
        }
        setMassProperties(t, r, e) {
            let i = l.intoRaw(r);
            this.colliderSet.raw.coSetMassProperties(this.handle, t, i, e), i.free();
        }
        setTranslation(t) {
            this.colliderSet.raw.coSetTranslation(this.handle, t.x, t.y);
        }
        setTranslationWrtParent(t) {
            this.colliderSet.raw.coSetTranslationWrtParent(this.handle, t.x, t.y);
        }
        setRotation(t) {
            this.colliderSet.raw.coSetRotation(this.handle, t);
        }
        setRotationWrtParent(t) {
            this.colliderSet.raw.coSetRotationWrtParent(this.handle, t);
        }
        shapeType() {
            return this.colliderSet.raw.coShapeType(this.handle);
        }
        halfExtents() {
            return l.fromRaw(this.colliderSet.raw.coHalfExtents(this.handle));
        }
        setHalfExtents(t) {
            const r = l.intoRaw(t);
            this.colliderSet.raw.coSetHalfExtents(this.handle, r);
        }
        radius() {
            return this.colliderSet.raw.coRadius(this.handle);
        }
        setRadius(t) {
            this.colliderSet.raw.coSetRadius(this.handle, t);
        }
        roundRadius() {
            return this.colliderSet.raw.coRoundRadius(this.handle);
        }
        setRoundRadius(t) {
            this.colliderSet.raw.coSetRoundRadius(this.handle, t);
        }
        halfHeight() {
            return this.colliderSet.raw.coHalfHeight(this.handle);
        }
        setHalfHeight(t) {
            this.colliderSet.raw.coSetHalfHeight(this.handle, t);
        }
        vertices() {
            return this.colliderSet.raw.coVertices(this.handle);
        }
        indices() {
            return this.colliderSet.raw.coIndices(this.handle);
        }
        heightfieldHeights() {
            return this.colliderSet.raw.coHeightfieldHeights(this.handle);
        }
        heightfieldScale() {
            let t = this.colliderSet.raw.coHeightfieldScale(this.handle);
            return l.fromRaw(t);
        }
        parent() {
            return this._parent;
        }
        friction() {
            return this.colliderSet.raw.coFriction(this.handle);
        }
        restitution() {
            return this.colliderSet.raw.coRestitution(this.handle);
        }
        density() {
            return this.colliderSet.raw.coDensity(this.handle);
        }
        mass() {
            return this.colliderSet.raw.coMass(this.handle);
        }
        volume() {
            return this.colliderSet.raw.coVolume(this.handle);
        }
        collisionGroups() {
            return this.colliderSet.raw.coCollisionGroups(this.handle);
        }
        solverGroups() {
            return this.colliderSet.raw.coSolverGroups(this.handle);
        }
        containsPoint(t) {
            let r = l.intoRaw(t), e = this.colliderSet.raw.coContainsPoint(this.handle, r);
            return r.free(), e;
        }
        projectPoint(t, r) {
            let e = l.intoRaw(t), i = yt.fromRaw(this.colliderSet.raw.coProjectPoint(this.handle, e, r));
            return e.free(), i;
        }
        intersectsRay(t, r) {
            let e = l.intoRaw(t.origin), i = l.intoRaw(t.dir), n = this.colliderSet.raw.coIntersectsRay(this.handle, e, i, r);
            return e.free(), i.free(), n;
        }
        castShape(t, r, e, i, n, a, c) {
            let d = l.intoRaw(t), p = l.intoRaw(e), u = C.intoRaw(i), w = l.intoRaw(n), f = r.intoRaw(), b = st.fromRaw(this.colliderSet, this.colliderSet.raw.coCastShape(this.handle, d, f, p, u, w, a, c));
            return d.free(), p.free(), u.free(), w.free(), f.free(), b;
        }
        castCollider(t, r, e, i, n) {
            let a = l.intoRaw(t), c = l.intoRaw(e), d = St.fromRaw(this.colliderSet, this.colliderSet.raw.coCastCollider(this.handle, a, r.handle, c, i, n));
            return a.free(), c.free(), d;
        }
        intersectsShape(t, r, e) {
            let i = l.intoRaw(r), n = C.intoRaw(e), a = t.intoRaw(), c = this.colliderSet.raw.coIntersectsShape(this.handle, a, i, n);
            return i.free(), n.free(), a.free(), c;
        }
        contactShape(t, r, e, i) {
            let n = l.intoRaw(r), a = C.intoRaw(e), c = t.intoRaw(), d = et.fromRaw(this.colliderSet.raw.coContactShape(this.handle, c, n, a, i));
            return n.free(), a.free(), c.free(), d;
        }
        contactCollider(t, r) {
            return et.fromRaw(this.colliderSet.raw.coContactCollider(this.handle, t.handle, r));
        }
        castRay(t, r, e) {
            let i = l.intoRaw(t.origin), n = l.intoRaw(t.dir), a = this.colliderSet.raw.coCastRay(this.handle, i, n, r, e);
            return i.free(), n.free(), a;
        }
        castRayAndGetNormal(t, r, e) {
            let i = l.intoRaw(t.origin), n = l.intoRaw(t.dir), a = gt.fromRaw(this.colliderSet.raw.coCastRayAndGetNormal(this.handle, i, n, r, e));
            return i.free(), n.free(), a;
        }
    };
    (function(s) {
        s[s.Density = 0] = "Density", s[s.Mass = 1] = "Mass", s[s.MassProps = 2] = "MassProps";
    })(Z || (Z = {}));
    x = class {
        constructor(t){
            this.enabled = !0, this.shape = t, this.massPropsMode = Z.Density, this.density = 1, this.friction = .5, this.restitution = 0, this.rotation = C.identity(), this.translation = l.zeros(), this.isSensor = !1, this.collisionGroups = 4294967295, this.solverGroups = 4294967295, this.frictionCombineRule = pt.Average, this.restitutionCombineRule = pt.Average, this.activeCollisionTypes = xt.DEFAULT, this.activeEvents = 0, this.activeHooks = 0, this.mass = 0, this.centerOfMass = l.zeros(), this.contactForceEventThreshold = 0, this.principalAngularInertia = 0, this.rotationsEnabled = !0;
        }
        static ball(t) {
            const r = new fr(t);
            return new x(r);
        }
        static capsule(t, r) {
            const e = new gr(t, r);
            return new x(e);
        }
        static segment(t, r) {
            const e = new Sr(t, r);
            return new x(e);
        }
        static triangle(t, r, e) {
            const i = new Rr(t, r, e);
            return new x(i);
        }
        static roundTriangle(t, r, e, i) {
            const n = new vr(t, r, e, i);
            return new x(n);
        }
        static polyline(t, r) {
            const e = new Cr(t, r);
            return new x(e);
        }
        static trimesh(t, r) {
            const e = new Ar(t, r);
            return new x(e);
        }
        static cuboid(t, r) {
            const e = new br(t, r);
            return new x(e);
        }
        static roundCuboid(t, r, e) {
            const i = new yr(t, r, e);
            return new x(i);
        }
        static halfspace(t) {
            const r = new mr(t);
            return new x(r);
        }
        static heightfield(t, r) {
            const e = new Er(t, r);
            return new x(e);
        }
        static convexHull(t) {
            const r = new Mt(t, !1);
            return new x(r);
        }
        static convexPolyline(t) {
            const r = new Mt(t, !0);
            return new x(r);
        }
        static roundConvexHull(t, r) {
            const e = new Tt(t, r, !1);
            return new x(e);
        }
        static roundConvexPolyline(t, r) {
            const e = new Tt(t, r, !0);
            return new x(e);
        }
        setTranslation(t, r) {
            if (typeof t != "number" || typeof r != "number") throw TypeError("The translation components must be numbers.");
            return this.translation = {
                x: t,
                y: r
            }, this;
        }
        setRotation(t) {
            return this.rotation = t, this;
        }
        setSensor(t) {
            return this.isSensor = t, this;
        }
        setEnabled(t) {
            return this.enabled = t, this;
        }
        setDensity(t) {
            return this.massPropsMode = Z.Density, this.density = t, this;
        }
        setMass(t) {
            return this.massPropsMode = Z.Mass, this.mass = t, this;
        }
        setMassProperties(t, r, e) {
            return this.massPropsMode = Z.MassProps, this.mass = t, l.copy(this.centerOfMass, r), this.principalAngularInertia = e, this;
        }
        setRestitution(t) {
            return this.restitution = t, this;
        }
        setFriction(t) {
            return this.friction = t, this;
        }
        setFrictionCombineRule(t) {
            return this.frictionCombineRule = t, this;
        }
        setRestitutionCombineRule(t) {
            return this.restitutionCombineRule = t, this;
        }
        setCollisionGroups(t) {
            return this.collisionGroups = t, this;
        }
        setSolverGroups(t) {
            return this.solverGroups = t, this;
        }
        setActiveHooks(t) {
            return this.activeHooks = t, this;
        }
        setActiveEvents(t) {
            return this.activeEvents = t, this;
        }
        setActiveCollisionTypes(t) {
            return this.activeCollisionTypes = t, this;
        }
        setContactForceEventThreshold(t) {
            return this.contactForceEventThreshold = t, this;
        }
    };
    ne = class {
        constructor(t){
            this.raw = t || new P, this.map = new Wt, t && t.forEachColliderHandle((r)=>{
                this.map.set(r, new tr(this, r, null));
            });
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0, this.map && this.map.clear(), this.map = void 0;
        }
        castClosure(t) {
            return (r)=>{
                if (t) return t(this.get(r));
            };
        }
        finalizeDeserialization(t) {
            this.map.forEach((r)=>r.finalizeDeserialization(t));
        }
        createCollider(t, r, e) {
            let i = e != null && e != null;
            if (i && isNaN(e)) throw Error("Cannot create a collider with a parent rigid-body handle that is not a number.");
            let n = r.shape.intoRaw(), a = l.intoRaw(r.translation), c = C.intoRaw(r.rotation), d = l.intoRaw(r.centerOfMass), p = this.raw.createCollider(r.enabled, n, a, c, r.massPropsMode, r.mass, d, r.principalAngularInertia, r.density, r.friction, r.restitution, r.frictionCombineRule, r.restitutionCombineRule, r.isSensor, r.collisionGroups, r.solverGroups, r.activeCollisionTypes, r.activeHooks, r.activeEvents, r.contactForceEventThreshold, i, i ? e : 0, t.raw);
            n.free(), a.free(), c.free(), d.free();
            let u = i ? t.get(e) : null, w = new tr(this, p, u, r.shape);
            return this.map.set(p, w), w;
        }
        remove(t, r, e, i) {
            this.raw.remove(t, r.raw, e.raw, i), this.unmap(t);
        }
        unmap(t) {
            this.map.delete(t);
        }
        get(t) {
            return this.map.get(t);
        }
        len() {
            return this.map.len();
        }
        contains(t) {
            return this.get(t) != null;
        }
        forEach(t) {
            this.map.forEach(t);
        }
        getAll() {
            return this.map.getAll();
        }
    };
    se = class {
        constructor(t){
            this.raw = t || new It;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        step(t, r, e, i, n, a, c, d, p, u, w, f) {
            let b = l.intoRaw(t);
            w ? this.raw.stepWithEvents(b, r.raw, e.raw, i.raw, n.raw, a.raw, c.raw, d.raw, p.raw, u.raw, w.raw, f, f ? f.filterContactPair : null, f ? f.filterIntersectionPair : null) : this.raw.step(b, r.raw, e.raw, i.raw, n.raw, a.raw, c.raw, d.raw, p.raw, u.raw), b.free();
        }
    };
    (function(s) {
        s[s.EXCLUDE_FIXED = 1] = "EXCLUDE_FIXED", s[s.EXCLUDE_KINEMATIC = 2] = "EXCLUDE_KINEMATIC", s[s.EXCLUDE_DYNAMIC = 4] = "EXCLUDE_DYNAMIC", s[s.EXCLUDE_SENSORS = 8] = "EXCLUDE_SENSORS", s[s.EXCLUDE_SOLIDS = 16] = "EXCLUDE_SOLIDS", s[s.ONLY_DYNAMIC = 3] = "ONLY_DYNAMIC", s[s.ONLY_KINEMATIC = 5] = "ONLY_KINEMATIC", s[s.ONLY_FIXED = 6] = "ONLY_FIXED";
    })(rr || (rr = {}));
    ae = class {
        constructor(t){
            this.raw = t || new ht;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        update(t, r) {
            this.raw.update(t.raw, r.raw);
        }
        castRay(t, r, e, i, n, a, c, d, p, u) {
            let w = l.intoRaw(e.origin), f = l.intoRaw(e.dir), b = Ot.fromRaw(r, this.raw.castRay(t.raw, r.raw, w, f, i, n, a, c, d, p, u));
            return w.free(), f.free(), b;
        }
        castRayAndGetNormal(t, r, e, i, n, a, c, d, p, u) {
            let w = l.intoRaw(e.origin), f = l.intoRaw(e.dir), b = wt.fromRaw(r, this.raw.castRayAndGetNormal(t.raw, r.raw, w, f, i, n, a, c, d, p, u));
            return w.free(), f.free(), b;
        }
        intersectionsWithRay(t, r, e, i, n, a, c, d, p, u, w) {
            let f = l.intoRaw(e.origin), b = l.intoRaw(e.dir), I = (H)=>a(wt.fromRaw(r, H));
            this.raw.intersectionsWithRay(t.raw, r.raw, f, b, i, n, I, c, d, p, u, w), f.free(), b.free();
        }
        intersectionWithShape(t, r, e, i, n, a, c, d, p, u) {
            let w = l.intoRaw(e), f = C.intoRaw(i), b = n.intoRaw(), I = this.raw.intersectionWithShape(t.raw, r.raw, w, f, b, a, c, d, p, u);
            return w.free(), f.free(), b.free(), I;
        }
        projectPoint(t, r, e, i, n, a, c, d, p) {
            let u = l.intoRaw(e), w = ut.fromRaw(r, this.raw.projectPoint(t.raw, r.raw, u, i, n, a, c, d, p));
            return u.free(), w;
        }
        projectPointAndGetFeature(t, r, e, i, n, a, c, d) {
            let p = l.intoRaw(e), u = ut.fromRaw(r, this.raw.projectPointAndGetFeature(t.raw, r.raw, p, i, n, a, c, d));
            return p.free(), u;
        }
        intersectionsWithPoint(t, r, e, i, n, a, c, d, p) {
            let u = l.intoRaw(e);
            this.raw.intersectionsWithPoint(t.raw, r.raw, u, i, n, a, c, d, p), u.free();
        }
        castShape(t, r, e, i, n, a, c, d, p, u, w, f, b) {
            let I = l.intoRaw(e), H = C.intoRaw(i), B = l.intoRaw(n), V = a.intoRaw(), Y = St.fromRaw(r, this.raw.castShape(t.raw, r.raw, I, H, B, V, c, d, p, u, w, f, b));
            return I.free(), H.free(), B.free(), V.free(), Y;
        }
        intersectionsWithShape(t, r, e, i, n, a, c, d, p, u, w) {
            let f = l.intoRaw(e), b = C.intoRaw(i), I = n.intoRaw();
            this.raw.intersectionsWithShape(t.raw, r.raw, f, b, I, a, c, d, p, u, w), f.free(), b.free(), I.free();
        }
        collidersWithAabbIntersectingAabb(t, r, e) {
            let i = l.intoRaw(t), n = l.intoRaw(r);
            this.raw.collidersWithAabbIntersectingAabb(i, n, e), i.free(), n.free();
        }
    };
    er = class {
        constructor(t){
            this.raw = t || new Pt;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        serializeAll(t, r, e, i, n, a, c, d, p) {
            let u = l.intoRaw(t);
            const w = this.raw.serializeAll(u, r.raw, e.raw, i.raw, n.raw, a.raw, c.raw, d.raw, p.raw);
            return u.free(), w;
        }
        deserializeAll(t) {
            return Bt.fromRaw(this.raw.deserializeAll(t));
        }
    };
    oe = class {
        constructor(t, r){
            this.vertices = t, this.colors = r;
        }
    };
    ce = class {
        constructor(t){
            this.raw = t || new At;
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0, this.vertices = void 0, this.colors = void 0;
        }
        render(t, r, e, i, n) {
            this.raw.render(t.raw, r.raw, e.raw, i.raw, n.raw), this.vertices = this.raw.vertices(), this.colors = this.raw.colors();
        }
    };
    le = class {
    };
    he = class {
        constructor(t, r, e, i, n){
            this.params = r, this.bodies = e, this.colliders = i, this.queries = n, this.raw = new Et(t), this.rawCharacterCollision = new ct, this._applyImpulsesToDynamicBodies = !1, this._characterMass = null;
        }
        free() {
            this.raw && (this.raw.free(), this.rawCharacterCollision.free()), this.raw = void 0, this.rawCharacterCollision = void 0;
        }
        up() {
            return this.raw.up();
        }
        setUp(t) {
            let r = l.intoRaw(t);
            return this.raw.setUp(r);
        }
        applyImpulsesToDynamicBodies() {
            return this._applyImpulsesToDynamicBodies;
        }
        setApplyImpulsesToDynamicBodies(t) {
            this._applyImpulsesToDynamicBodies = t;
        }
        characterMass() {
            return this._characterMass;
        }
        setCharacterMass(t) {
            this._characterMass = t;
        }
        offset() {
            return this.raw.offset();
        }
        setOffset(t) {
            this.raw.setOffset(t);
        }
        slideEnabled() {
            return this.raw.slideEnabled();
        }
        setSlideEnabled(t) {
            this.raw.setSlideEnabled(t);
        }
        autostepMaxHeight() {
            return this.raw.autostepMaxHeight();
        }
        autostepMinWidth() {
            return this.raw.autostepMinWidth();
        }
        autostepIncludesDynamicBodies() {
            return this.raw.autostepIncludesDynamicBodies();
        }
        autostepEnabled() {
            return this.raw.autostepEnabled();
        }
        enableAutostep(t, r, e) {
            this.raw.enableAutostep(t, r, e);
        }
        disableAutostep() {
            return this.raw.disableAutostep();
        }
        maxSlopeClimbAngle() {
            return this.raw.maxSlopeClimbAngle();
        }
        setMaxSlopeClimbAngle(t) {
            this.raw.setMaxSlopeClimbAngle(t);
        }
        minSlopeSlideAngle() {
            return this.raw.minSlopeSlideAngle();
        }
        setMinSlopeSlideAngle(t) {
            this.raw.setMinSlopeSlideAngle(t);
        }
        snapToGroundDistance() {
            return this.raw.snapToGroundDistance();
        }
        enableSnapToGround(t) {
            this.raw.enableSnapToGround(t);
        }
        disableSnapToGround() {
            this.raw.disableSnapToGround();
        }
        snapToGroundEnabled() {
            return this.raw.snapToGroundEnabled();
        }
        computeColliderMovement(t, r, e, i, n) {
            let a = l.intoRaw(r);
            this.raw.computeColliderMovement(this.params.dt, this.bodies.raw, this.colliders.raw, this.queries.raw, t.handle, a, this._applyImpulsesToDynamicBodies, this._characterMass, e, i, this.colliders.castClosure(n)), a.free();
        }
        computedMovement() {
            return l.fromRaw(this.raw.computedMovement());
        }
        computedGrounded() {
            return this.raw.computedGrounded();
        }
        numComputedCollisions() {
            return this.raw.numComputedCollisions();
        }
        computedCollision(t, r) {
            if (this.raw.computedCollision(t, this.rawCharacterCollision)) {
                let e = this.rawCharacterCollision;
                return r = r ?? new le, r.translationApplied = l.fromRaw(e.translationApplied()), r.translationRemaining = l.fromRaw(e.translationRemaining()), r.toi = e.toi(), r.witness1 = l.fromRaw(e.worldWitness1()), r.witness2 = l.fromRaw(e.worldWitness2()), r.normal1 = l.fromRaw(e.worldNormal1()), r.normal2 = l.fromRaw(e.worldNormal2()), r.collider = this.colliders.get(e.handle()), r;
            } else return null;
        }
    };
    Bt = class {
        constructor(t, r, e, i, n, a, c, d, p, u, w, f, b, I){
            this.gravity = t, this.integrationParameters = new Vr(r), this.islands = new te(e), this.broadPhase = new re(i), this.narrowPhase = new ee(n), this.bodies = new Br(a), this.colliders = new ne(c), this.impulseJoints = new Xr(d), this.multibodyJoints = new Zr(p), this.ccdSolver = new Qr(u), this.queryPipeline = new ae(w), this.physicsPipeline = new se(f), this.serializationPipeline = new er(b), this.debugRenderPipeline = new ce(I), this.characterControllers = new Set, this.impulseJoints.finalizeDeserialization(this.bodies), this.bodies.finalizeDeserialization(this.colliders), this.colliders.finalizeDeserialization(this.bodies);
        }
        free() {
            this.integrationParameters.free(), this.islands.free(), this.broadPhase.free(), this.narrowPhase.free(), this.bodies.free(), this.colliders.free(), this.impulseJoints.free(), this.multibodyJoints.free(), this.ccdSolver.free(), this.queryPipeline.free(), this.physicsPipeline.free(), this.serializationPipeline.free(), this.debugRenderPipeline.free(), this.characterControllers.forEach((t)=>t.free()), this.integrationParameters = void 0, this.islands = void 0, this.broadPhase = void 0, this.narrowPhase = void 0, this.bodies = void 0, this.colliders = void 0, this.ccdSolver = void 0, this.impulseJoints = void 0, this.multibodyJoints = void 0, this.queryPipeline = void 0, this.physicsPipeline = void 0, this.serializationPipeline = void 0, this.debugRenderPipeline = void 0, this.characterControllers = void 0;
        }
        static fromRaw(t) {
            return t ? new Bt(l.fromRaw(t.takeGravity()), t.takeIntegrationParameters(), t.takeIslandManager(), t.takeBroadPhase(), t.takeNarrowPhase(), t.takeBodies(), t.takeColliders(), t.takeImpulseJoints(), t.takeMultibodyJoints()) : null;
        }
        takeSnapshot() {
            return this.serializationPipeline.serializeAll(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints);
        }
        static restoreSnapshot(t) {
            return new er().deserializeAll(t);
        }
        debugRender() {
            return this.debugRenderPipeline.render(this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints, this.narrowPhase), new oe(this.debugRenderPipeline.vertices, this.debugRenderPipeline.colors);
        }
        step(t, r) {
            this.physicsPipeline.step(this.gravity, this.integrationParameters, this.islands, this.broadPhase, this.narrowPhase, this.bodies, this.colliders, this.impulseJoints, this.multibodyJoints, this.ccdSolver, t, r), this.queryPipeline.update(this.bodies, this.colliders);
        }
        propagateModifiedBodyPositionsToColliders() {
            this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw);
        }
        updateSceneQueries() {
            this.propagateModifiedBodyPositionsToColliders(), this.queryPipeline.update(this.bodies, this.colliders);
        }
        get timestep() {
            return this.integrationParameters.dt;
        }
        set timestep(t) {
            this.integrationParameters.dt = t;
        }
        get maxVelocityIterations() {
            return this.integrationParameters.maxVelocityIterations;
        }
        set maxVelocityIterations(t) {
            this.integrationParameters.maxVelocityIterations = t;
        }
        get maxVelocityFrictionIterations() {
            return this.integrationParameters.maxVelocityFrictionIterations;
        }
        set maxVelocityFrictionIterations(t) {
            this.integrationParameters.maxVelocityFrictionIterations = t;
        }
        get maxStabilizationIterations() {
            return this.integrationParameters.maxStabilizationIterations;
        }
        set maxStabilizationIterations(t) {
            this.integrationParameters.maxStabilizationIterations = t;
        }
        createRigidBody(t) {
            return this.bodies.createRigidBody(this.colliders, t);
        }
        createCharacterController(t) {
            let r = new he(t, this.integrationParameters, this.bodies, this.colliders, this.queryPipeline);
            return this.characterControllers.add(r), r;
        }
        removeCharacterController(t) {
            this.characterControllers.delete(t), t.free();
        }
        createCollider(t, r) {
            let e = r ? r.handle : void 0;
            return this.colliders.createCollider(this.bodies, t, e);
        }
        createImpulseJoint(t, r, e, i) {
            return this.impulseJoints.createJoint(this.bodies, t, r.handle, e.handle, i);
        }
        createMultibodyJoint(t, r, e, i) {
            return this.multibodyJoints.createJoint(t, r.handle, e.handle, i);
        }
        getRigidBody(t) {
            return this.bodies.get(t);
        }
        getCollider(t) {
            return this.colliders.get(t);
        }
        getImpulseJoint(t) {
            return this.impulseJoints.get(t);
        }
        getMultibodyJoint(t) {
            return this.multibodyJoints.get(t);
        }
        removeRigidBody(t) {
            this.bodies && this.bodies.remove(t.handle, this.islands, this.colliders, this.impulseJoints, this.multibodyJoints);
        }
        removeCollider(t, r) {
            this.colliders && this.colliders.remove(t.handle, this.islands, this.bodies, r);
        }
        removeImpulseJoint(t, r) {
            this.impulseJoints && this.impulseJoints.remove(t.handle, r);
        }
        removeMultibodyJoint(t, r) {
            this.impulseJoints && this.multibodyJoints.remove(t.handle, r);
        }
        forEachCollider(t) {
            this.colliders.forEach(t);
        }
        forEachRigidBody(t) {
            this.bodies.forEach(t);
        }
        forEachActiveRigidBody(t) {
            this.bodies.forEachActiveRigidBody(this.islands, t);
        }
        castRay(t, r, e, i, n, a, c, d) {
            return this.queryPipeline.castRay(this.bodies, this.colliders, t, r, e, i, n, a ? a.handle : null, c ? c.handle : null, this.colliders.castClosure(d));
        }
        castRayAndGetNormal(t, r, e, i, n, a, c, d) {
            return this.queryPipeline.castRayAndGetNormal(this.bodies, this.colliders, t, r, e, i, n, a ? a.handle : null, c ? c.handle : null, this.colliders.castClosure(d));
        }
        intersectionsWithRay(t, r, e, i, n, a, c, d, p) {
            this.queryPipeline.intersectionsWithRay(this.bodies, this.colliders, t, r, e, i, n, a, c ? c.handle : null, d ? d.handle : null, this.colliders.castClosure(p));
        }
        intersectionWithShape(t, r, e, i, n, a, c, d) {
            let p = this.queryPipeline.intersectionWithShape(this.bodies, this.colliders, t, r, e, i, n, a ? a.handle : null, c ? c.handle : null, this.colliders.castClosure(d));
            return p != null ? this.colliders.get(p) : null;
        }
        projectPoint(t, r, e, i, n, a, c) {
            return this.queryPipeline.projectPoint(this.bodies, this.colliders, t, r, e, i, n ? n.handle : null, a ? a.handle : null, this.colliders.castClosure(c));
        }
        projectPointAndGetFeature(t, r, e, i, n, a) {
            return this.queryPipeline.projectPointAndGetFeature(this.bodies, this.colliders, t, r, e, i ? i.handle : null, n ? n.handle : null, this.colliders.castClosure(a));
        }
        intersectionsWithPoint(t, r, e, i, n, a, c) {
            this.queryPipeline.intersectionsWithPoint(this.bodies, this.colliders, t, this.colliders.castClosure(r), e, i, n ? n.handle : null, a ? a.handle : null, this.colliders.castClosure(c));
        }
        castShape(t, r, e, i, n, a, c, d, p, u, w) {
            return this.queryPipeline.castShape(this.bodies, this.colliders, t, r, e, i, n, a, c, d, p ? p.handle : null, u ? u.handle : null, this.colliders.castClosure(w));
        }
        intersectionsWithShape(t, r, e, i, n, a, c, d, p) {
            this.queryPipeline.intersectionsWithShape(this.bodies, this.colliders, t, r, e, this.colliders.castClosure(i), n, a, c ? c.handle : null, d ? d.handle : null, this.colliders.castClosure(p));
        }
        collidersWithAabbIntersectingAabb(t, r, e) {
            this.queryPipeline.collidersWithAabbIntersectingAabb(t, r, this.colliders.castClosure(e));
        }
        contactsWith(t, r) {
            this.narrowPhase.contactsWith(t.handle, this.colliders.castClosure(r));
        }
        intersectionsWith(t, r) {
            this.narrowPhase.intersectionsWith(t.handle, this.colliders.castClosure(r));
        }
        contactPair(t, r, e) {
            this.narrowPhase.contactPair(t.handle, r.handle, e);
        }
        intersectionPair(t, r) {
            return this.narrowPhase.intersectionPair(t.handle, r.handle);
        }
    };
    (function(s) {
        s[s.COLLISION_EVENTS = 1] = "COLLISION_EVENTS", s[s.CONTACT_FORCE_EVENTS = 2] = "CONTACT_FORCE_EVENTS";
    })(ir || (ir = {}));
    de = class {
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        collider1() {
            return this.raw.collider1();
        }
        collider2() {
            return this.raw.collider2();
        }
        totalForce() {
            return l.fromRaw(this.raw.total_force());
        }
        totalForceMagnitude() {
            return this.raw.total_force_magnitude();
        }
        maxForceDirection() {
            return l.fromRaw(this.raw.max_force_direction());
        }
        maxForceMagnitude() {
            return this.raw.max_force_magnitude();
        }
    };
    xl = class {
        constructor(t, r){
            this.raw = r || new lt(t);
        }
        free() {
            this.raw && this.raw.free(), this.raw = void 0;
        }
        drainCollisionEvents(t) {
            this.raw.drainCollisionEvents(t);
        }
        drainContactForceEvents(t) {
            let r = new de;
            this.raw.drainContactForceEvents((e)=>{
                r.raw = e, t(r), r.free();
            });
        }
        clear() {
            this.raw.clear();
        }
    };
    (function(s) {
        s[s.FILTER_CONTACT_PAIRS = 1] = "FILTER_CONTACT_PAIRS", s[s.FILTER_INTERSECTION_PAIRS = 2] = "FILTER_INTERSECTION_PAIRS";
    })(nr || (nr = {}));
    (function(s) {
        s[s.EMPTY = 0] = "EMPTY", s[s.COMPUTE_IMPULSE = 1] = "COMPUTE_IMPULSE";
    })(sr || (sr = {}));
    Fl = function() {
        return ge();
    };
    wh = Object.freeze(Object.defineProperty({
        __proto__: null,
        get ActiveCollisionTypes () {
            return xt;
        },
        get ActiveEvents () {
            return ir;
        },
        get ActiveHooks () {
            return nr;
        },
        Ball: fr,
        BroadPhase: re,
        CCDSolver: Qr,
        Capsule: gr,
        CharacterCollision: le,
        get CoefficientCombineRule () {
            return pt;
        },
        Collider: tr,
        ColliderDesc: x,
        ColliderSet: ne,
        ConvexPolygon: Mt,
        Cuboid: br,
        DebugRenderBuffers: oe,
        DebugRenderPipeline: ce,
        EventQueue: xl,
        get FeatureType () {
            return it;
        },
        FixedImpulseJoint: qr,
        FixedMultibodyJoint: Kr,
        HalfSpace: mr,
        Heightfield: Er,
        ImpulseJoint: Q,
        ImpulseJointSet: Xr,
        IntegrationParameters: Vr,
        IslandManager: te,
        JointData: ot,
        get JointType () {
            return F;
        },
        KinematicCharacterController: he,
        get MassPropsMode () {
            return Z;
        },
        get MotorModel () {
            return Qt;
        },
        MultibodyJoint: tt,
        MultibodyJointSet: Zr,
        NarrowPhase: ee,
        PhysicsPipeline: se,
        PointColliderProjection: ut,
        PointProjection: yt,
        Polyline: Cr,
        PrismaticImpulseJoint: Jr,
        PrismaticMultibodyJoint: Yr,
        get QueryFilterFlags () {
            return rr;
        },
        QueryPipeline: ae,
        Ray: Tl,
        RayColliderIntersection: wt,
        RayColliderToi: Ot,
        RayIntersection: gt,
        RevoluteImpulseJoint: Ur,
        RevoluteMultibodyJoint: $r,
        RigidBody: Zt,
        RigidBodyDesc: N,
        RigidBodySet: Br,
        get RigidBodyType () {
            return k;
        },
        RotationOps: C,
        RoundConvexPolygon: Tt,
        RoundCuboid: yr,
        RoundTriangle: vr,
        Segment: Sr,
        SerializationPipeline: er,
        Shape: D,
        ShapeColliderTOI: St,
        ShapeContact: et,
        ShapeTOI: st,
        get ShapeType () {
            return v;
        },
        get SolverFlags () {
            return sr;
        },
        TempContactForceEvent: de,
        TempContactManifold: ie,
        TriMesh: Ar,
        Triangle: Rr,
        UnitImpulseJoint: wr,
        UnitMultibodyJoint: _r,
        Vector2: Or,
        VectorOps: l,
        World: Bt,
        version: Fl
    }, Symbol.toStringTag, {
        value: "Module"
    }));
})();
export { xt as ActiveCollisionTypes, ir as ActiveEvents, nr as ActiveHooks, fr as Ball, re as BroadPhase, Qr as CCDSolver, gr as Capsule, le as CharacterCollision, pt as CoefficientCombineRule, tr as Collider, x as ColliderDesc, ne as ColliderSet, Mt as ConvexPolygon, br as Cuboid, oe as DebugRenderBuffers, ce as DebugRenderPipeline, xl as EventQueue, it as FeatureType, qr as FixedImpulseJoint, Kr as FixedMultibodyJoint, mr as HalfSpace, Er as Heightfield, Q as ImpulseJoint, Xr as ImpulseJointSet, Vr as IntegrationParameters, te as IslandManager, ot as JointData, F as JointType, he as KinematicCharacterController, Z as MassPropsMode, Qt as MotorModel, tt as MultibodyJoint, Zr as MultibodyJointSet, ee as NarrowPhase, se as PhysicsPipeline, ut as PointColliderProjection, yt as PointProjection, Cr as Polyline, Jr as PrismaticImpulseJoint, Yr as PrismaticMultibodyJoint, rr as QueryFilterFlags, ae as QueryPipeline, Tl as Ray, wt as RayColliderIntersection, Ot as RayColliderToi, gt as RayIntersection, Ur as RevoluteImpulseJoint, $r as RevoluteMultibodyJoint, Zt as RigidBody, N as RigidBodyDesc, Br as RigidBodySet, k as RigidBodyType, C as RotationOps, Tt as RoundConvexPolygon, yr as RoundCuboid, vr as RoundTriangle, Sr as Segment, er as SerializationPipeline, D as Shape, St as ShapeColliderTOI, et as ShapeContact, st as ShapeTOI, v as ShapeType, sr as SolverFlags, de as TempContactForceEvent, ie as TempContactManifold, Ar as TriMesh, Rr as Triangle, wr as UnitImpulseJoint, _r as UnitMultibodyJoint, Or as Vector2, l as VectorOps, Bt as World, wh as default, Fl as version, __tla };
