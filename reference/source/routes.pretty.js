import {
 i as e,
 n as t,
 r as n,
 t as r
} from "./index-DoCyAnLn.js";
var i = e(n(), 1),
 a = t(),
 o = (0, i.createContext)(null),
 s = `glr-bolsa`,
 c = `glr-saved`;

function l({
 children: e
}) {
 let [t, n] = (0, i.useState)([]), [r, l] = (0, i.useState)([]), [u, d] = (0, i.useState)(!1), [f, p] = (0, i.useState)(!1), [m, h] = (0, i.useState)(null), [g, _] = (0, i.useState)(null), [v, y] = (0, i.useState)(!1), [b, x] = (0, i.useState)(!1);
 (0, i.useEffect)(() => {
  try {
   let e = JSON.parse(localStorage.getItem(s) || `[]`),
    t = JSON.parse(localStorage.getItem(c) || `[]`);
   Array.isArray(e) && n(e), Array.isArray(t) && l(t)
  } catch {}
  d(!0)
 }, []), (0, i.useEffect)(() => {
  u && localStorage.setItem(s, JSON.stringify(t))
 }, [t, u]), (0, i.useEffect)(() => {
  u && localStorage.setItem(c, JSON.stringify(r))
 }, [r, u]);
 let S = f || !!m || !!g || v || b;
 (0, i.useEffect)(() => {
  if (!S) return;
  let e = document.body.style.overflow;
  return document.body.style.overflow = `hidden`, () => {
   document.body.style.overflow = e
  }
 }, [S]);
 let C = (0, i.useCallback)((e, t = {}, r = 1) => {
   let i = `${e.id}|${t.color||``}|${t.size||``}`;
   n(n => n.find(e => e.key === i) ? n.map(e => e.key === i ? {
    ...e,
    qty: e.qty + r
   } : e) : [...n, {
    key: i,
    id: e.id,
    name: e.name,
    artist: e.artist,
    price: e.price,
    image: e.image,
    color: t.color || ``,
    size: t.size || ``,
    qty: r
   }]), h(null), p(!0)
  }, []),
  w = (0, i.useCallback)((e, t) => {
   n(n => n.flatMap(n => n.key === e ? t <= 0 ? [] : [{
    ...n,
    qty: t
   }] : [n]))
  }, []),
  T = (0, i.useCallback)(e => {
   n(t => t.filter(t => t.key !== e))
  }, []),
  E = (0, i.useCallback)(() => n([]), []),
  ee = (0, i.useCallback)(e => {
   l(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e])
  }, []),
  te = {
   items: t,
   count: t.reduce((e, t) => e + t.qty, 0),
   subtotal: t.reduce((e, t) => e + t.qty * t.price, 0),
   addItem: C,
   setQty: w,
   removeItem: T,
   clearCart: E,
   saved: r,
   toggleSaved: ee,
   cartOpen: f,
   setCartOpen: p,
   quickView: m,
   setQuickView: h,
   artist: g,
   setArtist: _,
   searchOpen: v,
   setSearchOpen: y,
   savedOpen: b,
   setSavedOpen: x
  };
 return (0, a.jsx)(o.Provider, {
  value: te,
  children: e
 })
}

function u() {
 let e = (0, i.useContext)(o);
 if (!e) throw Error(`useShop must be used inside ShopProvider`);
 return e
}
var d = `M 168 0 C 168 260 330 330 320 580 C 310 830 700 880 700 1130 C 700 1380 300 1420 300 1670 C 300 1920 720 1960 720 2210 C 720 2460 280 2500 280 2750 C 280 3000 700 3040 700 3290 C 700 3540 320 3580 320 3830 C 320 4080 720 4120 720 4370 C 720 4620 300 4660 300 4910 C 300 5160 700 5200 700 5450 C 700 5700 340 5740 340 5990 C 340 6240 700 6280 700 6530 C 700 6780 360 6820 360 7070 C 360 7320 640 7400 620 7650 C 600 7900 420 8000 420 8250 C 420 8500 660 8600 640 8850 C 620 9100 480 9200 480 9450 C 480 9700 520 9850 500 10000`,
 f = [`M 320 580 C 420 640 470 720 560 760`, `M 700 1130 C 600 1190 540 1270 470 1320`, `M 300 1670 C 400 1730 460 1810 520 1860`];

function p() {
 let [e, t] = (0, i.useState)(0), n = (0, i.useRef)(0);
 return (0, i.useEffect)(() => {
  let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
   r = () => {
    n.current = 0;
    let e = document.documentElement.scrollHeight - window.innerHeight;
    t(e > 0 ? Math.min(1, Math.max(0, window.scrollY / e)) : 1)
   },
   i = () => {
    n.current ||= requestAnimationFrame(r)
   };
  if (e.matches) t(1);
  else return r(), window.addEventListener(`scroll`, i, {
   passive: !0
  }), window.addEventListener(`resize`, i), () => {
   window.removeEventListener(`scroll`, i), window.removeEventListener(`resize`, i), n.current && cancelAnimationFrame(n.current)
  }
 }, []), (0, a.jsx)(`div`, {
  className: `pointer-events-none absolute inset-0 z-[5] hidden sm:block`,
  "aria-hidden": `true`,
  children: (0, a.jsxs)(`svg`, {
   width: `100%`,
   height: `100%`,
   viewBox: `0 0 1000 10000`,
   preserveAspectRatio: `none`,
   className: `overflow-visible`,
   children: [(0, a.jsx)(`defs`, {
    children: (0, a.jsxs)(`linearGradient`, {
     id: `glr-root`,
     x1: `0`,
     y1: `0`,
     x2: `0.35`,
     y2: `1`,
     children: [(0, a.jsx)(`stop`, {
      offset: `0%`,
      stopColor: `#FF9E1B`,
      stopOpacity: `0.95`
     }), (0, a.jsx)(`stop`, {
      offset: `55%`,
      stopColor: `#FF9E1B`,
      stopOpacity: `0.8`
     }), (0, a.jsx)(`stop`, {
      offset: `100%`,
      stopColor: `#E4007C`,
      stopOpacity: `0.75`
     })]
    })
   }), (0, a.jsxs)(`g`, {
    fill: `none`,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
    children: [(0, a.jsx)(`path`, {
     d,
     stroke: `#FF9E1B`,
     strokeOpacity: `0.16`,
     strokeWidth: `14`,
     vectorEffect: `non-scaling-stroke`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - e
    }), (0, a.jsx)(`path`, {
     d,
     stroke: `url(#glr-root)`,
     strokeWidth: `2.4`,
     vectorEffect: `non-scaling-stroke`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - e
    }), f.map((t, n) => (0, a.jsx)(`path`, {
     d: t,
     stroke: `#FF9E1B`,
     strokeOpacity: `0.55`,
     strokeWidth: `1.6`,
     vectorEffect: `non-scaling-stroke`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - Math.max(0, (e - .08 - n * .03) / .5)
    }, n))]
   })]
  })
 })
}
var m = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
 h = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim(),
 g = {
  xmlns: `http://www.w3.org/2000/svg`,
  width: 24,
  height: 24,
  viewBox: `0 0 24 24`,
  fill: `none`,
  stroke: `currentColor`,
  strokeWidth: 2,
  strokeLinecap: `round`,
  strokeLinejoin: `round`
 },
 _ = (0, i.forwardRef)(({
  color: e = `currentColor`,
  size: t = 24,
  strokeWidth: n = 2,
  absoluteStrokeWidth: r,
  className: a = ``,
  children: o,
  iconNode: s,
  ...c
 }, l) => (0, i.createElement)(`svg`, {
  ref: l,
  ...g,
  width: t,
  height: t,
  stroke: e,
  strokeWidth: r ? Number(n) * 24 / Number(t) : n,
  className: h(`lucide`, a),
  ...c
 }, [...s.map(([e, t]) => (0, i.createElement)(e, t)), ...Array.isArray(o) ? o : [o]])),
 v = (e, t) => {
  let n = (0, i.forwardRef)(({
   className: n,
   ...r
  }, a) => (0, i.createElement)(_, {
   ref: a,
   iconNode: t,
   className: h(`lucide-${m(e)}`, n),
   ...r
  }));
  return n.displayName = `${e}`, n
 },
 y = v(`ArrowLeft`, [
  [`path`, {
   d: `m12 19-7-7 7-7`,
   key: `1l729n`
  }],
  [`path`, {
   d: `M19 12H5`,
   key: `x3x0zl`
  }]
 ]),
 b = v(`ArrowRight`, [
  [`path`, {
   d: `M5 12h14`,
   key: `1ays0h`
  }],
  [`path`, {
   d: `m12 5 7 7-7 7`,
   key: `xquz4c`
  }]
 ]),
 x = v(`Check`, [
  [`path`, {
   d: `M20 6 9 17l-5-5`,
   key: `1gmf2c`
  }]
 ]),
 S = v(`Facebook`, [
  [`path`, {
   d: `M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z`,
   key: `1jg4f8`
  }]
 ]),
 C = v(`Heart`, [
  [`path`, {
   d: `M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`,
   key: `c3ymky`
  }]
 ]),
 w = v(`Instagram`, [
  [`rect`, {
   width: `20`,
   height: `20`,
   x: `2`,
   y: `2`,
   rx: `5`,
   ry: `5`,
   key: `2e1cvw`
  }],
  [`path`, {
   d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,
   key: `9exkf1`
  }],
  [`line`, {
   x1: `17.5`,
   x2: `17.51`,
   y1: `6.5`,
   y2: `6.5`,
   key: `r4j83e`
  }]
 ]),
 T = v(`Lock`, [
  [`rect`, {
   width: `18`,
   height: `11`,
   x: `3`,
   y: `11`,
   rx: `2`,
   ry: `2`,
   key: `1w4ew1`
  }],
  [`path`, {
   d: `M7 11V7a5 5 0 0 1 10 0v4`,
   key: `fwvmzm`
  }]
 ]),
 E = v(`MapPin`, [
  [`path`, {
   d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
   key: `1r0f0z`
  }],
  [`circle`, {
   cx: `12`,
   cy: `10`,
   r: `3`,
   key: `ilqhr7`
  }]
 ]),
 ee = v(`Menu`, [
  [`line`, {
   x1: `4`,
   x2: `20`,
   y1: `12`,
   y2: `12`,
   key: `1e0a9i`
  }],
  [`line`, {
   x1: `4`,
   x2: `20`,
   y1: `6`,
   y2: `6`,
   key: `1owob3`
  }],
  [`line`, {
   x1: `4`,
   x2: `20`,
   y1: `18`,
   y2: `18`,
   key: `yk5zj1`
  }]
 ]),
 te = v(`Minus`, [
  [`path`, {
   d: `M5 12h14`,
   key: `1ays0h`
  }]
 ]),
 D = v(`Plus`, [
  [`path`, {
   d: `M5 12h14`,
   key: `1ays0h`
  }],
  [`path`, {
   d: `M12 5v14`,
   key: `s699le`
  }]
 ]),
 O = v(`Search`, [
  [`circle`, {
   cx: `11`,
   cy: `11`,
   r: `8`,
   key: `4ej97u`
  }],
  [`path`, {
   d: `m21 21-4.3-4.3`,
   key: `1qie3q`
  }]
 ]),
 k = v(`ShoppingBag`, [
  [`path`, {
   d: `M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z`,
   key: `hou9p0`
  }],
  [`path`, {
   d: `M3 6h18`,
   key: `d0wm0j`
  }],
  [`path`, {
   d: `M16 10a4 4 0 0 1-8 0`,
   key: `1ltviw`
  }]
 ]),
 ne = v(`Trash2`, [
  [`path`, {
   d: `M3 6h18`,
   key: `d0wm0j`
  }],
  [`path`, {
   d: `M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`,
   key: `4alrt4`
  }],
  [`path`, {
   d: `M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2`,
   key: `v07s0e`
  }],
  [`line`, {
   x1: `10`,
   x2: `10`,
   y1: `11`,
   y2: `17`,
   key: `1uufr5`
  }],
  [`line`, {
   x1: `14`,
   x2: `14`,
   y1: `11`,
   y2: `17`,
   key: `xtxkd`
  }]
 ]),
 A = v(`X`, [
  [`path`, {
   d: `M18 6 6 18`,
   key: `1bl5f8`
  }],
  [`path`, {
   d: `m6 6 12 12`,
   key: `d8bk6v`
  }]
 ]);

function re({
 className: e = ``
}) {
 return (0, a.jsxs)(`svg`, {
  viewBox: `0 0 34 36`,
  className: e,
  "aria-hidden": `true`,
  fill: `none`,
  children: [(0, a.jsx)(`path`, {
   d: `M6 13.5C6 8 11 4 17 4s11 4 11 9.5`,
   fill: `#D3261F`
  }), (0, a.jsx)(`path`, {
   d: `M5 13.6h24`,
   stroke: `#D3261F`,
   strokeWidth: `2.6`,
   strokeLinecap: `round`
  }), (0, a.jsx)(`circle`, {
   cx: `17`,
   cy: `4.6`,
   r: `1.8`,
   fill: `#F4EDE1`
  }), (0, a.jsx)(`path`, {
   d: `M8.4 14.6c0-1.1 3.8-2.2 8.6-2.2s8.6 1.1 8.6 2.2v7.2c0 3.1-2.2 4.7-4.3 5.8v3.4c0 1.3-1.1 2.4-2.4 2.4h-3.8c-1.3 0-2.4-1.1-2.4-2.4v-3.4c-2.1-1.1-4.3-2.7-4.3-5.8v-7.2Z`,
   fill: `#F4EDE1`
  }), (0, a.jsx)(`ellipse`, {
   cx: `13`,
   cy: `19.1`,
   rx: `2.2`,
   ry: `2.5`,
   fill: `#0E0B0A`
  }), (0, a.jsx)(`ellipse`, {
   cx: `21`,
   cy: `19.1`,
   rx: `2.2`,
   ry: `2.5`,
   fill: `#0E0B0A`
  }), (0, a.jsx)(`path`, {
   d: `M17 21.9l1.4 2.4h-2.8L17 21.9Z`,
   fill: `#0E0B0A`
  }), (0, a.jsx)(`path`, {
   d: `M14.2 27.4h5.6`,
   stroke: `#0E0B0A`,
   strokeWidth: `1`,
   strokeLinecap: `round`
  }), (0, a.jsx)(`circle`, {
   cx: `11`,
   cy: `23.8`,
   r: `1`,
   fill: `#E4007C`
  }), (0, a.jsx)(`circle`, {
   cx: `23`,
   cy: `23.8`,
   r: `1`,
   fill: `#10A5A3`
  })]
 })
}
var j = {
 sm: {
  word: `text-[20px]`,
  tag: `text-[6.5px]`,
  skull: `h-5 w-5`
 },
 md: {
  word: `text-[26px]`,
  tag: `text-[7.5px]`,
  skull: `h-6 w-6`
 },
 lg: {
  word: `text-[46px] sm:text-[58px]`,
  tag: `text-[9px]`,
  skull: `h-9 w-9`
 }
};

function M({
 size: e = `md`,
 className: t = ``,
 skulls: n = !0
}) {
 let i = j[e] || j.md;
 return (0, a.jsxs)(`div`, {
  className: r(`flex items-center gap-2`, t),
  children: [n && (0, a.jsx)(re, {
   className: r(`shrink-0 drop-shadow-[0_0_10px_rgba(211,38,31,0.45)]`, i.skull)
  }), (0, a.jsxs)(`div`, {
   className: `leading-none`,
   children: [(0, a.jsxs)(`div`, {
    className: `flex flex-col`,
    children: [(0, a.jsx)(`span`, {
     className: r(`font-serif italic leading-[0.82] text-[#D3261F]`, i.word),
     style: {
      transform: `rotate(-3deg)`,
      textShadow: `0 0 24px rgba(211,38,31,0.35)`
     },
     children: `Goodlife`
    }), (0, a.jsx)(`span`, {
     className: r(`pl-[14%] font-serif italic leading-[0.82] text-[#D3261F]`, i.word),
     style: {
      transform: `rotate(-1deg)`,
      textShadow: `0 0 24px rgba(211,38,31,0.35)`
     },
     children: `Roots`
    })]
   }), (0, a.jsx)(`div`, {
    className: r(`mt-1.5 font-semibold uppercase text-[#F4EDE1]/55`, i.tag),
    style: {
     letterSpacing: `0.34em`
    },
    children: `Est. 1998`
   })]
  })]
 })
}

function N({
 className: e = ``
}) {
 return (0, a.jsxs)(`svg`, {
  viewBox: `0 0 64 78`,
  className: e,
  fill: `none`,
  "aria-hidden": `true`,
  children: [(0, a.jsxs)(`g`, {
   stroke: `currentColor`,
   strokeWidth: `1.5`,
   strokeLinecap: `round`,
   strokeLinejoin: `round`,
   children: [(0, a.jsx)(`path`, {
    d: `M32 8c-9.5 0-17 6.4-17 14.6 0 5.2 2.4 8.8 5.4 11.4`
   }), (0, a.jsx)(`path`, {
    d: `M32 8c9.5 0 17 6.4 17 14.6 0 5.2-2.4 8.8-5.4 11.4`
   }), (0, a.jsx)(`path`, {
    d: `M17.6 32.4C14.6 35.6 13 39 13 42.4c0 6.6 5.4 11 13.4 12`
   }), (0, a.jsx)(`path`, {
    d: `M46.4 32.4C49.4 35.6 51 39 51 42.4c0 6.6-5.4 11-13.4 12`
   }), (0, a.jsx)(`path`, {
    d: `M32 11v24`
   }), (0, a.jsx)(`path`, {
    d: `M32 35v15`
   }), (0, a.jsx)(`path`, {
    d: `M32 50c-4.6 3.2-8 7.6-10 13.4`
   }), (0, a.jsx)(`path`, {
    d: `M32 50c4.6 3.2 8 7.6 10 13.4`
   }), (0, a.jsx)(`path`, {
    d: `M32 50c-1.4 5.6-2 11-1.2 17`
   }), (0, a.jsx)(`path`, {
    d: `M22 63.4c-3.2 1.2-5.6 3.4-7 6.6`
   }), (0, a.jsx)(`path`, {
    d: `M42 63.4c3.2 1.2 5.6 3.4 7 6.6`
   }), (0, a.jsx)(`path`, {
    d: `M32 66c-2 2-3.6 4.4-4.4 7.4`
   }), (0, a.jsx)(`path`, {
    d: `M32 66c2 2 3.6 4.4 4.4 7.4`
   })]
  }), (0, a.jsx)(`text`, {
   x: `32`,
   y: `31.5`,
   textAnchor: `middle`,
   fontFamily: `var(--font-serif)`,
   fontStyle: `italic`,
   fontSize: `11`,
   fill: `currentColor`,
   children: `glr`
  })]
 })
}
var P = {
  hero: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/5eb7cd10a7aa44dd78c8b1793cafcaae_generated_edc4d9f6.png`,
  treeTee: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/3846b94a0e21204a0189c6462f722f70_generated_544c82b4.png`,
  apron: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/acaa16592f6c5ac83aaa0227db4a31a9_generated_847f2479.png`,
  tileFramed: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/3cb758ce4eadb7755ddc7c59e5ba08ee_generated_6e9279fd.png`,
  clutch: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/14f0a70c0f3d30c80d6615e678e92f13_generated_8be813eb.png`,
  coasters: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/cd848df9e0ffb544bdee3260df417c95_generated_0b4e5ec1.png`,
  tileSquare: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/4003c042882312c6326fa7e41068275a_generated_17875968.png`,
  sweatshirt: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/7d6f96887d1e22f4da17a0aa318fe21b_generated_89065f9f.png`,
  ornament: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/786dade07cd8296c71bfc142d7a5992c_generated_a8020847.png`,
  craftTile: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/04fcba2517e7d7ba4845199297342021_generated_6c9533c0.png`,
  craftLeather: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/eece7213ce572208a5a395c42aad7c4b_generated_3a8bac9d.png`,
  craftScreen: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/4760f419ef695d59ad2011f23fdc3e17_generated_47327b7f.png`,
  mural: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/29ff5fc9bd02a35c5a63f41ef9e2d9db_generated_313babc1.png`,
  soil: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/6e59ef37f640e899c0869646c7199822_generated_a42d43b3.png`,
  student: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/cc0e7768de23e50de220687794f016a1_generated_275537d2.png`,
  tilesWall: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/11beb427ab809914abe7ec60321fbc0a_generated_a19ab982.png`,
  portrait1: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/52325ac56d9b208b4fe07c924595e26b_generated_ef549912.png`,
  portrait2: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/2e1f6b96bdf71b27aafcb57ba20b0d7b_generated_a677cc3e.png`,
  portrait3: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/780f96a81ee2afe70eccf086ab3a10c4_generated_a5666328.png`,
  portrait4: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/b3b6922876cedcafff81b08e3d3be0f4_generated_84a19c3e.png`,
  booth: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/0291c19423d18d65ace1b83c0037c912_generated_cd30d305.png`,
  customers: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/b6c516f74150993a84906bc4b1736ee1_generated_bc9a66b3.png`,
  craftSew: `https://media.base44.com/images/public/6b0dca47e2bcb73c2b37bda3/394e10e9a519c6f39b8284deb2661442_generated_b99f702f.png`
 },
 F = [{
  id: `tree-tee`,
  name: `Good Life Roots Tree T-Shirt`,
  artist: `Frank Cruz`,
  price: 24.98,
  category: `tees`,
  image: P.treeTee,
  altImage: P.craftScreen,
  colors: [`Black`, `Blue`, `Green`, `Sage`, `Tan`],
  colorHex: {
   Black: `#141110`,
   Blue: `#1F3A6B`,
   Green: `#2F5D3A`,
   Sage: `#9AA98B`,
   Tan: `#C9A87C`
  },
  sizes: [`S`, `M`, `L`, `XL`, `XXL`],
  oneOfOne: !1,
  blurb: `The tree that started it all. 60% organic cotton, water-based discharge print, printed in the USA.`,
  materials: `60% organic cotton · water-based discharge ink · printed in the USA`
 }, {
  id: `loteria-apron`,
  name: `Lotería Sarape Unisex Apron`,
  artist: `The Sewing Room`,
  price: 58,
  category: `aprons`,
  image: P.apron,
  altImage: P.craftSew,
  colors: [`Sarape Multi`, `Rojo`],
  sizes: [`One size`],
  oneOfOne: !1,
  blurb: `Heavyweight canvas with a deep front pocket, cut from woven sarape cloth. Ties long, wears in beautifully.`,
  materials: `Cotton canvas · woven sarape panel · hand-finished seams`
 }, {
  id: `casa-tile`,
  name: `“La Casa de los Abuelos” Framed Tile`,
  artist: `The Ceramics Bench`,
  price: 96,
  category: `tiles`,
  image: P.tileFramed,
  altImage: P.craftTile,
  colors: [],
  sizes: [],
  oneOfOne: !0,
  blurb: `Hand-painted ceramic tile in a reclaimed wood frame. The house your abuelos built, in marigold and terracotta.`,
  materials: `Glazed ceramic · reclaimed pine frame · hand-painted`
 }, {
  id: `leather-clutch`,
  name: `Hand-Tooled Leather Clutch`,
  artist: `The Leather Bench`,
  price: 145,
  category: `leather`,
  image: P.clutch,
  altImage: P.craftLeather,
  colors: [`Café`, `Negro`],
  sizes: [],
  oneOfOne: !0,
  blurb: `Every stamp set by hand — florals, calaveras, a little luck. Solid brass clasp, lined in cotton.`,
  materials: `Vegetable-tanned leather · brass hardware · hand-stamped`
 }, {
  id: `coasters`,
  name: `Calavera Coaster Set of 4`,
  artist: `The Ceramics Bench`,
  price: 42,
  category: `coasters`,
  image: P.coasters,
  altImage: P.craftTile,
  colors: [`Marigold / Rosa`, `Turquesa / Hueso`],
  sizes: [],
  oneOfOne: !1,
  blurb: `Four hand-painted Day of the Dead coasters, glazed to survive real life. Cork-backed.`,
  materials: `Glazed ceramic · cork backing · set of four`
 }, {
  id: `loteria-tile`,
  name: `Lotería Tile — La Luna`,
  artist: `The Ceramics Bench`,
  price: 34,
  category: `tiles`,
  image: P.tileSquare,
  altImage: P.tilesWall,
  colors: [],
  sizes: [],
  oneOfOne: !0,
  blurb: `One square tile, one moon, painted freehand. Display it alone or build a wall of them.`,
  materials: `Glazed ceramic · 6 in · hand-painted`
 }, {
  id: `roots-sweatshirt`,
  name: `Roots Sweatshirt`,
  artist: `Frank Cruz`,
  price: 58,
  category: `tees`,
  image: P.sweatshirt,
  altImage: P.craftScreen,
  colors: [`Sage`, `Black`, `Tan`],
  colorHex: {
   Sage: `#9AA98B`,
   Black: `#141110`,
   Tan: `#C9A87C`
  },
  sizes: [`S`, `M`, `L`, `XL`, `XXL`],
  oneOfOne: !1,
  blurb: `Heavy fleece, small chest print, built for cold nights at the mercado.`,
  materials: `Heavyweight cotton fleece · discharge print · printed in the USA`
 }, {
  id: `marigold-ornament`,
  name: `Marigold Ornament`,
  artist: `The Paint Table`,
  price: 16,
  category: `ornaments`,
  image: P.ornament,
  altImage: P.craftTile,
  colors: [],
  sizes: [],
  oneOfOne: !0,
  blurb: `A cempasúchil bloom with a tiny calavera at the center. Hand-painted, one at a time.`,
  materials: `Hand-painted ceramic · cotton thread`
 }],
 ie = [{
  id: `all`,
  label: `All`
 }, {
  id: `tees`,
  label: `Tees`
 }, {
  id: `aprons`,
  label: `Aprons`
 }, {
  id: `tiles`,
  label: `Tiles`
 }, {
  id: `leather`,
  label: `Leather`
 }],
 ae = [{
  id: `tiles`,
  label: `Tiles`,
  line: `Hand-painted · Square, Lotería, Framed`,
  image: P.tilesWall,
  accent: `#FF9E1B`,
  span: `lg:col-span-4 lg:row-span-2`,
  height: `min-h-[280px] lg:min-h-[440px]`
 }, {
  id: `aprons`,
  label: `Aprons`,
  line: `Sarape panels · Lotería pockets`,
  image: P.apron,
  accent: `#E4007C`,
  span: `lg:col-span-2 lg:row-span-2`,
  height: `min-h-[280px] lg:min-h-[440px]`
 }, {
  id: `tees`,
  label: `Tees & Sweatshirts`,
  line: `Printed in the USA`,
  image: P.treeTee,
  accent: `#10A5A3`,
  span: `lg:col-span-2`,
  height: `min-h-[220px]`
 }, {
  id: `leather`,
  label: `Leather`,
  line: `Purses & clutches`,
  image: P.clutch,
  accent: `#FF9E1B`,
  span: `lg:col-span-2`,
  height: `min-h-[220px]`
 }, {
  id: `coasters`,
  label: `Coasters`,
  line: `Calavera sets`,
  image: P.coasters,
  accent: `#E4007C`,
  span: `lg:col-span-1`,
  height: `min-h-[220px]`
 }, {
  id: `ornaments`,
  label: `Ornaments`,
  line: `Small works`,
  image: P.ornament,
  accent: `#10A5A3`,
  span: `lg:col-span-1`,
  height: `min-h-[220px]`
 }],
 oe = [{
  id: `frank`,
  name: `Frank Cruz`,
  craft: `Screen print & design`,
  hands: P.craftScreen,
  portrait: P.portrait1,
  bio: `Frank has been pulling ink since before Goodlife Roots had a name. His tree is on every shirt we print.`,
  pieces: [`tree-tee`, `roots-sweatshirt`]
 }, {
  id: `ceramics`,
  name: `The Ceramics Bench`,
  craft: `Hand-painted tiles & coasters`,
  hands: P.craftTile,
  portrait: P.portrait2,
  bio: `Tiny brushes, steady hands, a whole table of pigment. Every tile is painted one at a time.`,
  pieces: [`casa-tile`, `loteria-tile`, `coasters`]
 }, {
  id: `leather`,
  name: `The Leather Bench`,
  craft: `Tooled leather`,
  hands: P.craftLeather,
  portrait: P.portrait3,
  bio: `Stamped, cut and stitched by hand. No two pieces carry the same tooling marks.`,
  pieces: [`leather-clutch`]
 }, {
  id: `sewing`,
  name: `The Sewing Room`,
  craft: `Sarape aprons & cloth`,
  hands: P.craftSew,
  portrait: P.portrait4,
  bio: `Old machines, new cloth. The aprons are cut from sarape panels the crew picks out together.`,
  pieces: [`loteria-apron`]
 }, {
  id: `paint`,
  name: `The Paint Table`,
  craft: `Ornaments & small works`,
  hands: P.ornament,
  portrait: P.portrait2,
  bio: `Marigolds, calaveras and whatever the night asks for. The smallest pieces take the longest.`,
  pieces: [`marigold-ornament`]
 }, {
  id: `frames`,
  name: `The Frame Shop`,
  craft: `Reclaimed wood`,
  hands: P.tilesWall,
  portrait: P.portrait3,
  bio: `Frames cut from salvaged pine, sanded by hand so the grain reads like a fingerprint.`,
  pieces: [`casa-tile`]
 }, {
  id: `studio`,
  name: `The Studio`,
  craft: `Print & dye`,
  hands: P.craftScreen,
  portrait: P.portrait1,
  bio: `Where the screens dry, the shirts cure, and the whole familia argues about color.`,
  pieces: [`roots-sweatshirt`, `tree-tee`]
 }, {
  id: `crew`,
  name: `The Market Crew`,
  craft: `Booths & festivals`,
  hands: P.booth,
  portrait: P.portrait4,
  bio: `The ones who load the van at 5am and keep the lights on until the last visitor goes home.`,
  pieces: [`loteria-apron`, `coasters`]
 }],
 se = [{
  city: `Los Angeles`,
  x: 76,
  y: 104,
  note: `Eastside stockists`
 }, {
  city: `Santa Ana`,
  x: 80,
  y: 110,
  note: `Orange County`
 }, {
  city: `San Diego`,
  x: 88,
  y: 122,
  note: `South county`
 }, {
  city: `Santa Barbara`,
  x: 70,
  y: 96,
  note: `Central coast`
 }, {
  city: `Fresno`,
  x: 64,
  y: 72,
  note: `Central valley`
 }, {
  city: `Sacramento`,
  x: 50,
  y: 30,
  note: `North state`
 }, {
  city: `San Francisco`,
  x: 40,
  y: 46,
  note: `Bay Area`
 }],
 I = e => F.find(t => t.id === e),
 L = e => e.map(e => I(e)).filter(Boolean),
 R = e => e.toLocaleString(`en-US`, {
  style: `currency`,
  currency: `USD`,
  minimumFractionDigits: 2
 }),
 z = [{
  label: `Shop`,
  href: `#drop`
 }, {
  label: `Artists`,
  href: `#artists`
 }, {
  label: `Scholarships`,
  href: `#roots`
 }, {
  label: `Events`,
  href: `#find-us`
 }, {
  label: `Gallery`,
  href: `#familia`
 }, {
  label: `About`,
  href: `#story`
 }];

function ce() {
 let {
  count: e,
  setCartOpen: t,
  setSearchOpen: n,
  setSavedOpen: r
 } = u(), [o, s] = (0, i.useState)(!1);
 return (0, a.jsxs)(`header`, {
  className: `fixed inset-x-0 top-0 z-50`,
  children: [(0, a.jsx)(`div`, {
   className: `bg-[#E4007C] text-[#0E0B0A]`,
   children: (0, a.jsxs)(`p`, {
    className: `mx-auto max-w-[1500px] px-4 py-1.5 text-center text-[9.5px] font-semibold uppercase tracking-[0.16em] sm:text-[11px] sm:tracking-[0.2em]`,
    children: [`Every purchase helps send a student to college`, (0, a.jsx)(`span`, {
     className: `mx-2 opacity-50`,
     children: `·`
    }), `Free shipping over $`, 75]
   })
  }), (0, a.jsxs)(`div`, {
   className: `px-3 pt-3 sm:px-5`,
   children: [(0, a.jsxs)(`div`, {
    className: `glass mx-auto flex max-w-[1500px] items-center justify-between gap-4 rounded-[28px] px-3 py-2.5 sm:px-5`,
    children: [(0, a.jsxs)(`a`, {
     href: `#top`,
     className: `flex items-end gap-2`,
     "aria-label": `Goodlife Roots home`,
     children: [(0, a.jsx)(M, {
      size: `sm`,
      skulls: !1,
      className: `sm:hidden`
     }), (0, a.jsx)(M, {
      size: `md`,
      className: `hidden sm:flex`
     }), (0, a.jsx)(N, {
      className: `mb-0.5 hidden h-11 w-9 text-[#FF9E1B]/80 sm:block`
     })]
    }), (0, a.jsx)(`nav`, {
     className: `hidden items-center gap-7 lg:flex`,
     children: z.map(e => (0, a.jsxs)(`a`, {
      href: e.href,
      className: `group relative text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/75 transition-colors hover:text-[#FF9E1B]`,
      children: [e.label, (0, a.jsx)(`span`, {
       className: `absolute -bottom-1.5 left-0 h-px w-0 bg-[#FF9E1B] transition-all duration-300 group-hover:w-full`
      })]
     }, e.href))
    }), (0, a.jsxs)(`div`, {
     className: `flex items-center gap-1.5`,
     children: [(0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => n(!0),
      "aria-label": `Search the mercado`,
      className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 hover:text-[#FF9E1B]`,
      children: (0, a.jsx)(O, {
       className: `h-[18px] w-[18px]`
      })
     }), (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => r(!0),
      "aria-label": `Saved pieces`,
      className: `hidden h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 hover:text-[#E4007C] sm:grid`,
      children: (0, a.jsx)(C, {
       className: `h-[18px] w-[18px]`
      })
     }), (0, a.jsxs)(`button`, {
      type: `button`,
      onClick: () => t(!0),
      "aria-label": `La bolsa, ${e} items`,
      className: `relative grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/90 transition hover:bg-white/10 hover:text-[#FF9E1B]`,
      children: [(0, a.jsx)(k, {
       className: `h-[19px] w-[19px]`
      }), e > 0 && (0, a.jsx)(`span`, {
       className: `absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#FF9E1B] px-1 text-[10px] font-bold text-[#0E0B0A]`,
       children: e
      })]
     }), (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => s(e => !e),
      "aria-label": `Menu`,
      className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/80 transition hover:bg-white/10 lg:hidden`,
      children: o ? (0, a.jsx)(A, {
       className: `h-5 w-5`
      }) : (0, a.jsx)(ee, {
       className: `h-5 w-5`
      })
     })]
    })]
   }), o && (0, a.jsx)(`div`, {
    className: `glass-deep mx-auto mt-2 max-w-[1500px] rounded-[28px] p-3 lg:hidden`,
    children: (0, a.jsxs)(`div`, {
     className: `grid grid-cols-2 gap-1`,
     children: [z.map(e => (0, a.jsx)(`a`, {
      href: e.href,
      onClick: () => s(!1),
      className: `rounded-2xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/80 transition hover:bg-white/5 hover:text-[#FF9E1B]`,
      children: e.label
     }, e.href)), (0, a.jsx)(`a`, {
      href: `#contact`,
      onClick: () => s(!1),
      className: `rounded-2xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/80 transition hover:bg-white/5 hover:text-[#FF9E1B]`,
      children: `Contact`
     })]
    })
   })]
  })]
 })
}
var le = [{
  label: `The Drop`,
  href: `#drop`
 }, {
  label: `Tiles`,
  href: `#mercado`
 }, {
  label: `Tees & Sweatshirts`,
  href: `#mercado`
 }, {
  label: `Leather`,
  href: `#mercado`
 }, {
  label: `Aprons`,
  href: `#mercado`
 }],
 ue = [{
  label: `Scholarships`,
  href: `#roots`
 }, {
  label: `Artists`,
  href: `#artists`
 }, {
  label: `Events`,
  href: `#find-us`
 }, {
  label: `Wholesale`,
  href: `#find-us`
 }];

function de() {
 return (0, a.jsx)(`footer`, {
  id: `contact`,
  className: `relative overflow-hidden border-t border-[#FF9E1B]/15 bg-[#0E0B0A] pt-20`,
  children: (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: [(0, a.jsxs)(`div`, {
    className: `grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]`,
    children: [(0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(M, {
      size: `lg`
     }), (0, a.jsx)(`p`, {
      className: `mt-6 max-w-xs text-[15px] leading-relaxed text-[#F4EDE1]/60`,
      children: `Handmade by independent artists since 1998. Every purchase grows a future.`
     }), (0, a.jsxs)(`div`, {
      className: `mt-6 flex items-end gap-4`,
      children: [(0, a.jsx)(N, {
       className: `h-24 w-20 text-[#FF9E1B]`
      }), (0, a.jsx)(`svg`, {
       viewBox: `0 0 120 40`,
       className: `h-10 w-28 text-[#FF9E1B]/50`,
       "aria-hidden": `true`,
       children: (0, a.jsx)(`path`, {
        d: `M2 6 C26 6 30 24 54 24 C78 24 84 14 118 14`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.6`,
        strokeLinecap: `round`
       })
      })]
     })]
    }), (0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(`h3`, {
      className: `label text-[#FF9E1B]`,
      children: `Shop`
     }), (0, a.jsx)(`ul`, {
      className: `mt-5 space-y-3`,
      children: le.map(e => (0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: e.href,
        className: `text-[14px] text-[#F4EDE1]/60 transition hover:text-[#F4EDE1]`,
        children: e.label
       })
      }, e.label))
     })]
    }), (0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(`h3`, {
      className: `label text-[#FF9E1B]`,
      children: `Community`
     }), (0, a.jsx)(`ul`, {
      className: `mt-5 space-y-3`,
      children: ue.map(e => (0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: e.href,
        className: `text-[14px] text-[#F4EDE1]/60 transition hover:text-[#F4EDE1]`,
        children: e.label
       })
      }, e.label))
     })]
    }), (0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(`h3`, {
      className: `label text-[#FF9E1B]`,
      children: `Help`
     }), (0, a.jsxs)(`ul`, {
      className: `mt-5 space-y-3 text-[14px] text-[#F4EDE1]/60`,
      children: [(0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: `#find-us`,
        className: `transition hover:text-[#F4EDE1]`,
        children: `Shipping`
       })
      }), (0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: `#find-us`,
        className: `transition hover:text-[#F4EDE1]`,
        children: `Returns`
       })
      }), (0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: `mailto:goodliferoots@gmail.com`,
        className: `text-[#10A5A3] transition hover:text-[#FF9E1B]`,
        children: `goodliferoots@gmail.com`
       })
      }), (0, a.jsx)(`li`, {
       children: (0, a.jsx)(`a`, {
        href: `tel:+12132140420`,
        className: `transition hover:text-[#F4EDE1]`,
        children: `(213) 214-0420`
       })
      }), (0, a.jsx)(`li`, {
       className: `pt-2 text-[12px] uppercase tracking-[0.18em] text-[#F4EDE1]/35`,
       children: `Frank · Los Angeles`
      })]
     })]
    })]
   }), (0, a.jsxs)(`div`, {
    className: `mt-16 flex flex-col gap-4 border-t border-white/10 py-7 text-[11px] uppercase tracking-[0.16em] text-[#F4EDE1]/40 sm:flex-row sm:items-center sm:justify-between`,
    children: [(0, a.jsxs)(`p`, {
     children: [`© `, new Date().getFullYear(), ` Goodlife Roots`]
    }), (0, a.jsxs)(`div`, {
     className: `flex flex-wrap gap-5`,
     children: [(0, a.jsx)(`a`, {
      href: `#contact`,
      className: `transition hover:text-[#FF9E1B]`,
      children: `Privacy Policy`
     }), (0, a.jsx)(`a`, {
      href: `#contact`,
      className: `transition hover:text-[#FF9E1B]`,
      children: `Terms`
     }), (0, a.jsx)(`a`, {
      href: `#find-us`,
      className: `transition hover:text-[#FF9E1B]`,
      children: `Shipping & Returns`
     })]
    })]
   })]
  })
 })
}

function fe() {
 let {
  count: e,
  setCartOpen: t
 } = u();
 return (0, a.jsx)(`div`, {
  className: `fixed inset-x-0 bottom-0 z-40 px-3 pb-3 lg:hidden`,
  children: (0, a.jsxs)(`div`, {
   className: `glass mx-auto flex max-w-md items-center gap-2 rounded-full p-1.5`,
   children: [(0, a.jsx)(`a`, {
    href: `#drop`,
    className: `min-h-[48px] flex-1 rounded-full bg-[#FF9E1B] text-center text-[11px] font-semibold uppercase leading-[48px] tracking-[0.18em] text-[#0E0B0A]`,
    children: `Shop`
   }), (0, a.jsxs)(`button`, {
    type: `button`,
    onClick: () => t(!0),
    className: `flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]`,
    children: [(0, a.jsx)(k, {
     className: `h-4 w-4`
    }), `Bolsa (`, e, `)`]
   })]
  })
 })
}
var pe = {
  "media.base44.com": `/images/public/`,
  "static.wixstatic.com": `/media/`
 },
 B = {
  OPTIMIZED: `optimized`,
  ORIGINAL: `original`,
  FALLBACK: `fallback`
 },
 me = [1, 2, 3],
 he = 6e3;

function ge(e) {
 let t = {},
  n = {};
 for (let [r, i] of Object.entries(e)) r.startsWith(`data-`) ? t[r] = i : n[r] = i;
 return {
  wrapperProps: t,
  imageProps: n
 }
}

function _e(e, t, n) {
 let r = new Set((e || ``).split(/\s+/)),
  i = new Set(n.split(/\s+/));
 return t.split(/\s+/).filter(e => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e)).join(` `)
}

function ve(e) {
 try {
  let t = new URL(e);
  if (t.protocol !== `https:` || t.username || t.password || t.port && t.port !== `443`) return null;
  let n = pe[t.hostname];
  if (!n) return null;
  let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
   i = r ? r[1] : t.pathname,
   a = i.split(`/`).pop();
  return !i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a) ? null : {
   baseUrl: `${t.origin}${i}`,
   filename: a
  }
 } catch {
  return null
 }
}
var V = e => Math.min(Math.max(Math.round(e), 1), he),
 H = e => Math.min(1, Math.max(0, e));

function U({
 baseUrl: e,
 filename: t
}, {
 width: n,
 height: r,
 crop: i,
 focalPoint: a,
 quality: o
}) {
 let s = [`w_${V(n)}`, `h_${V(r||n)}`];
 i && s.push(a ? `fp_${H(a.x).toFixed(2)}_${H(a.y).toFixed(2)}` : `al_c`);
 let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
 return s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`), `${e}/v1/${i?`fill`:`fit`}/${s.join(`,`)}/${t}`
}

function ye(e, t) {
 return me.map(n => `${U(e,{...t,width:t.width*n,height:t.height?t.height*n:void 0})} ${n}x`).join(`, `)
}

function be(e, t) {
 return t?.baseUrl || e
}

function xe(e) {
 return e === B.OPTIMIZED ? B.ORIGINAL : B.FALLBACK
}

function Se(e) {
 let [t, n] = i.useState(null);
 return i.useLayoutEffect(() => {
  let t = e.current;
  if (!t) return;
  let r = t.getBoundingClientRect();
  n({
   width: r.width,
   height: r.height
  });
  let i = new ResizeObserver(([e]) => {
   let {
    width: t,
    height: r
   } = e.contentRect;
   n({
    width: t,
    height: r
   })
  });
  return i.observe(t), () => i.disconnect()
 }, [e]), t
}

function Ce({
 parsed: e,
 fittingType: t,
 focalPoint: n,
 quality: a,
 className: o,
 onLoad: s,
 onSourceChange: c
}, l) {
 let u = i.useRef(null),
  d = i.useRef(null),
  f = Se(u),
  [p, m] = i.useState(!1);
 i.useImperativeHandle(l, () => d.current), i.useEffect(() => m(!1), [e.baseUrl]), i.useEffect(() => {
  let e = u.current,
   t = t => c(t.detail.src, _e(o, e.className, r(`inline-block relative`, o)));
  return e.addEventListener(`base44:image-replace`, t), () => e.removeEventListener(`base44:image-replace`, t)
 }, [o, c]);
 let h = t !== `fit`;
 return {
  wrapperRef: u,
  imgRef: d,
  loaded: p,
  options: f && {
   width: f.width || 1024,
   height: f.height || void 0,
   crop: h,
   focalPoint: h ? n : void 0,
   quality: a
  },
  handleLoad: e => {
   m(!0), s?.(e)
  }
 }
}
var W = i.forwardRef(({
 src: e,
 parsed: t,
 fittingType: n,
 focalPoint: i,
 quality: o,
 className: s,
 style: c,
 aspectRatio: l,
 onLoad: u,
 onSourceChange: d,
 ...f
}, p) => {
 let {
  wrapperRef: m,
  imgRef: h,
  loaded: g,
  options: _,
  handleLoad: v
 } = Ce({
  parsed: t,
  fittingType: n,
  focalPoint: i,
  quality: o,
  className: s,
  onLoad: u,
  onSourceChange: d
 }, p), {
  wrapperProps: y,
  imageProps: b
 } = ge(f);
 return (0, a.jsx)(`span`, {
  ref: m,
  className: r(`inline-block relative`, s),
  style: {
   aspectRatio: l,
   ...c
  },
  ...y,
  "data-base44-image": ``,
  "data-base44-image-src": e,
  children: (0, a.jsxs)(`span`, {
   "data-source-location": void 0,
   className: `block relative w-full h-full overflow-hidden`,
   children: [_ && !g && (0, a.jsx)(`img`, {
    "data-source-location": void 0,
    src: U(t, {
     ..._,
     width: 20,
     height: _.height ? Math.max(1, Math.round(20 * _.height / _.width)) : void 0,
     quality: 20
    }),
    alt: ``,
    "aria-hidden": `true`,
    className: `w-full h-full inset-0 absolute`,
    style: {
     objectFit: n === `fit` ? `contain` : `cover`,
     filter: `blur(10px)`,
     transform: `scale(1.1)`
    }
   }), _ && (0, a.jsx)(`img`, {
    "data-source-location": void 0,
    ref: h,
    src: U(t, _),
    srcSet: ye(t, _),
    loading: `lazy`,
    className: r(`w-full h-full inset-0 absolute`, n === `fit` ? `object-contain` : `object-cover`),
    onLoad: v,
    ...b
   })]
  })
 })
});
W.displayName = `ResponsiveImage`;
var G = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
 K = i.forwardRef(({
  src: e,
  fittingType: t = `fill`,
  originWidth: n,
  originHeight: r,
  focalPointX: o,
  focalPointY: s,
  quality: c = 90,
  onError: l,
  ...u
 }, d) => {
  let [f, p] = i.useState(null), m = f?.source === e ? f : null, h = m ? m.value : e, g = (t, n) => p({
   source: e,
   value: t,
   className: n,
   sourceClassName: u.className
  });
  i.useEffect(() => p(null), [e]);
  let _ = h && h !== G ? ve(h) : null,
   v = _ ? B.OPTIMIZED : B.ORIGINAL,
   [y, b] = i.useState({
    src: h,
    mode: v
   }),
   x = y.src === h ? y.mode : v;
  i.useEffect(() => {
   b({
    src: h,
    mode: v
   })
  }, [h, v]);
  let S = e => {
    if (x === B.FALLBACK) return;
    let t = xe(x);
    b({
     src: h,
     mode: t
    }), t === B.FALLBACK && l?.(e)
   },
   C = {
    ...u,
    className: m && m.sourceClassName === u.className ? m.className : u.className,
    onError: S
   };
  if (!h) return (0, a.jsx)(`img`, {
   ref: d,
   src: G,
   ...C,
   "data-empty-image": !0
  });
  let w = x === B.OPTIMIZED ? _ : null;
  if (!w) {
   let e = x === B.FALLBACK,
    t = e ? G : be(h, _);
   return (0, a.jsx)(`img`, {
    ref: d,
    src: t,
    ...C,
    "data-error-image": e || void 0
   })
  }
  let T = typeof o == `number` && typeof s == `number` ? {
    x: o,
    y: s
   } : void 0,
   E = n && r ? `${n} / ${r}` : void 0;
  return (0, a.jsx)(W, {
   ref: d,
   src: h,
   parsed: w,
   onSourceChange: g,
   fittingType: t,
   focalPoint: T,
   quality: c,
   aspectRatio: E,
   ...C
  })
 });
K.displayName = `Image`;
var we = Array.from({
 length: 18
}, (e, t) => ({
 left: (t * 41 + 7) % 100,
 delay: t * 1.6 % 16,
 duration: 13 + t % 6 * 2.4,
 drift: (t % 7 - 3) * 24,
 scale: .65 + t % 4 * .14,
 tilt: t * 37 % 360,
 tone: [`#FF9E1B`, `#F5B53C`, `#E4007C`][t % 3]
}));

function Te() {
 return (0, a.jsx)(`div`, {
  className: `pointer-events-none absolute inset-0 z-[7] overflow-hidden`,
  "aria-hidden": `true`,
  children: we.map((e, t) => (0, a.jsx)(`span`, {
   className: `petal absolute top-0 block`,
   style: {
    left: `${e.left}%`,
    animationDuration: `${e.duration}s`,
    animationDelay: `${e.delay}s`,
    "--drift": `${e.drift}px`
   },
   children: (0, a.jsx)(`span`, {
    className: `block h-3 w-2 rounded-[100%_0_100%_0] opacity-80`,
    style: {
     background: e.tone,
     boxShadow: `0 0 10px ${e.tone}55`,
     transform: `rotate(${e.tilt}deg) scale(${e.scale})`
    }
   })
  }, t))
 })
}
var Ee = Array.from({
 length: 21
}, (e, t) => {
 let n = t / 20;
 return {
  left: n * 100,
  top: 7 + 21 * Math.sin(Math.PI * n) + t % 3 * 2.2,
  delay: t % 7 * .55,
  big: t % 5 == 0
 }
});

function De() {
 return (0, a.jsx)(`div`, {
  className: `pointer-events-none absolute inset-x-0 top-0 z-[6] h-[38vh] overflow-hidden`,
  children: (0, a.jsxs)(`div`, {
   className: `sway absolute inset-x-0 top-0 h-full`,
   children: [(0, a.jsxs)(`svg`, {
    className: `absolute inset-x-0 top-0 h-full w-full opacity-40`,
    viewBox: `0 0 100 100`,
    preserveAspectRatio: `none`,
    "aria-hidden": `true`,
    children: [(0, a.jsx)(`path`, {
     d: `M0 7 Q 25 34 50 12 T 100 9`,
     stroke: `#F4EDE1`,
     strokeWidth: `0.18`,
     fill: `none`,
     vectorEffect: `non-scaling-stroke`
    }), (0, a.jsx)(`path`, {
     d: `M0 19 Q 30 46 60 22 T 100 20`,
     stroke: `#F4EDE1`,
     strokeWidth: `0.14`,
     fill: `none`,
     vectorEffect: `non-scaling-stroke`,
     opacity: `0.7`
    })]
   }), Ee.map((e, t) => (0, a.jsx)(`span`, {
    className: `absolute -translate-x-1/2`,
    style: {
     left: `${e.left}%`,
     top: `${e.top}%`
    },
    children: (0, a.jsx)(`span`, {
     className: `block rounded-full bg-[#FF9E1B]`,
     style: {
      height: e.big ? 10 : 7,
      width: e.big ? 10 : 7,
      boxShadow: `0 0 16px 6px rgba(255,158,27,0.55), 0 0 42px 14px rgba(255,158,27,0.18)`,
      animation: `glr-flicker ${5+t%4}s ease-in-out ${e.delay}s infinite`
     }
    })
   }, t))]
  })
 })
}
var Oe = [`tree-tee`, `loteria-apron`, `casa-tile`, `leather-clutch`, `coasters`];

function ke() {
 let {
  setQuickView: e
 } = u(), t = (0, i.useRef)(null), n = L(Oe);
 return (0, a.jsxs)(`section`, {
  id: `top`,
  ref: t,
  onMouseMove: e => {
   let n = t.current;
   if (!n || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
   let r = n.getBoundingClientRect();
   n.style.setProperty(`--mx`, ((e.clientX - r.left) / r.width - .5).toFixed(3)), n.style.setProperty(`--my`, ((e.clientY - r.top) / r.height - .5).toFixed(3))
  },
  className: `relative isolate overflow-hidden`,
  children: [(0, a.jsx)(K, {
   src: P.hero,
   alt: `Night mercado in East Los Angeles with marigold string lights and handmade art booths`,
   className: `absolute inset-0 h-full w-full object-cover`,
   fittingType: `fill`,
   quality: 85
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(14,11,10,0.55)_0%,rgba(14,11,10,0.86)_55%,#0E0B0A_100%)]`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0E0B0A] to-transparent`
  }), (0, a.jsx)(De, {}), (0, a.jsx)(Te, {}), (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-center px-5 pb-16 pt-40 sm:px-8 sm:pt-44`,
   children: [(0, a.jsxs)(`div`, {
    className: `mx-auto max-w-4xl text-center`,
    children: [(0, a.jsxs)(`p`, {
     className: `label flex items-center justify-center gap-2.5 text-[#FF9E1B]`,
     children: [(0, a.jsx)(`span`, {
      className: `node-dot`
     }), `Los Angeles · Est. 1998 · 22 Artists`]
    }), (0, a.jsxs)(`h1`, {
     className: `mt-7 font-display text-[clamp(3.1rem,10.5vw,10rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em] text-[#F4EDE1]`,
     children: [(0, a.jsx)(`span`, {
      className: `block overflow-hidden pb-1`,
      children: (0, a.jsx)(`span`, {
       className: `rise-word block`,
       children: `Made by hand.`
      })
     }), (0, a.jsxs)(`span`, {
      className: `mt-1 block overflow-hidden pb-2`,
      children: [(0, a.jsx)(`span`, {
       className: `rise-word inline-block font-serif text-[0.92em] font-normal italic normal-case tracking-[-0.01em] text-[#FF9E1B]`,
       style: {
        animationDelay: `0.16s`
       },
       children: `Rooted`
      }), ` `, (0, a.jsx)(`span`, {
       className: `rise-word inline-block`,
       style: {
        animationDelay: `0.3s`
       },
       children: `in LA.`
      })]
     })]
    }), (0, a.jsx)(`p`, {
     className: `mx-auto mt-7 max-w-xl text-[17px] leading-relaxed text-[#F4EDE1]/75`,
     style: {
      animation: `glr-rise 1s cubic-bezier(.16,1,.3,1) .45s both`
     },
     children: `One-of-a-kind art you can wear, hang and gift — and every piece helps send local youth to college.`
    }), (0, a.jsxs)(`div`, {
     className: `mt-9 flex flex-wrap items-center justify-center gap-3`,
     style: {
      animation: `glr-rise 1s cubic-bezier(.16,1,.3,1) .55s both`
     },
     children: [(0, a.jsxs)(`a`, {
      href: `#drop`,
      className: `group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#FF9E1B] px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition duration-300 hover:shadow-[0_0_0_1px_rgba(255,158,27,0.7),0_18px_50px_-12px_rgba(255,158,27,0.75)]`,
      children: [`Shop the Mercado`, (0, a.jsx)(b, {
       className: `h-4 w-4 transition-transform duration-300 group-hover:translate-x-1`
      })]
     }), (0, a.jsx)(`a`, {
      href: `#roots`,
      className: `glass-soft inline-flex min-h-[52px] items-center gap-2 rounded-full px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1] transition duration-300 hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]`,
      children: `See Our Scholarships`
     })]
    })]
   }), (0, a.jsx)(`div`, {
    className: `mt-16 sm:mt-20`,
    children: (0, a.jsx)(`div`, {
     className: `no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0`,
     children: n.map((t, n) => (0, a.jsxs)(`button`, {
      type: `button`,
      onClick: () => e(t),
      className: `group relative w-[152px] shrink-0 snap-center sm:w-[168px] lg:w-[188px]`,
      style: {
       transform: `translate3d(calc(var(--mx, 0) * ${(n%2==0?1:-1)*(10+n*5)}px), calc(var(--my, 0) * ${6+n*3}px), 0)`,
       transition: `transform 500ms cubic-bezier(.16,1,.3,1)`
      },
      children: [(0, a.jsx)(`div`, {
       className: `glass flex aspect-square items-center justify-center overflow-hidden rounded-full p-3 transition duration-500 group-hover:border-[#FF9E1B]/60 group-hover:shadow-[0_0_60px_-10px_rgba(255,158,27,0.6)]`,
       children: (0, a.jsx)(K, {
        src: t.image,
        alt: t.name,
        className: `h-full w-full rounded-full object-cover transition duration-700 group-hover:scale-110`,
        fittingType: `fill`
       })
      }), (0, a.jsx)(`span`, {
       className: `absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0E0B0A]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF9E1B] ring-1 ring-[#FF9E1B]/30`,
       children: R(t.price)
      })]
     }, t.id))
    })
   })]
  })]
 })
}
var Ae = [`Hand-painted tiles`, `Screen-printed tees`, `Tooled leather`, `Sarape aprons`, `Calavera coasters`],
 je = [`hecho a mano`, `one of a kind`, `hecho en LA`, `since 1998`];

function q({
 items: e,
 className: t,
 italic: n = !1
}) {
 let r = [...e, ...e, ...e, ...e];
 return (0, a.jsx)(`div`, {
  className: `flex w-max`,
  style: {
   willChange: `transform`
  },
  children: (0, a.jsx)(`div`, {
   className: t,
   children: r.map((e, t) => (0, a.jsxs)(`span`, {
    className: `inline-flex items-center gap-6 px-6 ${n?`font-serif text-[clamp(1.6rem,3.4vw,2.9rem)] italic`:`font-display text-[clamp(2rem,4.6vw,4rem)] font-extrabold uppercase tracking-[-0.01em]`}`,
    children: [e, (0, a.jsx)(`span`, {
     className: n ? `text-[#0E0B0A]/50` : `text-[#E4007C]`,
     children: `✦`
    })]
   }, `${e}-${t}`))
  })
 })
}

function Me() {
 return (0, a.jsxs)(`section`, {
  className: `relative overflow-hidden bg-[#FF9E1B] py-5 text-[#0E0B0A] sm:py-7`,
  children: [(0, a.jsx)(`div`, {
   className: `pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_50%_50%,rgba(255,255,255,0.25),transparent_70%)]`
  }), (0, a.jsx)(`div`, {
   className: `relative flex overflow-hidden`,
   children: (0, a.jsx)(`div`, {
    className: `marquee-left flex`,
    children: (0, a.jsx)(q, {
     items: Ae,
     className: `flex items-center`
    })
   })
  }), (0, a.jsx)(`div`, {
   className: `relative mt-1 flex overflow-hidden border-t border-[#0E0B0A]/15 pt-1`,
   children: (0, a.jsx)(`div`, {
    className: `marquee-right flex`,
    children: (0, a.jsx)(q, {
     items: je,
     className: `flex items-center`,
     italic: !0
    })
   })
  })]
 })
}

function Ne({
 product: e,
 className: t = ``
}) {
 let {
  setQuickView: n,
  addItem: o,
  saved: s,
  toggleSaved: c
 } = u(), [l, d] = (0, i.useState)({
  x: 0,
  y: 0
 }), f = s.includes(e.id);
 return (0, a.jsxs)(`article`, {
  onMouseMove: e => {
   if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
   let t = e.currentTarget.getBoundingClientRect();
   d({
    x: ((e.clientY - t.top) / t.height - .5) * -7,
    y: ((e.clientX - t.left) / t.width - .5) * 9
   })
  },
  onMouseLeave: () => d({
   x: 0,
   y: 0
  }),
  style: {
   transform: `perspective(1100px) rotateX(${l.x}deg) rotateY(${l.y}deg)`
  },
  className: r(`glass r28 group flex flex-col p-3 transition-transform duration-300`, t),
  children: [(0, a.jsxs)(`div`, {
   className: `relative`,
   children: [(0, a.jsx)(`button`, {
    type: `button`,
    onClick: () => n(e),
    className: `block w-full overflow-hidden rounded-[20px]`,
    "aria-label": `Quick view ${e.name}`,
    children: (0, a.jsxs)(`div`, {
     className: `relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#1C1411]`,
     children: [(0, a.jsx)(K, {
      src: e.image,
      alt: e.name,
      className: `absolute inset-0 h-full w-full object-cover transition duration-[900ms] group-hover:scale-[1.05]`
     }), (0, a.jsx)(K, {
      src: e.altImage,
      alt: ``,
      className: `absolute inset-0 h-full w-full object-cover opacity-0 transition duration-[900ms] group-hover:opacity-100`
     }), (0, a.jsx)(`div`, {
      className: `absolute inset-0 bg-gradient-to-t from-[#0E0B0A]/70 via-transparent to-transparent`
     })]
    })
   }), e.oneOfOne && (0, a.jsx)(`span`, {
    className: `absolute left-3 top-3 rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-white`,
    children: `1 of 1`
   }), (0, a.jsx)(`button`, {
    type: `button`,
    onClick: () => c(e.id),
    "aria-label": f ? `Remove from saved` : `Save this piece`,
    className: `absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/45 ring-1 ring-white/15 backdrop-blur-md transition hover:ring-[#E4007C]/70`,
    children: (0, a.jsx)(C, {
     className: r(`h-4 w-4`, f ? `fill-[#E4007C] text-[#E4007C]` : `text-[#F4EDE1]`)
    })
   })]
  }), (0, a.jsxs)(`div`, {
   className: `flex flex-1 flex-col px-2 pb-1 pt-4`,
   children: [(0, a.jsx)(`h3`, {
    className: `font-display text-[22px] font-bold uppercase leading-[0.95] tracking-tight text-[#F4EDE1]`,
    children: e.name
   }), (0, a.jsxs)(`p`, {
    className: `mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
    children: [`by `, e.artist]
   }), e.colors?.length > 0 && (0, a.jsx)(`div`, {
    className: `mt-3 flex items-center gap-1.5`,
    children: e.colors.slice(0, 5).map(t => (0, a.jsx)(`span`, {
     title: t,
     className: `h-3 w-3 rounded-full ring-1 ring-white/25`,
     style: {
      background: e.colorHex?.[t] || `#6b625c`
     }
    }, t))
   }), (0, a.jsxs)(`div`, {
    className: `mt-auto pt-4`,
    children: [(0, a.jsx)(`span`, {
     className: `text-[15px] font-semibold tracking-[0.08em] text-[#FF9E1B]`,
     children: R(e.price)
    }), (0, a.jsxs)(`div`, {
     className: `mt-3 grid grid-cols-2 gap-2`,
     children: [(0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => n(e),
      className: `min-h-[44px] rounded-full border border-[#F4EDE1]/20 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4EDE1]/80 transition hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]`,
      children: `Quick View`
     }), (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => o(e, {
       color: e.colors?.[0],
       size: e.sizes?.[0]
      }),
      className: `min-h-[44px] rounded-full bg-[#FF9E1B] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E0B0A] transition hover:shadow-[0_0_26px_rgba(255,158,27,0.7)]`,
      children: `Add to Bolsa`
     })]
    })]
   })]
  })]
 })
}

function Pe() {
 let [e, t] = (0, i.useState)(`all`), n = (0, i.useRef)(null), o = (0, i.useRef)({
  down: !1,
  startX: 0,
  startScroll: 0,
  moved: !1
 }), s = e === `all` ? F : F.filter(t => t.category === e), c = e => {
  let t = n.current;
  t && (o.current = {
   down: !0,
   startX: e.clientX,
   startScroll: t.scrollLeft,
   moved: !1
  })
 }, l = e => {
  let t = n.current;
  if (!t || !o.current.down) return;
  let r = e.clientX - o.current.startX;
  Math.abs(r) > 6 && (o.current.moved = !0), t.scrollLeft = o.current.startScroll - r
 }, u = () => {
  o.current.down = !1
 };
 return (0, a.jsxs)(`section`, {
  id: `drop`,
  className: `relative overflow-hidden py-24 sm:py-32`,
  children: [(0, a.jsx)(`div`, {
   className: `mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: (0, a.jsxs)(`div`, {
    className: `relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between`,
    children: [(0, a.jsxs)(`div`, {
     children: [(0, a.jsxs)(`p`, {
      className: `label flex items-center gap-2.5 text-[#FF9E1B]`,
      children: [(0, a.jsx)(`span`, {
       className: `node-dot`
      }), `New & featured`]
     }), (0, a.jsxs)(`h2`, {
      className: `mt-4 font-display text-[clamp(3rem,7vw,6rem)] font-extrabold uppercase leading-[0.84] text-[#F4EDE1]`,
      children: [`The `, (0, a.jsx)(`span`, {
       className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
       children: `drop.`
      })]
     })]
    }), (0, a.jsx)(`div`, {
     className: `flex flex-wrap gap-2`,
     children: ie.map(n => (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => t(n.id),
      className: r(`min-h-[44px] rounded-full px-5 text-[11px] font-semibold uppercase tracking-[0.16em] transition`, e === n.id ? `bg-[#FF9E1B] text-[#0E0B0A] shadow-[0_0_28px_-6px_rgba(255,158,27,0.8)]` : `glass-soft text-[#F4EDE1]/70 hover:text-[#FF9E1B]`),
      children: n.label
     }, n.id))
    })]
   })
  }), (0, a.jsxs)(`div`, {
   ref: n,
   onPointerDown: c,
   onPointerMove: l,
   onPointerUp: u,
   onPointerLeave: u,
   onClickCapture: e => {
    o.current.moved && (e.stopPropagation(), e.preventDefault())
   },
   className: `no-scrollbar relative z-10 mt-12 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 active:cursor-grabbing sm:px-8 lg:px-[max(2rem,calc((100vw_-_1500px)/2_+_2rem))]`,
   children: [s.map(e => (0, a.jsx)(Ne, {
    product: e,
    className: `w-[286px] shrink-0 snap-start sm:w-[330px]`
   }, e.id)), (0, a.jsx)(`span`, {
    className: `w-2 shrink-0`
   })]
  }), (0, a.jsx)(`p`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4EDE1]/30 sm:px-8`,
   children: `Drag or swipe to browse the table`
  })]
 })
}

function Fe({
 collection: e
}) {
 return (0, a.jsxs)(`a`, {
  href: `#drop`,
  className: r(`group relative block overflow-hidden rounded-[28px] bg-[#0E0B0A]`, e.span, e.height),
  children: [(0, a.jsx)(K, {
   src: e.image,
   alt: e.label,
   className: `absolute inset-0 h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-110`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-gradient-to-t from-[#0E0B0A] via-[#0E0B0A]/30 to-transparent`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100`,
   style: {
    background: `linear-gradient(150deg, ${e.accent}bb, ${e.accent}11)`
   }
  }), (0, a.jsxs)(`div`, {
   className: `relative flex h-full flex-col justify-end p-5 sm:p-6`,
   children: [(0, a.jsx)(`p`, {
    className: `text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#F4EDE1]/65`,
    children: e.line
   }), (0, a.jsx)(`h3`, {
    className: `mt-1.5 font-display text-[clamp(1.5rem,3vw,2.6rem)] font-extrabold uppercase leading-none text-[#F4EDE1]`,
    children: e.label
   }), (0, a.jsx)(`span`, {
    className: `mt-3 inline-flex translate-y-2 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0E0B0A] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100`,
    children: (0, a.jsx)(`span`, {
     className: `rounded-full bg-[#F4EDE1] px-3 py-1.5`,
     children: `Shop →`
    })
   })]
  })]
 })
}

function Ie() {
 return (0, a.jsxs)(`section`, {
  id: `mercado`,
  className: `relative overflow-hidden bg-[#1C1411] py-24 sm:py-32`,
  children: [(0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(228,0,124,0.12),transparent_65%)]`
  }), (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: [(0, a.jsxs)(`div`, {
    id: `story`,
    className: `max-w-3xl scroll-mt-40`,
    children: [(0, a.jsxs)(`p`, {
     className: `label flex items-center gap-2.5 text-[#FF9E1B]`,
     children: [(0, a.jsx)(`span`, {
      className: `node-dot`
     }), `The collections`]
    }), (0, a.jsxs)(`h2`, {
     className: `mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]`,
     children: [`Walk the `, (0, a.jsx)(`span`, {
      className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
      children: `mercado.`
     })]
    }), (0, a.jsx)(`p`, {
     className: `mt-5 max-w-xl text-[17px] leading-relaxed text-[#F4EDE1]/65`,
     children: `Since 1998, twenty-two independent artists have filled these tables. Tiles, tees, aprons, leather — made here, by hand, in small runs.`
    })]
   }), (0, a.jsx)(`div`, {
    className: `mt-12 grid grid-cols-2 gap-4 lg:grid-cols-6`,
    children: ae.map(e => (0, a.jsx)(Fe, {
     collection: e
    }, e.id))
   })]
  })]
 })
}

function J(e) {
 let [t, n] = (0, i.useState)(0), r = (0, i.useRef)(0);
 return (0, i.useEffect)(() => {
  let t = e.current;
  if (!t) return;
  let i = () => {
    r.current = 0;
    let e = t.getBoundingClientRect(),
     i = e.height - window.innerHeight,
     a = i <= 0 ? Math.min(1, Math.max(0, (window.innerHeight - e.top) / (window.innerHeight + e.height))) : Math.min(1, Math.max(0, -e.top / i));
    n(a)
   },
   a = () => {
    r.current ||= requestAnimationFrame(i)
   };
  return i(), window.addEventListener(`scroll`, a, {
   passive: !0
  }), window.addEventListener(`resize`, a), () => {
   window.removeEventListener(`scroll`, a), window.removeEventListener(`resize`, a), r.current && cancelAnimationFrame(r.current)
  }
 }, [e]), t
}
var Y = [{
 src: P.clutch,
 focalX: .5,
 focalY: .5
}, {
 src: P.craftLeather,
 focalX: .5,
 focalY: .5
}, {
 src: P.clutch,
 focalX: .38,
 focalY: .42
}];

function Le() {
 let e = (0, i.useRef)(null),
  t = J(e),
  {
   addItem: n
  } = u(),
  r = I(`leather-clutch`),
  o = Math.min(Y.length - 1, Math.floor(t * Y.length));
 return (0, a.jsxs)(`section`, {
  id: `only-one`,
  className: `relative bg-[#080606]`,
  children: [(0, a.jsx)(`div`, {
   ref: e,
   className: `relative hidden h-[280vh] lg:block`,
   children: (0, a.jsxs)(`div`, {
    className: `sticky top-0 z-10 flex h-screen items-center overflow-hidden`,
    children: [(0, a.jsx)(`div`, {
     className: `pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(255,158,27,0.28),transparent_72%)]`
    }), (0, a.jsx)(`div`, {
     className: `pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080606] to-transparent`
    }), (0, a.jsxs)(`div`, {
     className: `relative mx-auto grid w-full max-w-[1450px] grid-cols-[1.05fr_0.95fr_0.85fr] items-center gap-10 px-10`,
     children: [(0, a.jsxs)(`div`, {
      children: [(0, a.jsxs)(`p`, {
       className: `label flex items-center gap-2.5 text-[#E4007C]`,
       children: [(0, a.jsx)(`span`, {
        className: `node-dot`
       }), `The spotlight`]
      }), (0, a.jsxs)(`h2`, {
       className: `mt-5 font-display text-[clamp(3.4rem,7vw,7rem)] font-extrabold uppercase leading-[0.8] text-[#F4EDE1]`,
       children: [`Only`, (0, a.jsx)(`br`, {}), (0, a.jsx)(`span`, {
        className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
        children: `one`
       }), (0, a.jsx)(`br`, {}), `Exists.`]
      })]
     }), (0, a.jsxs)(`div`, {
      className: `relative aspect-[4/5] w-full overflow-hidden rounded-[28px] ring-1 ring-[#FF9E1B]/25`,
      children: [Y.map((e, n) => (0, a.jsx)(K, {
       src: e.src,
       alt: r.name,
       focalPointX: e.focalX,
       focalPointY: e.focalY,
       className: `absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out`,
       style: {
        opacity: +(o === n),
        transform: `scale(${o===n?1+t*.06:1.04})`
       }
      }, n)), (0, a.jsx)(`div`, {
       className: `absolute inset-0 bg-gradient-to-t from-[#080606]/70 via-transparent to-transparent`
      }), (0, a.jsx)(`div`, {
       className: `absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5`,
       children: Y.map((e, t) => (0, a.jsx)(`span`, {
        className: `h-1 rounded-full transition-all duration-500`,
        style: {
         width: o === t ? 26 : 10,
         background: o === t ? `#FF9E1B` : `rgba(244,237,225,0.35)`
        }
       }, t))
      })]
     }), (0, a.jsxs)(`div`, {
      className: `glass rounded-[28px] p-7`,
      children: [(0, a.jsx)(`span`, {
       className: `rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.2em] text-white`,
       children: `1 of 1`
      }), (0, a.jsx)(`h3`, {
       className: `mt-4 font-display text-[30px] font-bold uppercase leading-none text-[#F4EDE1]`,
       children: r.name
      }), (0, a.jsxs)(`p`, {
       className: `mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
       children: [`by `, r.artist]
      }), (0, a.jsx)(`p`, {
       className: `mt-4 text-[15px] leading-relaxed text-[#F4EDE1]/70`,
       children: r.blurb
      }), (0, a.jsx)(`p`, {
       className: `mt-4 text-[11px] uppercase tracking-[0.16em] text-[#F4EDE1]/40`,
       children: r.materials
      }), (0, a.jsxs)(`div`, {
       className: `mt-6 flex items-center justify-between`,
       children: [(0, a.jsx)(`span`, {
        className: `text-[20px] font-semibold tracking-[0.06em] text-[#FF9E1B]`,
        children: R(r.price)
       }), (0, a.jsx)(`button`, {
        type: `button`,
        onClick: () => n(r, {
         color: r.colors?.[0]
        }),
        className: `min-h-[48px] rounded-full bg-[#FF9E1B] px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A] transition hover:shadow-[0_0_32px_rgba(255,158,27,0.75)]`,
        children: `Make It Yours`
       })]
      })]
     })]
    })]
   })
  }), (0, a.jsxs)(`div`, {
   className: `relative px-5 py-20 lg:hidden`,
   children: [(0, a.jsxs)(`p`, {
    className: `label flex items-center gap-2.5 text-[#E4007C]`,
    children: [(0, a.jsx)(`span`, {
     className: `node-dot`
    }), `The spotlight`]
   }), (0, a.jsxs)(`h2`, {
    className: `mt-4 font-display text-[clamp(2.8rem,12vw,4rem)] font-extrabold uppercase leading-[0.82] text-[#F4EDE1]`,
    children: [`Only `, (0, a.jsx)(`span`, {
     className: `font-serif italic normal-case text-[#FF9E1B]`,
     children: `one`
    }), ` exists.`]
   }), (0, a.jsx)(`div`, {
    className: `no-scrollbar mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto`,
    children: Y.map((e, t) => (0, a.jsx)(`div`, {
     className: `relative aspect-[4/5] w-[78%] shrink-0 snap-center overflow-hidden rounded-[28px] ring-1 ring-[#FF9E1B]/20`,
     children: (0, a.jsx)(K, {
      src: e.src,
      alt: r.name,
      focalPointX: e.focalX,
      focalPointY: e.focalY,
      className: `absolute inset-0 h-full w-full object-cover`
     })
    }, t))
   }), (0, a.jsxs)(`div`, {
    className: `glass mt-5 rounded-[28px] p-5`,
    children: [(0, a.jsx)(`span`, {
     className: `rounded-full bg-[#E4007C] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white`,
     children: `1 of 1`
    }), (0, a.jsx)(`h3`, {
     className: `mt-3 font-display text-[24px] font-bold uppercase leading-none text-[#F4EDE1]`,
     children: r.name
    }), (0, a.jsx)(`p`, {
     className: `mt-2 text-[15px] leading-relaxed text-[#F4EDE1]/65`,
     children: r.blurb
    }), (0, a.jsxs)(`div`, {
     className: `mt-4 flex items-center justify-between`,
     children: [(0, a.jsx)(`span`, {
      className: `text-[18px] font-semibold text-[#FF9E1B]`,
      children: R(r.price)
     }), (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => n(r, {
       color: r.colors?.[0]
      }),
      className: `min-h-[48px] rounded-full bg-[#FF9E1B] px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]`,
      children: `Make It Yours`
     })]
    })]
   })]
  }), (0, a.jsx)(`div`, {
   className: `relative border-t border-[#FF9E1B]/15 px-5 py-10 sm:px-8`,
   children: (0, a.jsx)(`p`, {
    className: `mx-auto max-w-3xl text-center font-serif text-[clamp(1.3rem,2.6vw,2rem)] italic leading-snug text-[#F4EDE1]/80`,
    children: `Most of our pieces are one-of-a-kind. When it’s gone, it’s gone.`
   })
  })]
 })
}

function X({
 children: e,
 className: t = ``,
 delay: n = 0,
 as: o = `div`
}) {
 let s = (0, i.useRef)(null),
  [c, l] = (0, i.useState)(!1);
 return (0, i.useEffect)(() => {
  let e = s.current;
  if (!e) return;
  let t = new IntersectionObserver(([e]) => {
   e.isIntersecting && (l(!0), t.disconnect())
  }, {
   rootMargin: `-8% 0px -8% 0px`
  });
  return t.observe(e), () => t.disconnect()
 }, []), (0, a.jsx)(o, {
  ref: s,
  style: {
   transitionDelay: `${n}ms`
  },
  className: r(`relative z-10 transition-all duration-700 ease-out`, c ? `translate-y-0 opacity-100` : `translate-y-5 opacity-0`, t),
  children: e
 })
}

function Re() {
 let {
  setArtist: e
 } = u();
 return (0, a.jsx)(`section`, {
  id: `artists`,
  className: `relative overflow-hidden py-24 sm:py-32`,
  children: (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: [(0, a.jsxs)(X, {
    className: `flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between`,
    children: [(0, a.jsxs)(`div`, {
     children: [(0, a.jsxs)(`p`, {
      className: `label flex items-center gap-2.5 text-[#FF9E1B]`,
      children: [(0, a.jsx)(`span`, {
       className: `node-dot`
      }), `The makers`]
     }), (0, a.jsxs)(`h2`, {
      className: `mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]`,
      children: [`22 artists. `, (0, a.jsx)(`span`, {
       className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
       children: `One familia.`
      })]
     })]
    }), (0, a.jsx)(`p`, {
     className: `max-w-sm text-[16px] leading-relaxed text-[#F4EDE1]/60`,
     children: `Painters, printers, leather workers and sewists — most have been at this table since the beginning. Hover to meet them.`
    })]
   }), (0, a.jsx)(`div`, {
    className: `relative z-10 mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4`,
    children: oe.map((t, n) => (0, a.jsx)(X, {
     delay: n * 60,
     children: (0, a.jsxs)(`button`, {
      type: `button`,
      onClick: () => e(t),
      className: `group relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] ring-1 ring-white/10 transition hover:ring-[#FF9E1B]/50`,
      children: [(0, a.jsx)(K, {
       src: t.hands,
       alt: `${t.craft} at Goodlife Roots`,
       className: `absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105`
      }), (0, a.jsx)(K, {
       src: t.portrait,
       alt: t.name,
       className: `absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100`
      }), (0, a.jsx)(`div`, {
       className: `absolute inset-0 bg-gradient-to-t from-[#0E0B0A] via-[#0E0B0A]/25 to-transparent`
      }), (0, a.jsxs)(`div`, {
       className: `absolute inset-x-0 bottom-0 p-4 text-left`,
       children: [(0, a.jsx)(`p`, {
        className: `font-display text-[19px] font-bold uppercase leading-none text-[#F4EDE1]`,
        children: t.name
       }), (0, a.jsx)(`p`, {
        className: `mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#FF9E1B]`,
        children: t.craft
       })]
      })]
     })
    }, t.id))
   }), (0, a.jsx)(`p`, {
    className: `relative z-10 mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F4EDE1]/35`,
    children: `+ fourteen more makers around the table`
   })]
  })
 })
}
var ze = [`M300 20 C300 90 250 110 210 160 C175 205 190 260 150 300 C120 330 100 350 70 378`, `M300 20 C300 90 350 110 390 160 C425 205 410 260 450 300 C480 330 500 350 530 378`, `M300 20 C300 110 300 160 300 220 C300 280 282 320 282 392`, `M300 60 C270 100 240 130 200 152`, `M300 60 C330 100 360 130 400 152`, `M300 130 C260 172 230 200 188 216`, `M300 130 C340 172 370 200 412 216`, `M300 200 C250 242 210 272 158 292`, `M300 200 C350 242 390 272 442 292`, `M300 250 C322 302 342 334 362 394`, `M300 250 C278 302 258 334 238 394`];

function Be({
 progress: e = 0,
 className: t = ``
}) {
 let n = Math.min(1, Math.max(0, e));
 return (0, a.jsxs)(`svg`, {
  viewBox: `0 0 600 400`,
  className: t,
  fill: `none`,
  "aria-hidden": `true`,
  children: [(0, a.jsx)(`defs`, {
   children: (0, a.jsxs)(`linearGradient`, {
    id: `glr-root-system`,
    x1: `0`,
    y1: `0`,
    x2: `0`,
    y2: `1`,
    children: [(0, a.jsx)(`stop`, {
     offset: `0%`,
     stopColor: `#FF9E1B`,
     stopOpacity: `0.95`
    }), (0, a.jsx)(`stop`, {
     offset: `100%`,
     stopColor: `#E4007C`,
     stopOpacity: `0.6`
    })]
   })
  }), (0, a.jsx)(`g`, {
   strokeLinecap: `round`,
   strokeLinejoin: `round`,
   children: ze.map((e, t) => (0, a.jsxs)(`g`, {
    children: [(0, a.jsx)(`path`, {
     d: e,
     stroke: `#FF9E1B`,
     strokeOpacity: `0.12`,
     strokeWidth: `9`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - Math.max(0, Math.min(1, (n - t * .035) / .62))
    }), (0, a.jsx)(`path`, {
     d: e,
     stroke: `url(#glr-root-system)`,
     strokeWidth: `1.7`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - Math.max(0, Math.min(1, (n - t * .035) / .62))
    })]
   }, t))
  })]
 })
}
var Ve = [{
 title: `Every purchase…`,
 note: `one piece at a time`
}, {
 title: `…feeds our roots…`,
 note: `underground, out of sight`
}, {
 title: `…and grows futures.`,
 note: `books, tuition, a way forward`
}];

function He({
 progress: e,
 activeScene: t,
 rootProgress: n
}) {
 let r = Math.min(1, e / .34),
  i = Math.max(0, Math.min(1, (e - .58) / .3));
 return (0, a.jsxs)(`div`, {
  className: `relative flex w-full max-w-[1150px] flex-col items-center`,
  children: [(0, a.jsx)(`div`, {
   className: `relative h-[170px] w-full max-w-2xl text-center`,
   children: Ve.map((e, n) => (0, a.jsxs)(`div`, {
    className: `absolute inset-0 transition-all duration-700 ease-out`,
    style: {
     opacity: +(t === n),
     transform: t === n ? `translateY(0)` : `translateY(16px)`
    },
    children: [(0, a.jsx)(`p`, {
     className: `font-display text-[clamp(2.4rem,4.4vw,4.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]`,
     children: e.title
    }), (0, a.jsx)(`p`, {
     className: `mt-3 font-serif text-[clamp(1.1rem,1.6vw,1.5rem)] italic text-[#FF9E1B]`,
     children: e.note
    })]
   }, e.title))
  }), (0, a.jsxs)(`div`, {
   className: `relative mt-4 h-[44vh] w-full`,
   children: [(0, a.jsx)(Be, {
    progress: n,
    className: `absolute inset-0 h-full w-full`
   }), (0, a.jsx)(`div`, {
    className: `absolute left-1/2 top-0`,
    style: {
     transform: `translate(-50%, ${r*130}px) scale(${1-r*.45})`,
     opacity: 1 - i
    },
    children: (0, a.jsx)(K, {
     src: P.tileSquare,
     alt: ``,
     className: `h-[86px] w-[86px] rounded-full object-cover shadow-[0_0_60px_rgba(255,158,27,0.55)] ring-2 ring-[#FF9E1B]/60`
    })
   }), (0, a.jsx)(`div`, {
    className: `absolute inset-x-0 bottom-2 flex items-end justify-center transition-opacity duration-700`,
    style: {
     opacity: i
    },
    children: (0, a.jsx)(N, {
     className: `h-28 w-24 text-[#FF9E1B] drop-shadow-[0_0_28px_rgba(255,158,27,0.6)]`
    })
   }), (0, a.jsx)(`div`, {
    className: `absolute bottom-0 right-[4%] transition-opacity duration-700`,
    style: {
     opacity: i
    },
    children: (0, a.jsx)(K, {
     src: P.student,
     alt: `A Goodlife Roots scholarship recipient`,
     className: `h-[38vh] w-[27vh] rounded-[28px] object-cover ring-1 ring-[#FF9E1B]/30`
    })
   })]
  })]
 })
}

function Z({
 to: e,
 prefix: t = ``,
 suffix: n = ``,
 duration: r = 1500,
 className: o = ``
}) {
 let s = (0, i.useRef)(null),
  [c, l] = (0, i.useState)(0);
 return (0, i.useEffect)(() => {
  let t = s.current;
  if (!t) return;
  if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
   l(e);
   return
  }
  let n = new IntersectionObserver(([t]) => {
   if (!t.isIntersecting) return;
   n.disconnect();
   let i = performance.now(),
    a = t => {
     let n = Math.min(1, (t - i) / r);
     l(Math.round(e * (1 - (1 - n) ** 3))), n < 1 && requestAnimationFrame(a)
    };
   requestAnimationFrame(a)
  }, {
   threshold: .4
  });
  return n.observe(t), () => n.disconnect()
 }, [e, r]), (0, a.jsxs)(`span`, {
  ref: s,
  className: o,
  children: [t, c.toLocaleString(`en-US`), n]
 })
}

function Q({
 open: e,
 onClose: t,
 title: n,
 description: o,
 fields: s = [],
 submitLabel: c = `Send`,
 successTitle: l = `¡Gracias!`,
 successBody: u = `We got it.`
}) {
 let [d, f] = (0, i.useState)({}), [p, m] = (0, i.useState)({}), [h, g] = (0, i.useState)(!1);
 return (0, i.useEffect)(() => {
  e || (f({}), m({}), g(!1))
 }, [e]), (0, i.useEffect)(() => {
  if (!e) return;
  let n = e => {
   e.key === `Escape` && t()
  };
  return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n)
 }, [e, t]), e ? (0, a.jsxs)(`div`, {
  className: `fixed inset-0 z-[90] flex items-end justify-center sm:items-center`,
  children: [(0, a.jsx)(`button`, {
   type: `button`,
   "aria-label": `Close`,
   onClick: t,
   className: `absolute inset-0 bg-black/75 backdrop-blur-sm`
  }), (0, a.jsxs)(`div`, {
   className: `glass-deep relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] p-6 sm:max-w-lg sm:rounded-[28px] sm:p-8`,
   children: [(0, a.jsx)(`button`, {
    type: `button`,
    onClick: t,
    "aria-label": `Close`,
    className: `absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10`,
    children: (0, a.jsx)(A, {
     className: `h-5 w-5`
    })
   }), h ? (0, a.jsxs)(`div`, {
    className: `bloom py-10 text-center`,
    children: [(0, a.jsx)(`span`, {
     className: `mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FF9E1B] text-[#0E0B0A]`,
     children: (0, a.jsx)(x, {
      className: `h-8 w-8`,
      strokeWidth: 3
     })
    }), (0, a.jsx)(`h3`, {
     className: `mt-6 font-display text-3xl font-extrabold uppercase text-[#F4EDE1]`,
     children: l
    }), (0, a.jsx)(`p`, {
     className: `mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-[#F4EDE1]/70`,
     children: u
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: t,
     className: `mt-7 min-h-[48px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]`,
     children: `Close`
    })]
   }) : (0, a.jsxs)(`form`, {
    onSubmit: e => {
     e.preventDefault();
     let t = {};
     s.forEach(e => {
      let n = (d[e.name] || ``).trim();
      e.required && !n && (t[e.name] = `This one’s needed.`), e.type === `email` && n && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n) && (t[e.name] = `Check that email.`)
     }), m(t), Object.keys(t).length === 0 && g(!0)
    },
    noValidate: !0,
    children: [(0, a.jsx)(`h3`, {
     className: `pr-10 font-display text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold uppercase leading-none text-[#F4EDE1]`,
     children: n
    }), (0, a.jsx)(`p`, {
     className: `mt-3 text-[14px] leading-relaxed text-[#F4EDE1]/60`,
     children: o
    }), (0, a.jsx)(`div`, {
     className: `mt-6 space-y-4`,
     children: s.map(e => (0, a.jsxs)(`label`, {
      className: `block`,
      children: [(0, a.jsx)(`span`, {
       className: `label text-[9px] text-[#F4EDE1]/50`,
       children: e.label
      }), e.textarea ? (0, a.jsx)(`textarea`, {
       rows: 3,
       value: d[e.name] || ``,
       onChange: t => f({
        ...d,
        [e.name]: t.target.value
       }),
       placeholder: e.placeholder,
       className: r(`mt-2 w-full resize-none rounded-2xl bg-white/[0.04] px-4 py-3 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, p[e.name] && `ring-[#D3261F]`)
      }) : (0, a.jsx)(`input`, {
       type: e.type || `text`,
       value: d[e.name] || ``,
       onChange: t => f({
        ...d,
        [e.name]: t.target.value
       }),
       placeholder: e.placeholder,
       className: r(`mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, p[e.name] && `ring-[#D3261F]`)
      }), p[e.name] && (0, a.jsx)(`span`, {
       className: `mt-1.5 block text-[11px] text-[#E4007C]`,
       children: p[e.name]
      })]
     }, e.name))
    }), (0, a.jsx)(`button`, {
     type: `submit`,
     className: `mt-7 min-h-[52px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
     children: c
    })]
   })]
  })]
 }) : null
}
var Ue = [{
 title: `Every purchase…`,
 note: `one piece at a time`
}, {
 title: `…feeds our roots…`,
 note: `underground, out of sight`
}, {
 title: `…and grows futures.`,
 note: `books, tuition, a way forward`
}];

function We() {
 let e = (0, i.useRef)(null),
  t = J(e),
  [n, r] = (0, i.useState)(null),
  o = Math.min(2, Math.floor(t * 3)),
  s = Math.min(1, Math.max(0, (t - .12) / .55));
 return (0, a.jsxs)(`section`, {
  id: `roots`,
  className: `relative bg-[#2A1A10]`,
  children: [(0, a.jsx)(K, {
   src: P.soil,
   alt: ``,
   className: `absolute inset-0 h-full w-full object-cover opacity-55`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[#2A1A10]/80`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_35%,rgba(255,158,27,0.18),transparent_72%)]`
  }), (0, a.jsx)(`div`, {
   ref: e,
   className: `relative hidden h-[320vh] lg:block`,
   children: (0, a.jsx)(`div`, {
    className: `sticky top-0 z-10 flex h-screen items-center justify-center overflow-hidden px-10`,
    children: (0, a.jsx)(He, {
     progress: t,
     activeScene: o,
     rootProgress: s
    })
   })
  }), (0, a.jsx)(`div`, {
   className: `relative space-y-16 px-5 pb-4 pt-24 lg:hidden`,
   children: Ue.map((e, t) => (0, a.jsxs)(`div`, {
    className: `relative z-10`,
    children: [(0, a.jsx)(`p`, {
     className: `font-display text-[clamp(2.2rem,10vw,3.2rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]`,
     children: e.title
    }), (0, a.jsx)(`p`, {
     className: `mt-2 font-serif text-[18px] italic text-[#FF9E1B]`,
     children: e.note
    }), t === 2 && (0, a.jsx)(K, {
     src: P.student,
     alt: `A Goodlife Roots scholarship recipient`,
     className: `mt-6 h-[320px] w-full rounded-[28px] object-cover ring-1 ring-[#FF9E1B]/30`
    })]
   }, e.title))
  }), (0, a.jsx)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 pb-24 pt-20 sm:px-8 lg:pt-24`,
   children: (0, a.jsxs)(`div`, {
    className: `glass mx-auto max-w-4xl rounded-[28px] p-7 sm:p-12`,
    children: [(0, a.jsxs)(`p`, {
     className: `label flex items-center gap-2.5 text-[#FF9E1B]`,
     children: [(0, a.jsx)(`span`, {
      className: `node-dot`
     }), `Goodlife Roots Scholarships`]
    }), (0, a.jsxs)(`h2`, {
     className: `mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]`,
     children: [`We grow `, (0, a.jsx)(`span`, {
      className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
      children: `futures.`
     })]
    }), (0, a.jsx)(`p`, {
     className: `mt-5 max-w-2xl text-[17px] leading-relaxed text-[#F4EDE1]/75`,
     children: `Our first scholarship went to Lizbeth Garcia, a young leader in our community, to help her go to college. Every shirt, tile and clutch sold at our tables goes back into that same promise.`
    }), (0, a.jsxs)(`div`, {
     className: `mt-9 grid grid-cols-3 gap-4 border-y border-[#F4EDE1]/12 py-7`,
     children: [(0, a.jsxs)(`div`, {
      children: [(0, a.jsx)(`p`, {
       className: `font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none text-[#FF9E1B]`,
       children: (0, a.jsx)(Z, {
        to: 500,
        prefix: `$`
       })
      }), (0, a.jsx)(`p`, {
       className: `mt-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
       children: `First scholarship`
      })]
     }), (0, a.jsxs)(`div`, {
      children: [(0, a.jsx)(`p`, {
       className: `font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none text-[#FF9E1B]`,
       children: (0, a.jsx)(Z, {
        to: 1
       })
      }), (0, a.jsx)(`p`, {
       className: `mt-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
       children: `Students supported`
      })]
     }), (0, a.jsxs)(`div`, {
      children: [(0, a.jsx)(`p`, {
       className: `font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none text-[#FF9E1B]`,
       children: (0, a.jsx)(Z, {
        to: 1998
       })
      }), (0, a.jsx)(`p`, {
       className: `mt-2 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
       children: `Rooted since`
      })]
     })]
    }), (0, a.jsxs)(`div`, {
     className: `mt-8 flex flex-col gap-3 sm:flex-row`,
     children: [(0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => r(`apply`),
      className: `min-h-[52px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
      children: `Apply or Nominate a Student`
     }), (0, a.jsx)(`button`, {
      type: `button`,
      onClick: () => r(`sponsor`),
      className: `glass-soft min-h-[52px] rounded-full px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4EDE1] transition hover:border-[#FF9E1B]/60 hover:text-[#FF9E1B]`,
      children: `Sponsor a Scholarship`
     })]
    })]
   })
  }), (0, a.jsx)(Q, {
   open: n === `apply`,
   onClose: () => r(null),
   title: `Apply or nominate`,
   description: `Tell us about the student. We read every note.`,
   submitLabel: `Send nomination`,
   successTitle: `¡Gracias!`,
   successBody: `Your nomination is in. We’ll be in touch at the email you shared.`,
   fields: [{
    name: `student`,
    label: `Student name`,
    placeholder: `First and last name`,
    required: !0
   }, {
    name: `contact`,
    label: `Your name`,
    placeholder: `Who’s writing to us?`,
    required: !0
   }, {
    name: `email`,
    label: `Email`,
    placeholder: `you@email.com`,
    type: `email`,
    required: !0
   }, {
    name: `message`,
    label: `Why this student?`,
    placeholder: `A few lines is plenty`,
    textarea: !0
   }]
  }), (0, a.jsx)(Q, {
   open: n === `sponsor`,
   onClose: () => r(null),
   title: `Sponsor a scholarship`,
   description: `Fund a full award or chip in toward the next one.`,
   submitLabel: `Start the conversation`,
   successTitle: `¡Gracias!`,
   successBody: `Frank will reach out personally to talk about sponsoring.`,
   fields: [{
    name: `contact`,
    label: `Your name`,
    placeholder: `First and last name`,
    required: !0
   }, {
    name: `email`,
    label: `Email`,
    placeholder: `you@email.com`,
    type: `email`,
    required: !0
   }, {
    name: `amount`,
    label: `Amount you have in mind`,
    placeholder: `$500`
   }, {
    name: `message`,
    label: `Anything we should know?`,
    placeholder: `Optional`,
    textarea: !0
   }]
  })]
 })
}
var Ge = `M20 10 L62 10 L66 16 L78 30 L84 52 L90 74 L97 96 L104 116 L110 134 L104 138 L92 130 L82 116 L72 102 L62 88 L50 70 L38 50 L28 30 Z`;

function Ke() {
 let [e, t] = (0, i.useState)(null), [n, o] = (0, i.useState)(!1);
 return (0, a.jsxs)(`section`, {
  id: `find-us`,
  className: `relative overflow-hidden bg-[#1C1411] py-24 sm:py-32`,
  children: [(0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_20%,rgba(16,165,163,0.14),transparent_65%)]`
  }), (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: [(0, a.jsxs)(X, {
    className: `max-w-2xl`,
    children: [(0, a.jsxs)(`p`, {
     className: `label flex items-center gap-2.5 text-[#FF9E1B]`,
     children: [(0, a.jsx)(`span`, {
      className: `node-dot`
     }), `Find us`]
    }), (0, a.jsxs)(`h2`, {
     className: `mt-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.86] text-[#F4EDE1]`,
     children: [`Catch us `, (0, a.jsx)(`span`, {
      className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
      children: `live.`
     })]
    })]
   }), (0, a.jsxs)(`div`, {
    className: `mt-12 grid gap-6 lg:grid-cols-[1.15fr_1fr]`,
    children: [(0, a.jsx)(`div`, {
     className: `glass relative overflow-hidden rounded-[28px] p-4 sm:p-6`,
     children: (0, a.jsxs)(`div`, {
      className: `relative`,
      children: [(0, a.jsxs)(`svg`, {
       viewBox: `0 0 120 150`,
       className: `mx-auto h-[380px] w-full max-w-[420px]`,
       children: [(0, a.jsx)(`defs`, {
        children: (0, a.jsxs)(`linearGradient`, {
         id: `glr-ca`,
         x1: `0`,
         y1: `0`,
         x2: `1`,
         y2: `1`,
         children: [(0, a.jsx)(`stop`, {
          offset: `0%`,
          stopColor: `#2A1A10`
         }), (0, a.jsx)(`stop`, {
          offset: `100%`,
          stopColor: `#141010`
         })]
        })
       }), (0, a.jsx)(`path`, {
        d: Ge,
        fill: `url(#glr-ca)`,
        stroke: `rgba(255,158,27,0.45)`,
        strokeWidth: `0.6`
       }), se.map(n => (0, a.jsxs)(`g`, {
        onMouseEnter: () => t(n),
        onMouseLeave: () => t(null),
        className: `cursor-pointer`,
        children: [(0, a.jsx)(`circle`, {
         cx: n.x,
         cy: n.y,
         r: `5`,
         fill: `transparent`
        }), (0, a.jsx)(`circle`, {
         cx: n.x,
         cy: n.y,
         r: e?.city === n.city ? 2.6 : 1.9,
         fill: e?.city === n.city ? `#E4007C` : `#FF9E1B`,
         style: {
          filter: `drop-shadow(0 0 4px rgba(255,158,27,0.9))`,
          transition: `r 200ms`
         }
        })]
       }, n.city))]
      }), (0, a.jsxs)(`div`, {
       className: `glass-soft mt-2 flex min-h-[64px] items-center gap-3 rounded-2xl px-4 py-3`,
       children: [(0, a.jsx)(E, {
        className: `h-4 w-4 shrink-0 text-[#FF9E1B]`
       }), e ? (0, a.jsxs)(`div`, {
        children: [(0, a.jsx)(`p`, {
         className: `text-[13px] font-semibold text-[#F4EDE1]`,
         children: e.city
        }), (0, a.jsx)(`p`, {
         className: `text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/45`,
         children: e.note
        })]
       }) : (0, a.jsx)(`p`, {
        className: `text-[12px] text-[#F4EDE1]/50`,
        children: `Hover a pin — stockists across California, and festival tables all summer.`
       })]
      })]
     })
    }), (0, a.jsxs)(`div`, {
     className: `flex flex-col gap-4`,
     children: [(0, a.jsxs)(`div`, {
      className: `glass rounded-[28px] p-6 sm:p-7`,
      children: [(0, a.jsx)(`h3`, {
       className: `font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]`,
       children: `Upcoming markets`
      }), (0, a.jsxs)(`div`, {
       className: `mt-5 rounded-2xl border border-dashed border-[#FF9E1B]/30 p-6 text-center`,
       children: [(0, a.jsx)(`p`, {
        className: `font-serif text-[19px] italic text-[#FF9E1B]`,
        children: `New dates dropping soon.`
       }), (0, a.jsxs)(`p`, {
        className: `mt-2 text-[14px] leading-relaxed text-[#F4EDE1]/60`,
        children: [`Follow`, ` `, (0, a.jsx)(`a`, {
         href: `https://instagram.com/goodliferoots`,
         target: `_blank`,
         rel: `noreferrer`,
         className: `text-[#10A5A3] underline decoration-[#10A5A3]/40 underline-offset-4 hover:text-[#FF9E1B]`,
         children: `@goodliferoots`
        }), ` `, `— festival tables are posted there first.`]
       }), (0, a.jsxs)(`a`, {
        href: `#familia`,
        className: `mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF9E1B] px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]`,
        children: [`Get festival alerts`, (0, a.jsx)(b, {
         className: `h-3.5 w-3.5`
        })]
       })]
      })]
     }), (0, a.jsxs)(`div`, {
      className: `glass flex flex-1 flex-col justify-between rounded-[28px] p-6 sm:p-7`,
      children: [(0, a.jsxs)(`div`, {
       children: [(0, a.jsx)(`h3`, {
        className: `font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]`,
        children: `Carry Goodlife Roots`
       }), (0, a.jsx)(`p`, {
        className: `mt-3 text-[15px] leading-relaxed text-[#F4EDE1]/65`,
        children: `We wholesale to shops across California. Tell us about your store and we’ll send the line sheet.`
       })]
      }), (0, a.jsxs)(`button`, {
       type: `button`,
       onClick: () => o(!0),
       className: r(`mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A]`, `transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`),
       children: [`Wholesale inquiry`, (0, a.jsx)(b, {
        className: `h-4 w-4`
       })]
      })]
     })]
    })]
   })]
  }), (0, a.jsx)(Q, {
   open: n,
   onClose: () => o(!1),
   title: `Wholesale inquiry`,
   description: `Handmade, small runs, made in LA. Tell us about your shop.`,
   submitLabel: `Send inquiry`,
   successTitle: `¡Gracias!`,
   successBody: `Frank will send the line sheet and wholesale pricing to your inbox.`,
   fields: [{
    name: `store`,
    label: `Store name`,
    placeholder: `Your shop`,
    required: !0
   }, {
    name: `contact`,
    label: `Contact`,
    placeholder: `First and last name`,
    required: !0
   }, {
    name: `email`,
    label: `Email`,
    placeholder: `you@yourshop.com`,
    type: `email`,
    required: !0
   }, {
    name: `city`,
    label: `City`,
    placeholder: `Los Angeles`,
    required: !0
   }, {
    name: `message`,
    label: `Message`,
    placeholder: `What are you interested in?`,
    textarea: !0
   }]
  })]
 })
}
var qe = [{
  src: P.booth,
  rot: -7,
  x: 1,
  y: 6,
  w: 25
 }, {
  src: P.customers,
  rot: 5,
  x: 26,
  y: 0,
  w: 23
 }, {
  src: P.craftTile,
  rot: -4,
  x: 49,
  y: 8,
  w: 22
 }, {
  src: P.craftScreen,
  rot: 8,
  x: 71,
  y: 2,
  w: 25
 }, {
  src: P.student,
  rot: 4,
  x: 5,
  y: 44,
  w: 21
 }, {
  src: P.tilesWall,
  rot: -6,
  x: 28,
  y: 48,
  w: 24
 }, {
  src: P.craftSew,
  rot: 6,
  x: 54,
  y: 42,
  w: 19
 }, {
  src: P.portrait1,
  rot: -5,
  x: 75,
  y: 46,
  w: 21
 }],
 Je = Array.from({
  length: 14
 }, (e, t) => ({
  bx: Math.cos(t / 14 * Math.PI * 2) * (40 + t % 4 * 16),
  by: Math.sin(t / 14 * Math.PI * 2) * (30 + t % 3 * 14) - 30,
  br: 180 + t * 27,
  delay: t * .02,
  tone: [`#FF9E1B`, `#E4007C`, `#F5B53C`][t % 3]
 }));

function Ye() {
 let e = (0, i.useRef)(null),
  t = J(e),
  [n, r] = (0, i.useState)(``),
  [o, s] = (0, i.useState)(``),
  [c, l] = (0, i.useState)(!1),
  u = e => {
   e.preventDefault(), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.trim()) ? (s(``), l(!0)) : s(`Check that email and try again.`)
  },
  d = 1 - t;
 return (0, a.jsxs)(`section`, {
  id: `familia`,
  className: `relative overflow-hidden py-24 sm:py-32`,
  children: [(0, a.jsx)(K, {
   src: P.mural,
   alt: ``,
   className: `absolute inset-0 h-full w-full object-cover`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[#0E0B0A]/82`
  }), (0, a.jsx)(`div`, {
   className: `absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(228,0,124,0.16),transparent_70%)]`
  }), (0, a.jsxs)(`div`, {
   className: `relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8`,
   children: [(0, a.jsx)(`div`, {
    ref: e,
    className: `hidden lg:block`,
    children: (0, a.jsx)(`div`, {
     className: `relative h-[520px] w-full`,
     children: qe.map((e, t) => (0, a.jsxs)(`div`, {
      className: `group absolute overflow-hidden rounded-[28px] ring-1 ring-white/12`,
      style: {
       left: `${e.x}%`,
       top: `${e.y}%`,
       width: `${e.w}%`,
       aspectRatio: `4 / 5`,
       transform: `rotate(${e.rot*d}deg) translateY(${d*26}px)`,
       transition: `transform 400ms cubic-bezier(.16,1,.3,1)`,
       zIndex: t
      },
      children: [(0, a.jsx)(K, {
       src: e.src,
       alt: `Goodlife Roots at the mercado`,
       className: `h-full w-full object-cover transition duration-700 group-hover:scale-110`
      }), (0, a.jsx)(`div`, {
       className: `absolute inset-0 bg-gradient-to-t from-[#0E0B0A]/60 to-transparent opacity-70`
      })]
     }, t))
    })
   }), (0, a.jsx)(`div`, {
    className: `grid grid-cols-2 gap-2.5 lg:hidden`,
    children: qe.slice(0, 6).map((e, t) => (0, a.jsx)(`div`, {
     className: `relative aspect-[4/5] overflow-hidden rounded-[20px] ring-1 ring-white/10`,
     children: (0, a.jsx)(K, {
      src: e.src,
      alt: `Goodlife Roots at the mercado`,
      className: `h-full w-full object-cover`
     })
    }, t))
   }), (0, a.jsx)(X, {
    className: `mx-auto -mt-10 max-w-2xl lg:-mt-24`,
    children: (0, a.jsxs)(`div`, {
     className: `glass relative rounded-[28px] p-7 text-center sm:p-10`,
     children: [c && (0, a.jsx)(`div`, {
      className: `pointer-events-none absolute inset-x-0 top-1/2 flex justify-center`,
      children: Je.map((e, t) => (0, a.jsx)(`span`, {
       className: `petal-burst absolute block h-3 w-2 rounded-[100%_0_100%_0]`,
       style: {
        background: e.tone,
        "--bx": `${e.bx}px`,
        "--by": `${e.by}px`,
        "--br": `${e.br}deg`,
        animationDelay: `${e.delay}s`
       }
      }, t))
     }), c ? (0, a.jsxs)(`div`, {
      className: `bloom py-4`,
      children: [(0, a.jsx)(`h2`, {
       className: `font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]`,
       children: `¡Bienvenidos a la familia!`
      }), (0, a.jsx)(`p`, {
       className: `mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#F4EDE1]/70`,
       children: `You’re on the list. New drops, festival dates and scholarship news — first.`
      })]
     }) : (0, a.jsxs)(a.Fragment, {
      children: [(0, a.jsxs)(`h2`, {
       className: `font-display text-[clamp(2.4rem,6vw,4rem)] font-extrabold uppercase leading-[0.88] text-[#F4EDE1]`,
       children: [`Join `, (0, a.jsx)(`span`, {
        className: `font-serif italic normal-case tracking-normal text-[#FF9E1B]`,
        children: `la familia.`
       })]
      }), (0, a.jsx)(`p`, {
       className: `mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-[#F4EDE1]/65`,
       children: `New drops, festival dates and scholarship news.`
      }), (0, a.jsxs)(`form`, {
       onSubmit: u,
       className: `mx-auto mt-7 flex max-w-md flex-col gap-2 sm:flex-row`,
       children: [(0, a.jsxs)(`label`, {
        className: `flex-1`,
        children: [(0, a.jsx)(`span`, {
         className: `sr-only`,
         children: `Email`
        }), (0, a.jsx)(`input`, {
         type: `email`,
         value: n,
         onChange: e => {
          r(e.target.value), s(``)
         },
         placeholder: `you@email.com`,
         className: `min-h-[52px] w-full rounded-full bg-white/[0.05] px-5 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/15 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/70`
        })]
       }), (0, a.jsx)(`button`, {
        type: `submit`,
        className: `min-h-[52px] rounded-full bg-[#FF9E1B] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
        children: `I’m In`
       })]
      }), o && (0, a.jsx)(`p`, {
       className: `mt-2 text-[12px] text-[#E4007C]`,
       children: o
      })]
     }), (0, a.jsxs)(`div`, {
      className: `mt-7 flex items-center justify-center gap-2`,
      children: [(0, a.jsx)(`a`, {
       href: `https://instagram.com/goodliferoots`,
       target: `_blank`,
       rel: `noreferrer`,
       "aria-label": `Goodlife Roots on Instagram`,
       className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 ring-1 ring-white/15 transition hover:text-[#FF9E1B] hover:ring-[#FF9E1B]/60`,
       children: (0, a.jsx)(w, {
        className: `h-4 w-4`
       })
      }), (0, a.jsx)(`a`, {
       href: `https://facebook.com/goodliferoots`,
       target: `_blank`,
       rel: `noreferrer`,
       "aria-label": `Goodlife Roots on Facebook`,
       className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 ring-1 ring-white/15 transition hover:text-[#FF9E1B] hover:ring-[#FF9E1B]/60`,
       children: (0, a.jsx)(S, {
        className: `h-4 w-4`
       })
      }), (0, a.jsx)(`a`, {
       href: `https://etsy.com/shop/goodliferoots`,
       target: `_blank`,
       rel: `noreferrer`,
       "aria-label": `Goodlife Roots on Etsy`,
       className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 ring-1 ring-white/15 transition hover:text-[#FF9E1B] hover:ring-[#FF9E1B]/60`,
       children: (0, a.jsx)(k, {
        className: `h-4 w-4`
       })
      }), (0, a.jsx)(`span`, {
       className: `ml-1 text-[11px] uppercase tracking-[0.18em] text-[#F4EDE1]/40`,
       children: `@goodliferoots`
      })]
     })]
    })
   })]
  })]
 })
}

function $({
 open: e,
 onClose: t,
 label: n,
 children: i,
 wide: o = !1
}) {
 return (0, a.jsxs)(`div`, {
  className: r(`fixed inset-0 z-[80]`, e ? `pointer-events-auto` : `pointer-events-none`),
  "aria-hidden": !e,
  children: [(0, a.jsx)(`div`, {
   onClick: t,
   className: r(`absolute inset-0 bg-black/70 backdrop-blur-[3px] transition-opacity duration-300`, e ? `opacity-100` : `opacity-0`)
  }), (0, a.jsx)(`div`, {
   role: `dialog`,
   "aria-modal": `true`,
   "aria-label": n,
   className: r(`absolute bg-[#0B0908]/95 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]`, `inset-x-0 bottom-0 h-[88vh] rounded-t-[28px] border-t border-[#FF9E1B]/20`, `sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:rounded-none sm:rounded-l-[28px] sm:border-l sm:border-t-0`, o ? `sm:w-[520px]` : `sm:w-[440px]`, e ? `translate-y-0 sm:translate-x-0` : `translate-y-full sm:translate-y-0 sm:translate-x-full`),
   children: i
  })]
 })
}

function Xe({
 onCheckout: e
}) {
 let {
  items: t,
  count: n,
  subtotal: r,
  setQty: i,
  removeItem: o,
  setCartOpen: s
 } = u(), c = r >= 75 || r === 0 ? 0 : 6, l = Math.max(0, 75 - r);
 return t.length === 0 ? (0, a.jsxs)(`div`, {
  className: `flex h-full flex-col items-center justify-center py-16 text-center`,
  children: [(0, a.jsx)(`span`, {
   className: `grid h-16 w-16 place-items-center rounded-full bg-white/5 text-[#FF9E1B]`,
   children: (0, a.jsx)(k, {
    className: `h-7 w-7`
   })
  }), (0, a.jsx)(`p`, {
   className: `mt-5 font-display text-2xl font-extrabold uppercase text-[#F4EDE1]`,
   children: `La bolsa is empty`
  }), (0, a.jsx)(`p`, {
   className: `mt-2 max-w-xs text-[14px] leading-relaxed text-[#F4EDE1]/55`,
   children: `Every piece you add helps fund a scholarship. Start at the table.`
  }), (0, a.jsx)(`button`, {
   type: `button`,
   onClick: () => s(!1),
   className: `mt-6 min-h-[48px] rounded-full bg-[#FF9E1B] px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0B0A]`,
   children: `Shop the Mercado`
  })]
 }) : (0, a.jsxs)(`div`, {
  className: `flex h-full flex-col`,
  children: [(0, a.jsxs)(`div`, {
   className: `glass-soft flex items-center gap-3 rounded-2xl px-4 py-3`,
   children: [(0, a.jsx)(`svg`, {
    viewBox: `0 0 60 26`,
    className: `h-7 w-16 shrink-0 text-[#FF9E1B]`,
    "aria-hidden": `true`,
    children: (0, a.jsx)(`path`, {
     d: `M2 24 C12 24 12 13 22 13 C32 13 32 5 42 5 C50 5 50 16 58 16`,
     fill: `none`,
     stroke: `currentColor`,
     strokeWidth: `2`,
     strokeLinecap: `round`,
     pathLength: 1,
     strokeDasharray: `1`,
     strokeDashoffset: 1 - Math.min(1, n / 6),
     style: {
      transition: `stroke-dashoffset 600ms ease`
     }
    })
   }), (0, a.jsx)(`p`, {
    className: `text-[11px] leading-snug text-[#F4EDE1]/70`,
    children: `Your order helps fund youth scholarships 🌱`
   })]
  }), (0, a.jsx)(`ul`, {
   className: `mt-5 space-y-3`,
   children: t.map(e => (0, a.jsxs)(`li`, {
    className: `flex gap-3 rounded-2xl bg-white/[0.03] p-3`,
    children: [(0, a.jsx)(K, {
     src: e.image,
     alt: e.name,
     className: `h-[76px] w-[64px] shrink-0 rounded-xl object-cover`
    }), (0, a.jsxs)(`div`, {
     className: `min-w-0 flex-1`,
     children: [(0, a.jsx)(`p`, {
      className: `truncate font-display text-[16px] font-bold uppercase leading-tight text-[#F4EDE1]`,
      children: e.name
     }), (0, a.jsxs)(`p`, {
      className: `mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/40`,
      children: [`by `, e.artist]
     }), (e.color || e.size) && (0, a.jsx)(`p`, {
      className: `mt-1 text-[11px] text-[#F4EDE1]/55`,
      children: [e.color, e.size].filter(Boolean).join(` · `)
     }), (0, a.jsxs)(`div`, {
      className: `mt-2 flex items-center justify-between`,
      children: [(0, a.jsxs)(`div`, {
       className: `flex items-center gap-1 rounded-full bg-white/5 p-0.5`,
       children: [(0, a.jsx)(`button`, {
        type: `button`,
        onClick: () => i(e.key, e.qty - 1),
        "aria-label": `Decrease quantity`,
        className: `grid h-8 w-8 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10`,
        children: (0, a.jsx)(te, {
         className: `h-3.5 w-3.5`
        })
       }), (0, a.jsx)(`span`, {
        className: `w-5 text-center text-[13px] font-semibold text-[#F4EDE1]`,
        children: e.qty
       }), (0, a.jsx)(`button`, {
        type: `button`,
        onClick: () => i(e.key, e.qty + 1),
        "aria-label": `Increase quantity`,
        className: `grid h-8 w-8 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10`,
        children: (0, a.jsx)(D, {
         className: `h-3.5 w-3.5`
        })
       })]
      }), (0, a.jsx)(`span`, {
       className: `text-[13px] font-semibold text-[#FF9E1B]`,
       children: R(e.price * e.qty)
      })]
     })]
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: () => o(e.key),
     "aria-label": `Remove ${e.name}`,
     className: `self-start rounded-full p-2 text-[#F4EDE1]/35 transition hover:text-[#E4007C]`,
     children: (0, a.jsx)(ne, {
      className: `h-4 w-4`
     })
    })]
   }, e.key))
  }), (0, a.jsxs)(`div`, {
   className: `mt-auto pt-6`,
   children: [l > 0 ? (0, a.jsxs)(`p`, {
    className: `mb-3 text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/45`,
    children: [R(l), ` from free shipping`]
   }) : (0, a.jsx)(`p`, {
    className: `mb-3 text-[11px] uppercase tracking-[0.14em] text-[#10A5A3]`,
    children: `Free shipping unlocked`
   }), (0, a.jsxs)(`div`, {
    className: `space-y-1.5 border-t border-white/10 pt-4 text-[13px]`,
    children: [(0, a.jsxs)(`div`, {
     className: `flex justify-between text-[#F4EDE1]/60`,
     children: [(0, a.jsx)(`span`, {
      children: `Subtotal`
     }), (0, a.jsx)(`span`, {
      children: R(r)
     })]
    }), (0, a.jsxs)(`div`, {
     className: `flex justify-between text-[#F4EDE1]/60`,
     children: [(0, a.jsx)(`span`, {
      children: `Shipping`
     }), (0, a.jsx)(`span`, {
      children: c === 0 ? `Free` : R(c)
     })]
    }), (0, a.jsxs)(`div`, {
     className: `flex justify-between pt-2 text-[15px] font-semibold text-[#F4EDE1]`,
     children: [(0, a.jsx)(`span`, {
      children: `Total`
     }), (0, a.jsx)(`span`, {
      children: R(r + c)
     })]
    })]
   }), (0, a.jsx)(`button`, {
    type: `button`,
    onClick: e,
    className: `mt-5 min-h-[54px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
    children: `Checkout`
   }), (0, a.jsx)(`p`, {
    className: `mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/30`,
    children: `Demo checkout · no real payment`
   })]
  })]
 })
}
var Ze = {
  name: ``,
  email: ``,
  address: ``,
  city: ``,
  zip: ``,
  card: ``,
  exp: ``,
  cvc: ``
 },
 Qe = [{
  name: `name`,
  label: `Full name`,
  placeholder: `Frank Cruz`,
  autoComplete: `name`
 }, {
  name: `email`,
  label: `Email`,
  placeholder: `you@email.com`,
  type: `email`,
  autoComplete: `email`
 }, {
  name: `address`,
  label: `Street address`,
  placeholder: `1234 Cesar Chavez Ave`,
  autoComplete: `street-address`
 }, {
  name: `city`,
  label: `City`,
  placeholder: `Los Angeles`,
  autoComplete: `address-level2`
 }, {
  name: `zip`,
  label: `ZIP`,
  placeholder: `90033`,
  autoComplete: `postal-code`,
  inputMode: `numeric`
 }];

function $e({
 onBack: e,
 onDone: t
}) {
 let {
  items: n,
  subtotal: o,
  clearCart: s
 } = u(), [c, l] = (0, i.useState)(Ze), [d, f] = (0, i.useState)({}), p = o >= 75 ? 0 : 6, m = o + p, h = (e, t) => {
  l(n => ({
   ...n,
   [e]: t
  })), f(t => ({
   ...t,
   [e]: void 0
  }))
 }, g = () => {
  let e = {};
  return c.name.trim() || (e.name = `Who’s it for?`), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()) || (e.email = `Enter a valid email.`), c.address.trim() || (e.address = `Add a shipping address.`), c.city.trim() || (e.city = `Add a city.`), /^\d{5}$/.test(c.zip.trim()) || (e.zip = `5-digit ZIP.`), c.card.replace(/\s/g, ``).length < 15 && (e.card = `16-digit card number.`), /^(0[1-9]|1[0-2])\/\d{2}$/.test(c.exp.trim()) || (e.exp = `MM/YY`), /^\d{3,4}$/.test(c.cvc.trim()) || (e.cvc = `3 or 4 digits.`), e
 };
 return (0, a.jsxs)(`form`, {
  onSubmit: e => {
   e.preventDefault();
   let n = g();
   if (f(n), Object.keys(n).length > 0) return;
   let r = `GLR-${Math.floor(1e4+Math.random()*89999)}`;
   s(), t(r)
  },
  noValidate: !0,
  className: `flex h-full flex-col`,
  children: [(0, a.jsxs)(`button`, {
   type: `button`,
   onClick: e,
   className: `mb-4 inline-flex min-h-[40px] items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4EDE1]/50 transition hover:text-[#FF9E1B]`,
   children: [(0, a.jsx)(y, {
    className: `h-3.5 w-3.5`
   }), ` Back to bolsa`]
  }), (0, a.jsxs)(`div`, {
   className: `space-y-4`,
   children: [Qe.map(e => (0, a.jsxs)(`label`, {
    className: `block`,
    children: [(0, a.jsx)(`span`, {
     className: `label text-[9px] text-[#F4EDE1]/50`,
     children: e.label
    }), (0, a.jsx)(`input`, {
     type: e.type || `text`,
     inputMode: e.inputMode,
     autoComplete: e.autoComplete,
     value: c[e.name],
     onChange: t => h(e.name, t.target.value),
     placeholder: e.placeholder,
     className: r(`mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, d[e.name] && `ring-[#D3261F]`)
    }), d[e.name] && (0, a.jsx)(`span`, {
     className: `mt-1.5 block text-[11px] text-[#E4007C]`,
     children: d[e.name]
    })]
   }, e.name)), (0, a.jsxs)(`div`, {
    className: `pt-2`,
    children: [(0, a.jsxs)(`p`, {
     className: `label flex items-center gap-2 text-[9px] text-[#FF9E1B]`,
     children: [(0, a.jsx)(T, {
      className: `h-3 w-3`
     }), ` Payment (simulated)`]
    }), (0, a.jsxs)(`label`, {
     className: `mt-3 block`,
     children: [(0, a.jsx)(`span`, {
      className: `label text-[9px] text-[#F4EDE1]/50`,
      children: `Card number`
     }), (0, a.jsx)(`input`, {
      inputMode: `numeric`,
      value: c.card,
      onChange: e => {
       let t = e.target.value.replace(/\D/g, ``).slice(0, 16);
       h(`card`, t.replace(/(.{4})/g, `$1 `).trim())
      },
      placeholder: `4242 4242 4242 4242`,
      className: r(`mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] tracking-[0.08em] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, d.card && `ring-[#D3261F]`)
     }), d.card && (0, a.jsx)(`span`, {
      className: `mt-1.5 block text-[11px] text-[#E4007C]`,
      children: d.card
     })]
    }), (0, a.jsxs)(`div`, {
     className: `mt-4 grid grid-cols-2 gap-3`,
     children: [(0, a.jsxs)(`label`, {
      className: `block`,
      children: [(0, a.jsx)(`span`, {
       className: `label text-[9px] text-[#F4EDE1]/50`,
       children: `Expiry`
      }), (0, a.jsx)(`input`, {
       inputMode: `numeric`,
       value: c.exp,
       onChange: e => {
        let t = e.target.value.replace(/\D/g, ``).slice(0, 4);
        h(`exp`, t.length > 2 ? `${t.slice(0,2)}/${t.slice(2)}` : t)
       },
       placeholder: `09/28`,
       className: r(`mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, d.exp && `ring-[#D3261F]`)
      }), d.exp && (0, a.jsx)(`span`, {
       className: `mt-1.5 block text-[11px] text-[#E4007C]`,
       children: d.exp
      })]
     }), (0, a.jsxs)(`label`, {
      className: `block`,
      children: [(0, a.jsx)(`span`, {
       className: `label text-[9px] text-[#F4EDE1]/50`,
       children: `CVC`
      }), (0, a.jsx)(`input`, {
       inputMode: `numeric`,
       value: c.cvc,
       onChange: e => h(`cvc`, e.target.value.replace(/\D/g, ``).slice(0, 4)),
       placeholder: `123`,
       className: r(`mt-2 min-h-[48px] w-full rounded-2xl bg-white/[0.04] px-4 text-[15px] text-[#F4EDE1] outline-none ring-1 ring-white/12 transition placeholder:text-[#F4EDE1]/25 focus:ring-[#FF9E1B]/60`, d.cvc && `ring-[#D3261F]`)
      }), d.cvc && (0, a.jsx)(`span`, {
       className: `mt-1.5 block text-[11px] text-[#E4007C]`,
       children: d.cvc
      })]
     })]
    })]
   })]
  }), (0, a.jsxs)(`div`, {
   className: `mt-6 rounded-2xl bg-white/[0.03] p-4 text-[13px]`,
   children: [(0, a.jsxs)(`div`, {
    className: `flex justify-between text-[#F4EDE1]/55`,
    children: [(0, a.jsxs)(`span`, {
     children: [n.reduce((e, t) => e + t.qty, 0), ` pieces`]
    }), (0, a.jsx)(`span`, {
     children: R(o)
    })]
   }), (0, a.jsxs)(`div`, {
    className: `mt-1 flex justify-between text-[#F4EDE1]/55`,
    children: [(0, a.jsx)(`span`, {
     children: `Shipping`
    }), (0, a.jsx)(`span`, {
     children: p === 0 ? `Free` : R(p)
    })]
   }), (0, a.jsxs)(`div`, {
    className: `mt-2 flex justify-between border-t border-white/10 pt-2 text-[15px] font-semibold text-[#F4EDE1]`,
    children: [(0, a.jsx)(`span`, {
     children: `Total`
    }), (0, a.jsx)(`span`, {
     children: R(m)
    })]
   })]
  }), (0, a.jsx)(`button`, {
   type: `submit`,
   className: `mt-5 min-h-[54px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
   children: `Place order`
  }), (0, a.jsx)(`p`, {
   className: `mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/30`,
   children: `Demo checkout · no real payment`
  })]
 })
}
var et = Array.from({
 length: 16
}, (e, t) => ({
 left: 8 + t * 23 % 84,
 delay: t % 8 * .12,
 tone: [`#FF9E1B`, `#E4007C`, `#F5B53C`][t % 3],
 size: 8 + t % 3 * 3
}));

function tt({
 order: e,
 onClose: t
}) {
 return (0, a.jsxs)(`div`, {
  className: `relative flex h-full flex-col items-center justify-center py-10 text-center`,
  children: [(0, a.jsxs)(`div`, {
   className: `relative`,
   children: [et.map((e, t) => (0, a.jsx)(`span`, {
    className: `petal-burst absolute top-1/2 block rounded-[100%_0_100%_0]`,
    style: {
     left: `${e.left}%`,
     width: e.size,
     height: e.size,
     background: e.tone,
     "--bx": `${(t%2==0?1:-1)*(18+t%5*16)}px`,
     "--by": `${-40-t%6*18}px`,
     "--br": `${180+t*24}deg`,
     animationDelay: `${e.delay}s`
    }
   }, t)), (0, a.jsx)(N, {
    className: `bloom h-40 w-32 text-[#FF9E1B] drop-shadow-[0_0_38px_rgba(255,158,27,0.6)]`
   })]
  }), (0, a.jsx)(`h3`, {
   className: `mt-6 font-display text-[clamp(2rem,5vw,2.8rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]`,
   children: `¡Gracias!`
  }), (0, a.jsx)(`p`, {
   className: `mt-3 max-w-xs text-[15px] leading-relaxed text-[#F4EDE1]/70`,
   children: `Your order just helped grow a future.`
  }), (0, a.jsxs)(`p`, {
   className: `mt-5 rounded-full bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF9E1B]`,
   children: [`Order #`, e]
  }), (0, a.jsx)(`p`, {
   className: `mt-4 max-w-xs text-[12px] leading-relaxed text-[#F4EDE1]/40`,
   children: `A confirmation is on its way. Every order funds the Goodlife Roots scholarship.`
  }), (0, a.jsx)(`button`, {
   type: `button`,
   onClick: t,
   className: `mt-8 min-h-[50px] rounded-full bg-[#FF9E1B] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A]`,
   children: `Back to the mercado`
  })]
 })
}

function nt() {
 let {
  cartOpen: e,
  setCartOpen: t,
  count: n
 } = u(), [r, o] = (0, i.useState)(`cart`), [s, c] = (0, i.useState)(``);
 (0, i.useEffect)(() => {
  if (e || r === `cart`) return;
  let t = setTimeout(() => {
   o(`cart`), c(``)
  }, 450);
  return () => clearTimeout(t)
 }, [e, r]);
 let l = r === `cart` ? `${n} ${n===1?`piece`:`pieces`}` : r === `checkout` ? `Checkout` : `Order`;
 return (0, a.jsx)($, {
  open: e,
  onClose: () => t(!1),
  label: `La bolsa`,
  children: (0, a.jsxs)(`div`, {
   className: `flex h-full flex-col`,
   children: [(0, a.jsxs)(`div`, {
    className: `flex items-center justify-between border-b border-white/10 px-5 py-4`,
    children: [(0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(`p`, {
      className: `label text-[9px] text-[#FF9E1B]`,
      children: `La bolsa`
     }), (0, a.jsx)(`p`, {
      className: `mt-1 font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]`,
      children: l
     })]
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: () => t(!1),
     "aria-label": `Close bag`,
     className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10`,
     children: (0, a.jsx)(A, {
      className: `h-5 w-5`
     })
    })]
   }), (0, a.jsxs)(`div`, {
    className: `flex-1 overflow-y-auto px-5 py-5`,
    children: [r === `cart` && (0, a.jsx)(Xe, {
     onCheckout: () => o(`checkout`)
    }), r === `checkout` && (0, a.jsx)($e, {
     onBack: () => o(`cart`),
     onDone: e => {
      c(e), o(`success`)
     }
    }), r === `success` && (0, a.jsx)(tt, {
     order: s,
     onClose: () => t(!1)
    })]
   })]
  })
 })
}

function rt() {
 let {
  quickView: e,
  setQuickView: t,
  addItem: n,
  saved: o,
  toggleSaved: s
 } = u(), [c, l] = (0, i.useState)(``), [d, f] = (0, i.useState)(``), [p, m] = (0, i.useState)(0);
 if ((0, i.useEffect)(() => {
   e && (l(e.colors?.[0] || ``), f(e.sizes?.[0] || ``), m(0))
  }, [e]), (0, i.useEffect)(() => {
   if (!e) return;
   let n = e => {
    e.key === `Escape` && t(null)
   };
   return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n)
  }, [e, t]), !e) return null;
 let h = e,
  g = [h.image, h.altImage].filter(Boolean),
  _ = o.includes(h.id);
 return (0, a.jsxs)(`div`, {
  className: `fixed inset-0 z-[85] flex items-end justify-center sm:items-center`,
  children: [(0, a.jsx)(`button`, {
   type: `button`,
   "aria-label": `Close quick view`,
   onClick: () => t(null),
   className: `absolute inset-0 bg-black/80 backdrop-blur-sm`
  }), (0, a.jsxs)(`div`, {
   className: `glass-deep bloom relative z-10 max-h-[94vh] w-full overflow-y-auto rounded-t-[28px] sm:max-w-4xl sm:rounded-[28px]`,
   children: [(0, a.jsx)(`button`, {
    type: `button`,
    onClick: () => t(null),
    "aria-label": `Close`,
    className: `absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-[#F4EDE1]/80 ring-1 ring-white/15 backdrop-blur transition hover:text-[#FF9E1B]`,
    children: (0, a.jsx)(A, {
     className: `h-5 w-5`
    })
   }), (0, a.jsxs)(`div`, {
    className: `grid gap-0 sm:grid-cols-2`,
    children: [(0, a.jsxs)(`div`, {
     className: `p-3 sm:p-4`,
     children: [(0, a.jsxs)(`div`, {
      className: `relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#1C1411]`,
      children: [(0, a.jsx)(K, {
       src: g[p],
       alt: h.name,
       className: `absolute inset-0 h-full w-full object-cover`
      }), h.oneOfOne && (0, a.jsx)(`span`, {
       className: `absolute left-3 top-3 rounded-full bg-[#E4007C] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-white`,
       children: `1 of 1`
      })]
     }), g.length > 1 && (0, a.jsx)(`div`, {
      className: `mt-2 flex gap-2`,
      children: g.map((e, t) => (0, a.jsx)(`button`, {
       type: `button`,
       onClick: () => m(t),
       className: r(`h-16 w-14 overflow-hidden rounded-xl ring-1 transition`, p === t ? `ring-[#FF9E1B]` : `ring-white/15 hover:ring-white/40`),
       "aria-label": `Photo ${t+1}`,
       children: (0, a.jsx)(K, {
        src: e,
        alt: ``,
        className: `h-full w-full object-cover`
       })
      }, t))
     })]
    }), (0, a.jsxs)(`div`, {
     className: `flex flex-col p-5 sm:p-7`,
     children: [(0, a.jsx)(`p`, {
      className: `label text-[9px] text-[#FF9E1B]`,
      children: h.category
     }), (0, a.jsx)(`h3`, {
      className: `mt-2 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold uppercase leading-[0.9] text-[#F4EDE1]`,
      children: h.name
     }), (0, a.jsxs)(`p`, {
      className: `mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EDE1]/45`,
      children: [`by `, h.artist]
     }), (0, a.jsx)(`p`, {
      className: `mt-4 text-[15px] leading-relaxed text-[#F4EDE1]/70`,
      children: h.blurb
     }), (0, a.jsx)(`p`, {
      className: `mt-3 text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/40`,
      children: h.materials
     }), h.colors?.length > 0 && (0, a.jsxs)(`div`, {
      className: `mt-5`,
      children: [(0, a.jsx)(`p`, {
       className: `label text-[9px] text-[#F4EDE1]/45`,
       children: `Color`
      }), (0, a.jsx)(`div`, {
       className: `mt-2 flex flex-wrap gap-2`,
       children: h.colors.map(e => (0, a.jsxs)(`button`, {
        type: `button`,
        onClick: () => l(e),
        className: r(`flex min-h-[38px] items-center gap-2 rounded-full px-3 text-[11px] font-medium transition`, c === e ? `bg-white/10 text-[#F4EDE1] ring-1 ring-[#FF9E1B]/70` : `text-[#F4EDE1]/55 ring-1 ring-white/12 hover:text-[#F4EDE1]`),
        children: [(0, a.jsx)(`span`, {
         className: `h-3 w-3 rounded-full ring-1 ring-white/25`,
         style: {
          background: h.colorHex?.[e] || `#6b625c`
         }
        }), e]
       }, e))
      })]
     }), h.sizes?.length > 0 && (0, a.jsxs)(`div`, {
      className: `mt-4`,
      children: [(0, a.jsx)(`p`, {
       className: `label text-[9px] text-[#F4EDE1]/45`,
       children: `Size`
      }), (0, a.jsx)(`div`, {
       className: `mt-2 flex flex-wrap gap-2`,
       children: h.sizes.map(e => (0, a.jsx)(`button`, {
        type: `button`,
        onClick: () => f(e),
        className: r(`min-h-[38px] rounded-full px-4 text-[11px] font-medium transition`, d === e ? `bg-white/10 text-[#F4EDE1] ring-1 ring-[#FF9E1B]/70` : `text-[#F4EDE1]/55 ring-1 ring-white/12 hover:text-[#F4EDE1]`),
        children: e
       }, e))
      })]
     }), (0, a.jsxs)(`div`, {
      className: `mt-auto pt-6`,
      children: [(0, a.jsxs)(`div`, {
       className: `flex items-center justify-between`,
       children: [(0, a.jsx)(`span`, {
        className: `text-[22px] font-semibold tracking-[0.04em] text-[#FF9E1B]`,
        children: R(h.price)
       }), (0, a.jsx)(`button`, {
        type: `button`,
        onClick: () => s(h.id),
        className: `grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:ring-[#E4007C]/70`,
        "aria-label": _ ? `Remove from saved` : `Save this piece`,
        children: (0, a.jsx)(C, {
         className: r(`h-4 w-4`, _ ? `fill-[#E4007C] text-[#E4007C]` : `text-[#F4EDE1]`)
        })
       })]
      }), (0, a.jsx)(`button`, {
       type: `button`,
       onClick: () => n(h, {
        color: c,
        size: d
       }),
       className: `mt-4 min-h-[54px] w-full rounded-full bg-[#FF9E1B] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0B0A] transition hover:shadow-[0_0_34px_rgba(255,158,27,0.7)]`,
       children: `Add to Bolsa`
      })]
     })]
    })]
   })]
  })]
 })
}

function it() {
 let {
  artist: e,
  setArtist: t,
  addItem: n
 } = u(), r = e ? L(e.pieces) : [];
 return (0, a.jsx)($, {
  open: !!e,
  onClose: () => t(null),
  label: `Artist`,
  children: e && (0, a.jsxs)(`div`, {
   className: `flex h-full flex-col`,
   children: [(0, a.jsxs)(`div`, {
    className: `relative`,
    children: [(0, a.jsx)(K, {
     src: e.portrait,
     alt: e.name,
     className: `h-[240px] w-full object-cover sm:h-[300px]`
    }), (0, a.jsx)(`div`, {
     className: `absolute inset-0 bg-gradient-to-t from-[#0B0908] via-[#0B0908]/30 to-transparent`
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: () => t(null),
     "aria-label": `Close artist`,
     className: `absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-[#F4EDE1]/80 ring-1 ring-white/15 backdrop-blur transition hover:text-[#FF9E1B]`,
     children: (0, a.jsx)(A, {
      className: `h-5 w-5`
     })
    }), (0, a.jsxs)(`div`, {
     className: `absolute inset-x-0 bottom-0 p-5`,
     children: [(0, a.jsx)(`p`, {
      className: `label text-[9px] text-[#FF9E1B]`,
      children: e.craft
     }), (0, a.jsx)(`h3`, {
      className: `mt-1 font-display text-3xl font-extrabold uppercase leading-none text-[#F4EDE1]`,
      children: e.name
     })]
    })]
   }), (0, a.jsxs)(`div`, {
    className: `flex-1 overflow-y-auto px-5 py-5`,
    children: [(0, a.jsx)(`p`, {
     className: `text-[15px] leading-relaxed text-[#F4EDE1]/70`,
     children: e.bio
    }), (0, a.jsx)(`p`, {
     className: `label mt-7 text-[9px] text-[#F4EDE1]/40`,
     children: `Their pieces`
    }), (0, a.jsx)(`ul`, {
     className: `mt-3 space-y-2.5`,
     children: r.map(e => (0, a.jsxs)(`li`, {
      className: `flex items-center gap-3 rounded-2xl bg-white/[0.03] p-2.5`,
      children: [(0, a.jsx)(K, {
       src: e.image,
       alt: e.name,
       className: `h-16 w-14 shrink-0 rounded-xl object-cover`
      }), (0, a.jsxs)(`div`, {
       className: `min-w-0 flex-1`,
       children: [(0, a.jsx)(`p`, {
        className: `truncate font-display text-[15px] font-bold uppercase leading-tight text-[#F4EDE1]`,
        children: e.name
       }), (0, a.jsx)(`p`, {
        className: `mt-0.5 text-[12px] text-[#FF9E1B]`,
        children: R(e.price)
       })]
      }), (0, a.jsx)(`button`, {
       type: `button`,
       onClick: () => n(e, {
        color: e.colors?.[0],
        size: e.sizes?.[0]
       }),
       "aria-label": `Add ${e.name} to bolsa`,
       className: `grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF9E1B] text-[#0E0B0A] transition hover:shadow-[0_0_22px_rgba(255,158,27,0.7)]`,
       children: (0, a.jsx)(D, {
        className: `h-4 w-4`,
        strokeWidth: 2.6
       })
      })]
     }, e.id))
    })]
   })]
  })
 })
}

function at() {
 let {
  searchOpen: e,
  setSearchOpen: t,
  setQuickView: n
 } = u(), [r, o] = (0, i.useState)(``);
 if ((0, i.useEffect)(() => {
   e || o(``)
  }, [e]), (0, i.useEffect)(() => {
   if (!e) return;
   let n = e => {
    e.key === `Escape` && t(!1)
   };
   return window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n)
  }, [e, t]), !e) return null;
 let s = r.trim().toLowerCase(),
  c = s ? F.filter(e => `${e.name} ${e.artist} ${e.category}`.toLowerCase().includes(s)) : F.slice(0, 4);
 return (0, a.jsxs)(`div`, {
  className: `fixed inset-0 z-[85] flex items-start justify-center pt-24 sm:pt-32`,
  children: [(0, a.jsx)(`button`, {
   type: `button`,
   "aria-label": `Close search`,
   onClick: () => t(!1),
   className: `absolute inset-0 bg-black/80 backdrop-blur-sm`
  }), (0, a.jsxs)(`div`, {
   className: `glass-deep bloom relative z-10 mx-4 w-full max-w-xl rounded-[28px] p-4`,
   children: [(0, a.jsxs)(`div`, {
    className: `flex items-center gap-3 rounded-2xl bg-white/[0.05] px-4 ring-1 ring-white/12 focus-within:ring-[#FF9E1B]/60`,
    children: [(0, a.jsx)(O, {
     className: `h-4 w-4 shrink-0 text-[#FF9E1B]`
    }), (0, a.jsx)(`input`, {
     autoFocus: !0,
     value: r,
     onChange: e => o(e.target.value),
     placeholder: `Search tiles, tees, leather…`,
     className: `min-h-[52px] w-full bg-transparent text-[15px] text-[#F4EDE1] outline-none placeholder:text-[#F4EDE1]/30`
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: () => t(!1),
     "aria-label": `Close`,
     className: `grid h-9 w-9 place-items-center rounded-full text-[#F4EDE1]/50 hover:text-[#F4EDE1]`,
     children: (0, a.jsx)(A, {
      className: `h-4 w-4`
     })
    })]
   }), (0, a.jsxs)(`ul`, {
    className: `mt-3 max-h-[52vh] space-y-1.5 overflow-y-auto`,
    children: [c.length === 0 && (0, a.jsx)(`li`, {
     className: `px-3 py-6 text-center text-[14px] text-[#F4EDE1]/50`,
     children: `Nothing by that name yet — try “tile” or “tee”.`
    }), c.map(e => (0, a.jsx)(`li`, {
     children: (0, a.jsxs)(`button`, {
      type: `button`,
      onClick: () => {
       t(!1), n(e)
      },
      className: `flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition hover:bg-white/5`,
      children: [(0, a.jsx)(K, {
       src: e.image,
       alt: e.name,
       className: `h-14 w-12 shrink-0 rounded-xl object-cover`
      }), (0, a.jsxs)(`span`, {
       className: `min-w-0 flex-1`,
       children: [(0, a.jsx)(`span`, {
        className: `block truncate font-display text-[15px] font-bold uppercase text-[#F4EDE1]`,
        children: e.name
       }), (0, a.jsx)(`span`, {
        className: `mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-[#F4EDE1]/40`,
        children: e.artist
       })]
      }), (0, a.jsx)(`span`, {
       className: `text-[13px] font-semibold text-[#FF9E1B]`,
       children: R(e.price)
      })]
     })
    }, e.id))]
   })]
  })]
 })
}

function ot() {
 let {
  savedOpen: e,
  setSavedOpen: t,
  saved: n,
  setQuickView: r
 } = u(), i = L(n);
 return (0, a.jsx)($, {
  open: e,
  onClose: () => t(!1),
  label: `Saved pieces`,
  children: (0, a.jsxs)(`div`, {
   className: `flex h-full flex-col`,
   children: [(0, a.jsxs)(`div`, {
    className: `flex items-center justify-between border-b border-white/10 px-5 py-4`,
    children: [(0, a.jsxs)(`div`, {
     children: [(0, a.jsx)(`p`, {
      className: `label text-[9px] text-[#E4007C]`,
      children: `Saved`
     }), (0, a.jsx)(`p`, {
      className: `mt-1 font-display text-2xl font-extrabold uppercase leading-none text-[#F4EDE1]`,
      children: `Your pieces`
     })]
    }), (0, a.jsx)(`button`, {
     type: `button`,
     onClick: () => t(!1),
     "aria-label": `Close saved`,
     className: `grid h-11 w-11 place-items-center rounded-full text-[#F4EDE1]/70 transition hover:bg-white/10`,
     children: (0, a.jsx)(A, {
      className: `h-5 w-5`
     })
    })]
   }), (0, a.jsx)(`div`, {
    className: `flex-1 overflow-y-auto px-5 py-5`,
    children: i.length === 0 ? (0, a.jsxs)(`div`, {
     className: `flex h-full flex-col items-center justify-center py-16 text-center`,
     children: [(0, a.jsx)(`span`, {
      className: `grid h-16 w-16 place-items-center rounded-full bg-white/5 text-[#E4007C]`,
      children: (0, a.jsx)(C, {
       className: `h-7 w-7`
      })
     }), (0, a.jsx)(`p`, {
      className: `mt-5 font-display text-2xl font-extrabold uppercase text-[#F4EDE1]`,
      children: `Nothing saved yet`
     }), (0, a.jsx)(`p`, {
      className: `mt-2 max-w-xs text-[14px] leading-relaxed text-[#F4EDE1]/55`,
      children: `Tap the heart on any piece to keep it here while you decide.`
     })]
    }) : (0, a.jsx)(`ul`, {
     className: `space-y-2.5`,
     children: i.map(e => (0, a.jsx)(`li`, {
      children: (0, a.jsxs)(`button`, {
       type: `button`,
       onClick: () => {
        t(!1), r(e)
       },
       className: `flex w-full items-center gap-3 rounded-2xl bg-white/[0.03] p-2.5 text-left transition hover:bg-white/[0.06]`,
       children: [(0, a.jsx)(K, {
        src: e.image,
        alt: e.name,
        className: `h-16 w-14 shrink-0 rounded-xl object-cover`
       }), (0, a.jsxs)(`span`, {
        className: `min-w-0 flex-1`,
        children: [(0, a.jsx)(`span`, {
         className: `block truncate font-display text-[15px] font-bold uppercase text-[#F4EDE1]`,
         children: e.name
        }), (0, a.jsxs)(`span`, {
         className: `mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-[#F4EDE1]/40`,
         children: [`by `, e.artist]
        })]
       }), (0, a.jsx)(`span`, {
        className: `text-[13px] font-semibold text-[#FF9E1B]`,
        children: R(e.price)
       })]
      })
     }, e.id))
    })
   })]
  })
 })
}

function st() {
 return (0, a.jsx)(l, {
  children: (0, a.jsxs)(`div`, {
   className: `relative min-h-screen bg-[#0E0B0A] text-[#F4EDE1]`,
   children: [(0, a.jsx)(p, {}), (0, a.jsx)(ce, {}), (0, a.jsxs)(`main`, {
    className: `relative`,
    children: [(0, a.jsx)(ke, {}), (0, a.jsx)(Me, {}), (0, a.jsx)(Pe, {}), (0, a.jsx)(Ie, {}), (0, a.jsx)(Le, {}), (0, a.jsx)(Re, {}), (0, a.jsx)(We, {}), (0, a.jsx)(Ke, {}), (0, a.jsx)(Ye, {})]
   }), (0, a.jsx)(de, {}), (0, a.jsx)(`div`, {
    className: `h-16 lg:hidden`
   }), (0, a.jsx)(nt, {}), (0, a.jsx)(rt, {}), (0, a.jsx)(it, {}), (0, a.jsx)(at, {}), (0, a.jsx)(ot, {}), (0, a.jsx)(fe, {})]
  })
 })
}
export {
 st as component
};