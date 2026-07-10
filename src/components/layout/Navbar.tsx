"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "#capitulos", label: "Capítulos" },
  { href: "#regiao", label: "A Região" },
  { href: "#ordem", label: "A Ordem" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu aberto: trava o scroll do fundo e fecha no Esc
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <a href="#" className={styles.brand} aria-label="32ª Região — início">
            <Image
              src="/assets/Emblema_32.png"
              alt="Emblema da 32ª Região Administrativa de São Paulo"
              width={42}
              height={42}
              className={styles.brandImg}
              priority
            />
            <span className={styles.brandText}>
              <span className={styles.brandName}>32ª REGIÃO</span>
              <span className={styles.brandSub}>Região DeMolay · Interior · SP</span>
            </span>
          </a>

          <div className={styles.desktop}>
            <nav aria-label="Navegação principal" className={styles.nav}>
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className={styles.link}>
                  {l.label}
                </a>
              ))}
            </nav>
            <div className={styles.actions}>
              <a href="#mcr" className={styles.mcr}>
                Área do MCR
              </a>
              <a href="#quero-ser" className={styles.cta}>
                Quero ser DeMolay
              </a>
            </div>
          </div>

          <button
            type="button"
            className={styles.hamburger}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span className={styles.barLight} />
            <span className={styles.barGold} />
            <span className={styles.barLight} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className={styles.overlayTop}>
            <div className={styles.overlayBrand}>
              <Image
                src="/emblema.png"
                alt=""
                width={38}
                height={38}
                className={styles.overlayImg}
              />
              <span className={styles.overlayName}>32ª REGIÃO</span>
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label="Fechar menu"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>
          <nav aria-label="Menu móvel" className={styles.overlayNav}>
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={styles.overlayLink}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className={styles.overlayFooter}>
            <a
              href="#quero-ser"
              className={styles.overlayCta}
              onClick={() => setMenuOpen(false)}
            >
              Quero ser DeMolay
            </a>
            <a
              href="#mcr"
              className={styles.overlayMcr}
              onClick={() => setMenuOpen(false)}
            >
              Área do MCR
            </a>
          </div>
        </div>
      )}
    </>
  );
}