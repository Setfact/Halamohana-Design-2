"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { MouseEvent } from "react"
import type { HomeLanguage } from "@/lib/home-copy"
import { initialGeneralConfig, initialPages, useCMSState } from "@/lib/cms-store"
import type { GeneralConfig, PageAdminItem } from "@/lib/cms-types"
import styles from "./navbar.module.css"

const links = [
  { href: "/", en: "Home", id: "Beranda" },
  { href: "/about", en: "About", id: "Tentang" },
  { href: "/properties", en: "Properties", id: "Properti" },
  { href: "/gallery", en: "Gallery", id: "Galeri" },
  { href: "/news", en: "News", id: "Berita" },
  { href: "/career", en: "Career", id: "Karier" },
]

const labels = {
  en: { nav: "Main navigation", contact: "Contact Us", open: "Open menu", close: "Close menu", language: "Language" },
  id: { nav: "Navigasi utama", contact: "Hubungi Kami", open: "Buka menu", close: "Tutup menu", language: "Bahasa" },
}

export default function Navbar({ homeLanguage }: { homeLanguage?: HomeLanguage }) {
  const language = homeLanguage ?? "en"
  const copy = labels[language]
  const router = useRouter()
  const pathname = usePathname() || "/"
  const dialog = useRef<HTMLDialogElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cmsConfig, , configHydrated] = useCMSState<GeneralConfig>("general_config", initialGeneralConfig)
  const [cmsPages, , pagesHydrated] = useCMSState<PageAdminItem[]>("pages", initialPages)
  const homeUrl = language === "id" ? "/?lang=id" : "/"
  const theme = homeLanguage ? styles.home : styles.interior
  const resolveHref = (href: string) =>
    language === "id" &&
    (href === "/" ||
      href === "/about" ||
      href === "/properties" ||
      href === "/gallery" ||
      href === "/news" ||
      href === "/career" ||
      href === "/contact")
      ? `${href}?lang=id`
      : href

  useEffect(() => {
    if (homeLanguage) return
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [homeLanguage])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const desktop = window.matchMedia(homeLanguage ? "(min-width: 64rem)" : "(min-width: 48rem)")
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close() }
    closeOnDesktop()
    desktop.addEventListener("change", closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener("change", closeOnDesktop)
    }
  }, [menuOpen, homeLanguage])

  function switchLanguage(event: MouseEvent<HTMLAnchorElement>, next: HomeLanguage) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    const url = new URL(window.location.href)
    url.searchParams.set("lang", next)
    router.push(url.pathname + url.search + url.hash, { scroll: false })
  }

  const activeLinks = pagesHydrated
    ? [...cmsPages]
        .filter((p) => p.visibility)
        .sort((a, b) => a.order - b.order)
        .map((p) => ({
          href: p.navigation,
          en: p.title,
          id: p.titleId || p.title,
        }))
    : links

  const brandLogoSrc =
    configHydrated && cmsConfig.logo
      ? cmsConfig.logo
      : homeLanguage
      ? "/images/home-hero/halla-mohana-logo.webp"
      : "/images/logo/logo.png"

  const navItems = activeLinks.map(link => {
    const isActive =
      Boolean(homeLanguage) &&
      (pathname === link.href ||
        (link.href !== "/" && pathname.startsWith(`${link.href}/`)))
    return (
      <a key={`${link.href}-${link.en}`} href={resolveHref(link.href)}
        aria-current={isActive ? "page" : undefined}
        onClick={() => dialog.current?.close()}>
        {link[language]}
      </a>
    )
  })

  return (
    <>
      {configHydrated && cmsConfig.status === "maintenance" && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 60,
            backgroundColor: "#132217",
            color: "#ffffff",
            borderTop: "2px solid #d92d52",
            padding: "0.65rem 1.25rem",
            textAlign: "center",
            fontSize: "0.82rem",
          }}
        >
          {cmsConfig.maintenanceMessage}
        </div>
      )}
      <header className={`${styles.header} ${theme}`} data-scrolled={scrolled}>
        <nav aria-label={copy.nav} className={styles.bar}>
          <a className={styles.brand} href={homeUrl} aria-label={`Halla Mohana — ${activeLinks[0]?.[language] ?? "Home"}`}>
            <img src={brandLogoSrc} alt="Halla Mohana" width={132} height={125} />
          </a>
          <div className={styles.links}>{navItems}</div>
          <div className={styles.actions}>
            {homeLanguage && (
              <div className={styles.languages} role="group" aria-label={copy.language}>
                {(["id", "en"] as const).map(option => (
                  <Link key={option} href={`${pathname}?lang=${option}`} scroll={false} prefetch={false}
                    lang={option} hrefLang={option}
                    aria-label={option === "id" ? "Bahasa Indonesia" : "English"}
                    aria-current={language === option ? "true" : undefined}
                    onClick={event => switchLanguage(event, option)}>
                    {option.toUpperCase()}
                  </Link>
                ))}
              </div>
            )}
            <a
              href={resolveHref("/contact")}
              aria-current={homeLanguage && pathname === "/contact" ? "page" : undefined}
              className={styles.contact}
            >
              {copy.contact}
              {homeLanguage && <ArrowUpRight size={14} aria-hidden="true" />}
            </a>
            <button type="button" ref={menuTrigger} className={styles.menuButton} aria-label={copy.open}
              aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={menuOpen}
              onClick={() => { dialog.current?.showModal(); setMenuOpen(true) }}>
              <Menu size={23} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>
      <dialog id="mobile-menu" ref={dialog} className={styles.drawer} aria-label={copy.nav}
        onKeyDown={event => {
          if (event.key !== "Tab") return
          const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]")
          const first = items[0]
          const last = items[items.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }}
        onClose={() => { setMenuOpen(false); if (menuTrigger.current?.offsetWidth) menuTrigger.current.focus() }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className={styles.drawerInner}>
          <button type="button" className={styles.close} aria-label={copy.close} onClick={() => dialog.current?.close()}>
            <X size={23} aria-hidden="true" />
          </button>
          <nav aria-label={copy.nav}>{navItems}<a href={resolveHref("/contact")} onClick={() => dialog.current?.close()}>{copy.contact}</a></nav>
        </div>
      </dialog>
    </>
  )
}
