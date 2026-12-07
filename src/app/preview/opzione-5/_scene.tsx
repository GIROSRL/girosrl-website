"use client"

import { useEffect, useRef } from "react"

/**
 * Canvas particellare che transiziona 6 formazioni (orbit → strategia →
 * sviluppo → intelligenza → brand → marketing). Guidato dallo scroll del
 * viaggio pinnato soprastante.
 *
 * Ogni formazione ha una propria palette (main + accent + glow). I colori
 * vengono interpolati per-frame insieme alle posizioni, quindi lo scroll
 * pilota sia geometria sia cromia.
 */
export function ParticleScene({
  journeyRef,
  stageRef,
  onStageChange,
}: {
  journeyRef: React.RefObject<HTMLElement | null>
  stageRef: React.RefObject<HTMLDivElement | null>
  onStageChange: (idx: number) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduced = !!(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )

    const SHAPES = ["orbit", "strategia", "sviluppo", "intelligenza", "brand", "marketing"] as const
    const FLAT = [0, 1, 0.85, 0, 1, 0.9]
    const TILT = [0.32, 0.05, 0.08, 0.3, 0.05, 0.06]

    // Palette per shape: main = 75% particelle (leggermente tinte verso il colore),
    // accent = 25% particelle (saturo), glow = alone radiale.
    type Rgb = [number, number, number]
    const PAL: { main: Rgb; accent: Rgb; glow: Rgb }[] = [
      { main: [230, 241, 251], accent: [126, 192, 240], glow: [58, 143, 232] }, // orbit — blu brand
      { main: [220, 236, 246], accent: [138, 198, 232], glow: [72, 158, 220] }, // strategia — steel
      { main: [218, 245, 248], accent: [120, 220, 230], glow: [64, 198, 212] }, // sviluppo — cyan
      { main: [232, 226, 250], accent: [180, 160, 232], glow: [132, 108, 220] }, // intelligenza — viola
      { main: [250, 240, 220], accent: [232, 195, 140], glow: [220, 165, 92] }, // brand — ambra oro
      { main: [252, 232, 226], accent: [232, 150, 134], glow: [228, 118, 98] }, // marketing — corallo
    ]
    const lerp3 = (a: Rgb, b: Rgb, t: number): Rgb => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ]
    const rgbStr = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`
    const rgbaStr = (c: Rgb, a: number) =>
      `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`

    const N = 5200

    function shape(name: string, N: number): Float32Array {
      const a = new Float32Array(N * 3)
      const R = Math.random
      let i = 0
      const PI = Math.PI
      const put = (x: number, y: number, z: number) => {
        if (i < N) {
          a[i * 3] = x
          a[i * 3 + 1] = y
          a[i * 3 + 2] = z
          i++
        }
      }
      const sphere = (n: number, r: number, ox: number, oy: number, oz: number, j: number) => {
        for (let k = 0; k < n; k++) {
          const yy = 1 - (2 * (k + 0.5)) / n
          const rr = Math.sqrt(1 - yy * yy)
          const th = k * 2.39996
          const jj = 1 + (R() - 0.5) * j
          put(ox + Math.cos(th) * rr * r * jj, oy + yy * r * jj, oz + Math.sin(th) * rr * r * jj)
        }
      }
      const ringXZ = (n: number, r: number, w: number) => {
        for (let k = 0; k < n; k++) {
          const th = R() * 2 * PI
          const rr = r + (R() - 0.5) * w
          put(Math.cos(th) * rr, (R() - 0.5) * w * 0.25, Math.sin(th) * rr)
        }
      }
      const ringXY = (n: number, r: number, w: number, a0: number, a1: number, dash: number) => {
        for (let k = 0; k < n; k++) {
          let th = a0 + R() * (a1 - a0)
          if (dash && Math.floor(th / dash) % 2) th += dash
          const rr = r + (R() - 0.5) * w
          put(Math.cos(th) * rr, Math.sin(th) * rr, (R() - 0.5) * 0.04)
        }
      }
      const disk = (n: number, r: number, ox: number, oy: number) => {
        for (let k = 0; k < n; k++) {
          const th = R() * 2 * PI
          const rr = Math.sqrt(R()) * r
          put(ox + Math.cos(th) * rr, oy + Math.sin(th) * rr, (R() - 0.5) * 0.06)
        }
      }
      const line = (
        n: number,
        x0: number,
        y0: number,
        z0: number,
        x1: number,
        y1: number,
        z1: number,
        j: number
      ) => {
        for (let k = 0; k < n; k++) {
          const t = R()
          put(
            x0 + (x1 - x0) * t + (R() - 0.5) * j,
            y0 + (y1 - y0) * t + (R() - 0.5) * j,
            z0 + (z1 - z0) * t + (R() - 0.5) * j
          )
        }
      }
      const gauss = () => (R() + R() + R() - 1.5) / 1.5

      if (name === "orbit") {
        sphere((N * 0.34) | 0, 0.34, 0, 0, 0, 0.05)
        ;[0.52, 0.6, 0.68, 0.76].forEach((r) => ringXZ((N * 0.085) | 0, r, 0.014))
        ringXZ((N * 0.2) | 0, 1.12, 0.42)
        sphere((N * 0.03) | 0, 0.055, Math.cos(0.7) * 0.68, -0.02, Math.sin(0.7) * 0.68, 0.1)
      } else if (name === "strategia") {
        // Roadmap: 4 nodi crescenti + marker step + mirino finale
        const nodes = [
          [-0.9, -0.4, 0],
          [-0.3, -0.15, 0],
          [0.3, 0.15, 0],
          [0.9, 0.45, 0],
        ]
        for (let n = 0; n < 3; n++) {
          const a0 = nodes[n]!
          const a1 = nodes[n + 1]!
          line((N * 0.075) | 0, a0[0]!, a0[1]!, a0[2]!, a1[0]!, a1[1]!, a1[2]!, 0.012)
        }
        for (let n = 0; n < 4; n++) {
          const nn = nodes[n]!
          disk((N * 0.055) | 0, 0.09 + n * 0.015, nn[0]!, nn[1]!)
          line((N * 0.018) | 0, nn[0]!, nn[1]! + 0.18, 0, nn[0]!, nn[1]! + 0.32, 0, 0.005)
          disk((N * 0.012) | 0, 0.035, nn[0]!, nn[1]! + 0.34)
        }
        const last = nodes[3]!
        line((N * 0.025) | 0, last[0]! - 0.16, last[1]!, 0, last[0]! + 0.16, last[1]!, 0, 0.005)
        line((N * 0.025) | 0, last[0]!, last[1]! - 0.16, 0, last[0]!, last[1]! + 0.16, 0, 0.005)
      } else if (name === "sviluppo") {
        // Brackets < > + slash
        line((N * 0.085) | 0, -0.9, 0.55, 0, -0.35, 0, 0, 0.011)
        line((N * 0.085) | 0, -0.35, 0, 0, -0.9, -0.55, 0, 0.011)
        line((N * 0.085) | 0, 0.35, 0, 0, 0.9, 0.55, 0, 0.011)
        line((N * 0.085) | 0, 0.9, -0.55, 0, 0.35, 0, 0, 0.011)
        line((N * 0.1) | 0, -0.14, -0.45, 0, 0.14, 0.45, 0, 0.013)
        const verts = [
          [-0.9, 0.55],
          [-0.35, 0],
          [-0.9, -0.55],
          [0.35, 0],
          [0.9, 0.55],
          [0.9, -0.55],
        ]
        for (const v of verts) disk((N * 0.018) | 0, 0.05, v[0]!, v[1]!)
        for (let k = 0; k < ((N * 0.04) | 0); k++) {
          put((R() - 0.5) * 1.8, (R() - 0.5) * 1.2, (R() - 0.5) * 0.4)
        }
      } else if (name === "intelligenza") {
        // Core denso + 9 satelliti asimmetrici + onde pulsanti
        for (let k = 0; k < ((N * 0.2) | 0); k++) {
          const th = R() * 2 * PI
          const rr = Math.pow(R(), 1.6) * 0.34
          put(
            Math.cos(th) * rr + gauss() * 0.04,
            Math.sin(th) * rr + gauss() * 0.04,
            gauss() * 0.14
          )
        }
        const sat: number[][] = [
          [0.72, 0.28, 0.1],
          [-0.68, 0.42, -0.12],
          [0.48, -0.55, 0.18],
          [-0.82, -0.18, -0.05],
          [0.02, 0.78, 0.12],
          [0.18, -0.82, -0.08],
          [-0.42, -0.62, 0.22],
          [0.86, -0.1, -0.16],
          [-0.25, 0.65, 0.15],
        ]
        for (const s of sat) {
          const start0 = i
          disk((N * 0.025) | 0, 0.075, 0, 0)
          for (let q = start0; q < i; q++) {
            a[q * 3] = a[q * 3]! + s[0]!
            a[q * 3 + 1] = a[q * 3 + 1]! + s[1]!
            a[q * 3 + 2] = a[q * 3 + 2]! + s[2]!
          }
          line((N * 0.016) | 0, 0, 0, 0, s[0]!, s[1]!, s[2]!, 0.012)
        }
        ringXY((N * 0.035) | 0, 0.55, 0.015, 0, 2 * PI, 0.35)
        ringXY((N * 0.035) | 0, 0.95, 0.018, 0, 2 * PI, 0.5)
      } else if (name === "brand") {
        // Lettera G (wordmark GIRO)
        ringXY((N * 0.28) | 0, 0.78, 0.028, PI / 6, 2 * PI - PI / 6, 0)
        ringXY((N * 0.18) | 0, 0.55, 0.022, PI / 6, 2 * PI - PI / 6, 0)
        line((N * 0.08) | 0, 0.15, -0.2, 0, 0.78, -0.2, 0, 0.014)
        disk((N * 0.035) | 0, 0.075, 0.78, -0.2)
        disk((N * 0.055) | 0, 0.1, 0, 0.1)
        ringXY((N * 0.08) | 0, 1.05, 0.015, 0, 2 * PI, 0.1)
      } else if (name === "marketing") {
        // Freccia ascendente + 3 punti d'impatto + baseline
        line((N * 0.16) | 0, -0.95, -0.6, 0, 0.72, 0.55, 0, 0.013)
        line((N * 0.055) | 0, 0.72, 0.55, 0, 0.72, 0.18, 0, 0.011)
        line((N * 0.055) | 0, 0.72, 0.55, 0, 0.32, 0.55, 0, 0.011)
        disk((N * 0.03) | 0, 0.065, 0.72, 0.55)
        const impacts: number[][] = [
          [-0.58, -0.17],
          [-0.08, 0.1],
          [0.42, 0.38],
        ]
        for (const p of impacts) {
          disk((N * 0.025) | 0, 0.07, p[0]!, p[1]!)
          const start = i
          ringXY((N * 0.022) | 0, 0.17, 0.011, 0, 2 * PI, 0.2)
          for (let q = start; q < i; q++) {
            a[q * 3] = a[q * 3]! + p[0]!
            a[q * 3 + 1] = a[q * 3 + 1]! + p[1]!
          }
        }
        line((N * 0.04) | 0, -1.05, -0.7, 0, 1.05, -0.7, 0, 0.005)
      }

      while (i < N) {
        const th = R() * 2 * PI
        const ph = Math.acos(2 * R() - 1)
        const rr = 0.9 + R() * 0.9
        put(
          Math.sin(ph) * Math.cos(th) * rr,
          Math.cos(ph) * rr * 0.6,
          Math.sin(ph) * Math.sin(th) * rr
        )
      }
      for (let k = N - 1; k > 0; k--) {
        const j = (R() * (k + 1)) | 0
        for (let c = 0; c < 3; c++) {
          const t = a[k * 3 + c]!
          a[k * 3 + c] = a[j * 3 + c]!
          a[j * 3 + c] = t
        }
      }
      return a
    }

    const ctx = canvas.getContext("2d")!
    const shapes = SHAPES.map((s) => shape(s, N))
    const pos = new Float32Array(N * 3)
    const dir = new Float32Array(N * 3)
    const seed = new Float32Array(N)
    const stars: number[][] = []

    const S0 = shapes[0]!
    for (let k = 0; k < N; k++) {
      seed[k] = Math.random()
      const th = Math.random() * 6.2832
      const ph = Math.acos(2 * Math.random() - 1)
      dir[k * 3] = Math.sin(ph) * Math.cos(th)
      dir[k * 3 + 1] = Math.cos(ph)
      dir[k * 3 + 2] = Math.sin(ph) * Math.sin(th)
      const s = reduced ? 1 : 2.5 + Math.random() * 2
      pos[k * 3] = S0[k * 3]! * s
      pos[k * 3 + 1] = S0[k * 3 + 1]! * s
      pos[k * 3 + 2] = S0[k * 3 + 2]! * s
    }
    for (let k = 0; k < 300; k++)
      stars.push([
        Math.random(),
        Math.random(),
        Math.random() * 0.5 + 0.1,
        Math.random() * 6,
        Math.random() * 0.8 + 0.2,
      ])

    let visible = true
    let io: IntersectionObserver | null = null
    if (window.IntersectionObserver) {
      io = new IntersectionObserver((es) => {
        visible = !!es[0]?.isIntersecting
      })
      io.observe(canvas)
    }

    let p = 0
    let lastSp = -1
    let manualP: number | null = null
    let stageIdx = 0
    let rot = 0
    let mx = 0,
      my = 0,
      tmx = 0,
      tmy = 0

    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement
      const r = el.getBoundingClientRect()
      tmx = (e.clientX - r.left) / r.width - 0.5
      tmy = (e.clientY - r.top) / r.height - 0.5
    }
    const stageEl = stageRef.current
    stageEl?.addEventListener("pointermove", onMove, { passive: true })

    const goTo = (i: number) => {
      manualP = i
      const a = document.getElementById("g-step-" + i)
      if (a) a.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    ;(window as unknown as { __giroGoTo?: (i: number) => void }).__giroGoTo = goTo

    // SCROLL-SNAP: dopo che lo scroll si ferma dentro il viaggio pinnato,
    // aggancia la posizione alla sagoma più vicina. Impedisce di fermarsi
    // nella finestra di morph (zona confusa tra due sagome).
    let snapTimer: ReturnType<typeof setTimeout> | undefined
    let snapLock = 0
    const doSnap = () => {
      if (performance.now() < snapLock) return
      const j = journeyRef.current
      const s = stageRef.current
      if (!j || !s) return
      const rr = j.getBoundingClientRect()
      const span = rr.height - s.offsetHeight
      if (span <= 0) return
      const scrolled = -rr.top
      // Esci se sopra il viaggio o oltre l'ultima sagoma (lascia scorrere via).
      if (scrolled < 0 || scrolled > span) return
      const stepH = span / (SHAPES.length - 1)
      const curIdx = Math.floor(scrolled / stepH)
      const localF = (scrolled - curIdx * stepH) / stepH
      const targetIdx = localF >= 0.5 ? Math.min(SHAPES.length - 1, curIdx + 1) : curIdx
      // Se già sulla "zona pulita" (fuori dalla finestra di morph locale 0.45-0.55)
      // e a meno di 20px dal target, non snappare: evita micro-aggiustamenti.
      const delta = targetIdx * stepH - scrolled
      const inMorphZone = localF > 0.35 && localF < 0.65
      if (!inMorphZone && Math.abs(delta) < 20) return
      if (Math.abs(delta) < 2) return
      // scrollIntoView passa attraverso Lenis correttamente (al contrario di
      // window.scrollBy, che Lenis non intercetta e si rompe).
      const anchor = document.getElementById("g-step-" + targetIdx)
      if (!anchor) return
      snapLock = performance.now() + 900
      anchor.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    const onScrollSnap = () => {
      if (snapTimer) clearTimeout(snapTimer)
      snapTimer = setTimeout(doSnap, 160)
    }
    window.addEventListener("scroll", onScrollSnap, { passive: true })

    let raf = 0
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      const last = SHAPES.length - 1
      let sp = 0
      const journey = journeyRef.current
      const stage = stageRef.current
      if (journey && stage) {
        const r = journey.getBoundingClientRect()
        const span = r.height - stage.offsetHeight
        if (span > 0) sp = Math.min(1, Math.max(0, -r.top / span)) * last
      }
      if (Math.abs(sp - lastSp) > 0.0005 && lastSp >= 0) manualP = null
      lastSp = sp
      const target = manualP != null ? manualP : sp
      p += (target - p) * (manualP != null ? 0.035 : 0.14)
      if (Math.abs(target - p) < 0.0005) p = target
      const idx = Math.min(last, Math.floor(p + 0.5))
      if (idx !== stageIdx) {
        stageIdx = idx
        onStageChange(idx)
      }

      if (!visible) return
      const W = canvas.clientWidth,
        H = canvas.clientHeight
      if (!W || !H) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr)
        canvas.height = Math.round(H * dpr)
      }
      const pp = Math.max(0, Math.min(last, p))
      const seg = Math.min(last - 1, Math.floor(pp))
      const local = pp - seg
      // Snap discreto: ogni sagoma resta stabile per quasi tutto il segmento,
      // la morph avviene in una finestra stretta (local 0.45 → 0.55). Combinato
      // con lo smoothing di p (fattore 0.14) e l'inerzia delle particelle
      // (rate 0.05-0.13), ogni scroll "porta direttamente" alla sagoma successiva
      // senza stati intermedi confusi.
      let f = Math.min(1, Math.max(0, (local - 0.45) / 0.1))
      f = f * f * (3 - 2 * f)
      const burst = Math.sin(f * Math.PI) * 0.35
      const k0 = Math.min(1, pp)
      const ke = k0 * k0 * (3 - 2 * k0)
      const sm = (a: number, b: number) => a + (b - a) * ke
      const cx = W * 0.5,
        cy = H * sm(0.72, 0.54),
        S = Math.min(W, H * 1.4) * sm(0.36, 0.29)

      // Palette interpolata tra lo stage corrente e il successivo
      const curMain = lerp3(PAL[seg]!.main, PAL[seg + 1]!.main, f)
      const curAccent = lerp3(PAL[seg]!.accent, PAL[seg + 1]!.accent, f)
      const curGlow = lerp3(PAL[seg]!.glow, PAL[seg + 1]!.glow, f)
      const mainStr = rgbStr(curMain)
      const accentStr = rgbStr(curAccent)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = "lighter"
      ctx.fillStyle = "#b8cfe8"
      for (const s of stars) {
        let sy = (s[1]! * H - pp * 120 * s[4]!) % H
        if (sy < 0) sy += H
        ctx.globalAlpha = s[2]! * (0.6 + 0.4 * Math.sin(t * 0.001 + s[3]!))
        ctx.fillRect(s[0]! * W, sy, 1, 1)
      }
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, S * 1.1)
      g.addColorStop(0, rgbaStr(curGlow, 0.2 + burst * 0.3))
      g.addColorStop(0.5, rgbaStr(curGlow, 0.06))
      g.addColorStop(1, "rgba(8,13,26,0)")
      ctx.globalAlpha = 1
      ctx.fillStyle = g
      ctx.fillRect(cx - S * 1.2, cy - S * 1.2, S * 2.4, S * 2.4)

      const still = reduced
      mx += (tmx - mx) * 0.04
      my += (tmy - my) * 0.04
      if (!still) rot += 0.0018
      const flat = FLAT[seg]! + (FLAT[seg + 1]! - FLAT[seg]!) * f
      const spin = rot + pp * 1.4
      const ay = spin * (1 - flat) + Math.sin(rot * 0.8) * 0.45 * flat + mx * 0.6
      const ax = TILT[seg]! + (TILT[seg + 1]! - TILT[seg]!) * f + my * 0.3
      const sny = Math.sin(ay),
        csy = Math.cos(ay),
        snx = Math.sin(ax),
        csx = Math.cos(ax)
      const A = shapes[seg]!,
        B = shapes[seg + 1]!
      const tt = t * 0.0008
      ctx.fillStyle = mainStr
      let lastBlue = false
      for (let k = 0; k < N; k++) {
        const k3 = k * 3,
          sd = seed[k]!
        const bb = burst * (0.4 + sd)
        const tx = A[k3]! + (B[k3]! - A[k3]!) * f + dir[k3]! * bb
        const ty = A[k3 + 1]! + (B[k3 + 1]! - A[k3 + 1]!) * f + dir[k3 + 1]! * bb
        const tz = A[k3 + 2]! + (B[k3 + 2]! - A[k3 + 2]!) * f + dir[k3 + 2]! * bb
        const rate = still ? 1 : 0.05 + sd * 0.08
        pos[k3] = pos[k3]! + (tx - pos[k3]!) * rate
        pos[k3 + 1] = pos[k3 + 1]! + (ty - pos[k3 + 1]!) * rate
        pos[k3 + 2] = pos[k3 + 2]! + (tz - pos[k3 + 2]!) * rate
        const w = still ? 0 : 0.006
        const x = pos[k3]! + Math.sin(tt + sd * 40) * w
        const y = pos[k3 + 1]! + Math.cos(tt * 1.3 + sd * 30) * w
        const z = pos[k3 + 2]!
        const x1 = x * csy - z * sny,
          z1 = x * sny + z * csy
        const y1 = y * csx - z1 * snx,
          z2 = y * snx + z1 * csx
        const pr = 2.8 / (2.8 + z2)
        const px = cx + x1 * S * pr,
          py = cy + y1 * S * pr
        let al = 0.18 + 0.62 * (0.5 - z2 * 0.5)
        if (al < 0.06) al = 0.06
        if (al > 0.9) al = 0.9
        const blue = sd < 0.25
        ctx.globalAlpha = al * (blue ? 1 : 0.75)
        if (blue !== lastBlue) {
          ctx.fillStyle = blue ? accentStr : mainStr
          lastBlue = blue
        }
        const sz = (sd > 0.97 ? 2 : 1.15) * pr
        ctx.fillRect(px, py, sz, sz)
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = "source-over"
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      stageEl?.removeEventListener("pointermove", onMove)
      if (snapTimer) clearTimeout(snapTimer)
      window.removeEventListener("scroll", onScrollSnap)
    }
  }, [journeyRef, stageRef, onStageChange])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
    />
  )
}
