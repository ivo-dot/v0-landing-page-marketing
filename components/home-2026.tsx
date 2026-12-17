"use client"

import { useEffect, useRef } from "react"
import { HOME_MARKUP } from "./home-markup"
import { campaignData } from "./lead-form"

/* Home 2026. El HTML viene de la maqueta aprobada (home-markup.ts); acá vive solo el
   comportamiento: color por sección, barra, menú, método, carruseles, video y formulario. */
export default function Home2026() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const ac = new AbortController()
    const { signal } = ac
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!
    const $$ = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)]
    const rm = (): ScrollBehavior => (matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth")

    /* Color de fondo según la sección que está en el centro de la pantalla */
    document.body.dataset.t = "gris"
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) document.body.dataset.t = (e.target as HTMLElement).dataset.t }),
      { rootMargin: "-50% 0px -50% 0px" },
    )
    $$("main [data-t]").forEach((x) => io.observe(x))

    /* Barra: se oculta al bajar y aparece al subir */
    const TOP = $("#top"), MB = $(".menu"), NV = $("#nav-m")
    let yA = scrollY
    addEventListener("scroll", () => {
      const y = scrollY
      TOP.classList.toggle("scr", y > 8)
      if (!TOP.contains(document.activeElement) && !NV.classList.contains("abierto")) TOP.classList.toggle("oculta", y > yA && y > 240)
      yA = y
    }, { passive: true, signal })
    TOP.addEventListener("focusin", () => TOP.classList.remove("oculta"), { signal })
    const cerrarMenu = () => { NV.classList.remove("abierto"); MB.setAttribute("aria-expanded", "false") }
    MB.addEventListener("click", () => MB.setAttribute("aria-expanded", String(NV.classList.toggle("abierto"))), { signal })
    NV.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) cerrarMenu() }, { signal })
    addEventListener("keydown", (e) => { if (e.key === "Escape" && NV.classList.contains("abierto")) { cerrarMenu(); MB.focus() } }, { signal })

    /* Método: paso activo */
    const GI = $$(".gi"), MK = $$(".mk"), ORB = $(".orb")
    const irG = (i: number) => {
      GI.forEach((g, k) => g.classList.toggle("on", k === i))
      MK.forEach((m, k) => m.classList.toggle("on", k === i))
      ORB.style.transform = `rotate(${GI[i].dataset.a}deg)`
    }
    irG(0)
    GI.forEach((g, i) => {
      g.addEventListener("focusin", () => irG(i), { signal })
      g.addEventListener("click", () => irG(i), { signal })
      g.addEventListener("pointerenter", (e) => { if ((e as PointerEvent).pointerType === "mouse") irG(i) }, { signal })
    })

    /* Carrusel de artículos */
    const CAR = $("#car"), CA = $<HTMLButtonElement>("#insights .car-ctl .ant"), CS = $<HTMLButtonElement>("#insights .car-ctl .sig")
    const paso = () => CAR.querySelector("li")!.getBoundingClientRect().width + 16
    const estado = () => { CA.disabled = CAR.scrollLeft < 4; CS.disabled = CAR.scrollLeft + CAR.clientWidth >= CAR.scrollWidth - 4 }
    CA.addEventListener("click", () => CAR.scrollBy({ left: -paso(), behavior: rm() }), { signal })
    CS.addEventListener("click", () => CAR.scrollBy({ left: paso(), behavior: rm() }), { signal })
    CAR.addEventListener("scroll", estado, { passive: true, signal })
    estado()

    /* Carrusel de casos */
    const KC = $("#cs-car"), KS = [...KC.children] as HTMLElement[], KB = $$(".cs-b"), KN = $(".cs-cont")
    const KA = $<HTMLButtonElement>("#casos .car-ctl .ant"), KZ = $<HTMLButtonElement>("#casos .car-ctl .sig")
    let kI = 0
    const irK = (i: number) => { i = Math.max(0, Math.min(KS.length - 1, i)); KC.scrollTo({ left: KS[i].offsetLeft - KC.offsetLeft, behavior: rm() }) }
    const marcaK = () => {
      const i = Math.round(KC.scrollLeft / (KS[0].getBoundingClientRect().width + 24))
      kI = i
      KB.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-current", k === i ? "true" : "false") })
      KN.textContent = String(i + 1).padStart(2, "0") + " / " + String(KS.length).padStart(2, "0")
      KA.disabled = i === 0
      KZ.disabled = i === KS.length - 1
    }
    KA.addEventListener("click", () => irK(kI - 1), { signal })
    KZ.addEventListener("click", () => irK(kI + 1), { signal })
    KB.forEach((b, k) => b.addEventListener("click", () => irK(k), { signal }))
    KC.addEventListener("scroll", () => requestAnimationFrame(marcaK), { passive: true, signal })
    KC.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); irK(kI + 1) }
      if (e.key === "ArrowLeft") { e.preventDefault(); irK(kI - 1) }
    }, { signal })
    marcaK()

    /* Videos testimonio */
    const DG = $<HTMLDialogElement>("dialog.vid"), DV = DG.querySelector("video")!
    $$(".vervideo").forEach((b) => b.addEventListener("click", () => {
      DV.src = `/testimonios/testimonio-sika-${b.dataset.v}.mp4`
      DV.poster = DV.src.replace(".mp4", "-poster.png")
      DG.setAttribute("aria-label", "Video testimonio de " + b.dataset.n)
      DG.showModal()
      DV.play().catch(() => {})
    }, { signal }))
    const cerrarV = () => { DV.pause(); DG.close() }
    DG.querySelector(".cerrar")!.addEventListener("click", cerrarV, { signal })
    DG.addEventListener("click", (e) => { if (e.target === DG) cerrarV() }, { signal })
    DG.addEventListener("close", () => DV.pause(), { signal })

    /* Formulario de contacto: mismo endpoint, filtros y evento de GTM que el formulario anterior de la home */
    const form = $<HTMLFormElement>("#contactForm"), st = form.querySelector<HTMLElement>("[role=status]")!, btn = form.querySelector<HTMLButtonElement>("button[type=submit]")!
    const t0 = Date.now()
    let enviando = false
    form.addEventListener("submit", async (e) => {
      e.preventDefault()
      if (enviando) return
      const faltan = [...form.querySelectorAll<HTMLInputElement>("[required]")].filter((x) => !x.value.trim() || (x.type === "email" && !x.checkValidity()))
      form.querySelectorAll(".campo").forEach((c) => c.classList.remove("err"))
      faltan.forEach((x) => x.closest(".campo")?.classList.add("err"))
      if (faltan.length) { st.textContent = "Completa nombre, apellido, empresa y un email válido."; faltan[0].focus(); return }
      const data: Record<string, string> = { ...campaignData(), _t: String(Date.now() - t0) }
      new FormData(form).forEach((v, k) => { data[k] = String(v).trim() })
      enviando = true
      btn.disabled = true
      st.textContent = "Enviando…"
      try {
        const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        const j = await res.json().catch(() => ({}))
        if (res.ok && j.success !== false) {
          window.dataLayer?.push({ event: "form_submit_evaluacion" })
          form.reset()
          st.textContent = "Gracias. Recibimos tu mensaje y te escribiremos pronto."
        } else {
          st.textContent = j.message || "No pudimos enviar el mensaje. Escríbenos a ivo@didaktomarketing.com."
        }
      } catch {
        st.textContent = "No pudimos enviar el mensaje. Escríbenos a ivo@didaktomarketing.com."
      } finally {
        enviando = false
        btn.disabled = false
      }
    }, { signal })

    return () => { ac.abort(); io.disconnect(); delete document.body.dataset.t }
  }, [])

  return <div ref={rootRef} dangerouslySetInnerHTML={{ __html: HOME_MARKUP }} />
}
